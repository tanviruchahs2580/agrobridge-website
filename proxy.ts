import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Canonical locale routing (PRD §5.1 / ADR-002):
 * - Bangla is the default at the root: `/about` is rewritten internally
 *   to the `[lang]=bn` segment so canonical URLs carry no `/bn` prefix.
 * - English lives under `/en/...` and is served directly.
 * - Legacy `/bn/...` URLs 308-redirect to their unprefixed canonicals.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Legacy v1 slug → PRD V2 route (308, query preserved).
  if (
    pathname === "/services/agri-inputs" ||
    pathname === "/en/services/agri-inputs"
  ) {
    const target = pathname.startsWith("/en")
      ? "/en/services/agricultural-inputs"
      : "/services/agricultural-inputs";
    return NextResponse.redirect(new URL(`${target}${search}`, request.url), 308);
  }

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return NextResponse.next();
  }

  if (pathname === "/bn" || pathname.startsWith("/bn/")) {
    const stripped = pathname.slice("/bn".length) || "/";
    return NextResponse.redirect(
      new URL(`${stripped}${search}`, request.url),
      308,
    );
  }

  const url = request.nextUrl.clone();
  url.pathname = `/bn${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|icon.svg|manifest.webmanifest|sitemap.xml|robots.txt).*)",
  ],
};
