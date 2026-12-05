import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";

const REQUIRED_FILES = [
  "app/route.ts",
  "app/api/leads/route.ts",
  "app/sitemap.ts",
  "app/robots.ts",
  "app/[lang]/layout.tsx",
  "app/[lang]/page.tsx",
  "app/[lang]/about/page.tsx",
  "app/[lang]/business-model/page.tsx",
  "app/[lang]/services/page.tsx",
  "app/[lang]/services/drone/page.tsx",
  "app/[lang]/services/agri-inputs/page.tsx",
  "app/[lang]/services/machinery-tools/page.tsx",
  "app/[lang]/farmers/page.tsx",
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
