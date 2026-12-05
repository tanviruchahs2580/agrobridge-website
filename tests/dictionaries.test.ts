import { describe, expect, it } from "vitest";
import { bn } from "@/i18n/dictionaries/bn";
import { en } from "@/i18n/dictionaries/en";
import { getDictionary } from "@/i18n/get-dictionary";

function keyPaths(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item, i) => keyPaths(item, `${prefix}[${i}]`));
  }
  if (value !== null && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) =>
      keyPaths(v, prefix ? `${prefix}.${k}` : k),
    );
  }
  return [prefix];
}

function leafStrings(value: unknown, path = ""): Array<[string, string]> {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) {
    return value.flatMap((item, i) => leafStrings(item, `${path}[${i}]`));
  }
  if (value !== null && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) =>
      leafStrings(v, path ? `${path}.${k}` : k),
    );
  }
  return [];
}

describe("bilingual dictionaries", () => {
  it("EN has exactly the same keys as BN (no missing or extra copy)", () => {
    expect(keyPaths(en).sort()).toEqual(keyPaths(bn).sort());
  });

  it("contains no empty strings in either language", () => {
    for (const [path, text] of [...leafStrings(bn), ...leafStrings(en)]) {
      expect(text.trim().length, path).toBeGreaterThan(0);
    }
  });

  it("keeps the PRD §9.2 Bengali hero headline", () => {
    expect(bn.hero.title).toContain("কৃষকের প্রয়োজন");
    expect(bn.hero.title).toContain("সমন্বিত সেবাব্যবস্থায়");
  });

  it("getDictionary resolves bn/en and rejects unknown locales", async () => {
    await expect(getDictionary("bn")).resolves.toBe(bn);
    await expect(getDictionary("en")).resolves.toBe(en);
    await expect(getDictionary("xx" as never)).rejects.toThrow();
  });
});
