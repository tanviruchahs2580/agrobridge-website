import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("scaffold contract", () => {
  it("defines the blueprint Tailwind v4 theme tokens in globals.css", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    expect(css).toContain('@import "tailwindcss"');
    expect(css).toContain("@theme");
    expect(css).toContain("--color-forest: #166534");
    expect(css).toContain("--color-soft: #f5f7f3");
    expect(css).toContain("--color-charcoal: #202923");
    expect(css).toContain("--color-sage: #a3b18a");
  });

  it("pins the dev server to port 3000 (never the existing app's 5173/4000)", () => {
    const pkg = readFileSync("package.json", "utf8");
    expect(pkg).toContain("next dev -p 3000");
    expect(pkg).not.toContain("5173");
  });
});
