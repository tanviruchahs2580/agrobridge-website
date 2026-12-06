import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Canonical locale routing (PRD §5.1 / ADR-002):
 * - Bangla is the default at the root: `/about` rewrites internally to
 *   the `[lang]=bn` segment so canonical URLs carry no `/bn` prefix.
 * - English lives under `/en/...` and is served directly.
 * - Legacy `/bn/...`, trailing-slash, and renamed-slug URLs resolve in a
 *   single 308 hop to the canonical target.
 *
 * Also owns response security headers (nonce-based CSP + HSTS) so the
 * per-request nonce reaches Next's inline scripts (PRD §17.4 / ADR-006).
 */
const ROUTE_ALIASES: Record<string, string> = {
  "/services/agri-inputs": "/services/agricultural-inputs",
  "/services/tools-machinery": "/services/machinery-tools",
  "/privacy-policy": "/privacy",
  "/terms-of-use": "/terms",
  // Merged into the canonical Quality & Compliance page (2026-12). Kept
  // here, not in next.config redirects: on Netlify the proxy runs first
  // and rewrites BN paths to /bn/..., so a next.config rule never matches.
  "/about/compliance": "/quality-compliance",
};

function withSecurityHeaders(response: NextResponse) {
  // NOTE: nonce-based script CSP was attempted and reverted 2026-12-06 —
  // SSG-prerendered HTML baked at build time can never match a per-request
  // edge nonce, which blocked all Next.js chunks on Netlify (verified in
  // live browser QA). 'unsafe-inline' remains a documented residual risk
  // until hosting renders per-request (see threat-model.md).
  response.headers.set(
    "Content-Security-Policy",
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' https://images.unsplash.com data:; font-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
  );
  response.headers.set("Strict-Transport-Security", "max-age=31536000");
  return response;
}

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
    return withSecurityHeaders(
      redirect(request, `${isEn ? "/en" : ""}${alias}`, search),
    );
  }
  if (hadBnPrefix || hadTrailingSlash) {
    return withSecurityHeaders(redirect(request, path, search));
  }
  if (isEn) {
    return withSecurityHeaders(NextResponse.next());
  }

  const url = request.nextUrl.clone();
  url.pathname = `/bn${path === "/" ? "" : path}`;
  return withSecurityHeaders(NextResponse.rewrite(url));
}

export const config = {
  matcher: [
    // __forms.html must reach Netlify's form handler untouched (no
    // locale rewrite), or server-side lead delivery breaks.
    "/((?!api|_next/static|_next/image|favicon.ico|icon.svg|manifest.webmanifest|sitemap.xml|robots.txt|opengraph-image|__forms.html).*)",
  ],
};
