import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";

const REQUIRED_FILES = [
  "proxy.ts",
  "app/api/leads/route.ts",
  "app/sitemap.ts",
  "app/robots.ts",
  "app/[lang]/layout.tsx",
  "app/[lang]/page.tsx",
  "app/[lang]/about/page.tsx",
  "app/[lang]/business-model/page.tsx",
  "app/[lang]/services/page.tsx",
  "app/[lang]/services/agricultural-inputs/page.tsx",
  "app/[lang]/services/drone/page.tsx",
  "app/[lang]/services/seeds/page.tsx",
  "app/[lang]/services/fertilizers/page.tsx",
  "app/[lang]/services/crop-protection/page.tsx",
  "app/[lang]/services/machinery-tools/page.tsx",
  "app/[lang]/farmers/page.tsx",
  "app/[lang]/farmers/register/page.tsx",
  "app/[lang]/farmers/how-it-works/page.tsx",
  "app/[lang]/locations/[slug]/page.tsx",
  "app/[lang]/investors/request-information/page.tsx",
  "app/[lang]/partners/suppliers/page.tsx",
  "app/[lang]/partners/institutions/page.tsx",
  "app/[lang]/news/[slug]/page.tsx",
  "app/[lang]/accessibility/page.tsx",
  "app/[lang]/about/our-story/page.tsx",
  "app/[lang]/about/compliance/page.tsx",
  "app/[lang]/locations/page.tsx",
  "app/[lang]/technology/agrobridge-app/page.tsx",
  "app/[lang]/impact/page.tsx",
  "app/[lang]/investors/page.tsx",
  "app/[lang]/partners/page.tsx",
  "app/[lang]/resources/page.tsx",
  "app/[lang]/resources/[slug]/page.tsx",
  "app/[lang]/news/page.tsx",
  "app/[lang]/contact/page.tsx",
  "app/[lang]/quality-compliance/page.tsx",
  "app/[lang]/privacy/page.tsx",
  "app/[lang]/terms/page.tsx",
];

describe("route manifest (blueprint sitemap)", () => {
  it("contains every public page file", () => {
    const missing = REQUIRED_FILES.filter((f) => !existsSync(f));
    expect(missing).toEqual([]);
  });
});
