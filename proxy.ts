import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Canonical locale routing (PRD §5.1 / ADR-002):
 * - Bangla is the default at the root: `/about` rewrites internally to
 *   the `[lang]=bn` segment so canonical URLs carry no `/bn` prefix.
 * - English lives under `/en/...` and is served directly.
 * - Legacy `/bn/...`, trailing-slash, and renamed-slug URLs resolve in a
 *   single 308 hop to the canonical target.
 */
const ROUTE_ALIASES: Record<string, string> = {
  "/services/agri-inputs": "/services/agricultural-inputs",
  "/services/tools-machinery": "/services/machinery-tools",
  "/privacy-policy": "/privacy",
  "/terms-of-use": "/terms",
};

function redirect(request: NextRequest, targetPath: string, search: string) {
  const url = new URL(request.nextUrl.href);
  url.pathname = targetPath;
  url.search = search;
  return NextResponse.redirect(url, 308);
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  let path = pathname;
  const hadBnPrefix = path === "/bn" || path.startsWith("/bn/");
  if (hadBnPrefix) path = path.slice("/bn".length) || "/";

  const hadTrailingSlash = path.length > 1 && path.endsWith("/");
  if (hadTrailingSlash) path = path.slice(0, -1);

  const isEn = path === "/en" || path.startsWith("/en/");
  const bare = isEn ? path.slice("/en".length) || "/" : path;

  const alias = ROUTE_ALIASES[bare];
  if (alias) {
    return redirect(request, `${isEn ? "/en" : ""}${alias}`, search);
  }
  if (hadBnPrefix || hadTrailingSlash) {
    return redirect(request, path, search);
  }
  if (isEn) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = `/bn${path === "/" ? "" : path}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|icon.svg|manifest.webmanifest|sitemap.xml|robots.txt).*)",
  ],
};
