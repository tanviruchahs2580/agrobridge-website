import { describe, expect, it } from "vitest";
import sitemap from "../app/sitemap";

const PUBLIC_PATHS = [
  "",
  "/about",
  "/business-model",
  "/services",
  "/services/drone",
  "/services/agricultural-inputs",
  "/services/seeds",
  "/services/fertilizers",
  "/services/crop-protection",
  "/services/machinery-tools",
  "/farmers",
  "/farmers/register",
  "/locations/mollapara",
  "/about/our-story",
  "/partners/suppliers",
  "/investors/request-information",
  "/accessibility",
  "/locations",
  "/technology/agrobridge-app",
  "/impact",
  "/investors",
  "/partners",
  "/resources",
  "/news",
  "/contact",
  "/quality-compliance",
  "/privacy",
  "/terms",
];

describe("sitemap", () => {
  it("covers every public route in both locales with alternates", () => {
    const entries = sitemap();
    const urls = new Set(entries.map((e) => new URL(e.url).pathname));
    for (const path of PUBLIC_PATHS) {
      // Bangla is canonical at the root (no /bn prefix); English under /en.
      expect(urls.has(path === "" ? "/" : path), `bn:${path}`).toBe(true);
      expect(urls.has(`/en${path}`), `/en${path}`).toBe(true);
    }
    for (const entry of entries) {
      expect(entry.alternates?.languages?.["bn-BD"]).toBeTruthy();
      expect(entry.alternates?.languages?.en).toBeTruthy();
    }
  });
});
