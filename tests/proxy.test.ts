import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { config, proxy } from "../proxy";

function pathnameOf(res: Response): string {
  return new URL(res.headers.get("location") ?? "http://x/", "http://x").pathname;
}

function rewritePath(res: Response): string | null {
  const rewritten = res.headers.get("x-middleware-rewrite");
  return rewritten ? new URL(rewritten).pathname : null;
}

describe("proxy locale routing (PRD §5.1)", () => {
  it("rewrites Bangla root paths to the bn segment preserving query", () => {
    const res = proxy(new NextRequest("http://localhost:3000/about?x=1"));
    expect(rewritePath(res)).toBe("/bn/about");
    const home = proxy(new NextRequest("http://localhost:3000/"));
    expect(rewritePath(home)).toBe("/bn");
  });

  it("passes English paths through without rewrite", () => {
    const res = proxy(new NextRequest("http://localhost:3000/en/about"));
    expect(rewritePath(res)).toBeNull();
  });

  it("308-redirects legacy /bn paths to unprefixed canonicals in one hop", () => {
    const res = proxy(new NextRequest("http://localhost:3000/bn/about?x=1"));
    expect(res.status).toBe(308);
    expect(pathnameOf(res)).toBe("/about");
  });

  it("maps legacy slugs in a single hop (incl. bn + trailing slash)", () => {
    const a = proxy(new NextRequest("http://localhost:3000/bn/services/agri-inputs"));
    expect(a.status).toBe(308);
    expect(pathnameOf(a)).toBe("/services/agricultural-inputs");
    const b = proxy(new NextRequest("http://localhost:3000/services/agri-inputs/"));
    expect(b.status).toBe(308);
    expect(pathnameOf(b)).toBe("/services/agricultural-inputs");
    const c = proxy(new NextRequest("http://localhost:3000/en/services/tools-machinery"));
    expect(c.status).toBe(308);
    expect(pathnameOf(c)).toBe("/en/services/machinery-tools");
    const d = proxy(new NextRequest("http://localhost:3000/privacy-policy"));
    expect(pathnameOf(d)).toBe("/privacy");
  });

  it("redirects the merged /about/compliance page in both locales (proxy, not next.config)", () => {
    const bnRes = proxy(new NextRequest("http://localhost:3000/about/compliance"));
    expect(bnRes.status).toBe(308);
    expect(pathnameOf(bnRes)).toBe("/quality-compliance");
    const legacy = proxy(new NextRequest("http://localhost:3000/bn/about/compliance/"));
    expect(legacy.status).toBe(308);
    expect(pathnameOf(legacy)).toBe("/quality-compliance");
    const enRes = proxy(new NextRequest("http://localhost:3000/en/about/compliance"));
    expect(enRes.status).toBe(308);
    expect(pathnameOf(enRes)).toBe("/en/quality-compliance");
  });

  it("sets CSP and HSTS on document responses (nonce deferred — see proxy.ts note)", () => {
    const res = proxy(new NextRequest("http://localhost:3000/about"));
    const csp = res.headers.get("content-security-policy") ?? "";
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(res.headers.get("strict-transport-security")).toContain("max-age=");
  });

  it("matcher excludes the API and static metadata routes", () => {
    const entry: unknown = config.matcher?.[0];
    const source =
      typeof entry === "string" ? entry : ((entry as { source?: string })?.source ?? "");
    expect(source).toContain("api");
    expect(source).toContain("sitemap.xml");
    // Netlify Forms skeleton must not be locale-rewritten.
    expect(source).toContain("__forms.html");
  });
});
