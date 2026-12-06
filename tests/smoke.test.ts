import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("scaffold contract", () => {
  it("defines the blueprint Tailwind v4 theme tokens in globals.css", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    expect(css).toContain('@import "tailwindcss"');
    expect(css).toContain("@theme");
    // 2026-12 design system (docs/overhaul-2026-12/02-design-system.md).
    expect(css).toContain("--color-forest: #0e5a3c");
    expect(css).toContain("--color-charcoal: #18211c");
    expect(css).toContain("--color-harvest: #d9a93f");
    expect(css).toContain("--color-harvest-ink: #8a5f06");
  });

  it("pins the dev server to port 3000 (never the existing app's 5173/4000)", () => {
    const pkg = readFileSync("package.json", "utf8");
    expect(pkg).toContain("next dev -p 3000");
    expect(pkg).not.toContain("5173");
  });
});
