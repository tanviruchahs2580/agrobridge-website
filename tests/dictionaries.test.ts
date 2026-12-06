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
    // Compare in NFC: য় / ড় can be encoded precomposed or with a nukta.
    const title = bn.hero.title.normalize("NFC");
    expect(title).toContain("কৃষকের প্রয়োজন".normalize("NFC"));
    expect(title).toContain("সমন্বিত সেবাব্যবস্থায়".normalize("NFC"));
  });

  it("stores Bangla copy in Unicode NFC (consistent search and matching)", () => {
    const serialized = JSON.stringify(bn);
    expect(serialized).toBe(serialized.normalize("NFC"));
  });

  it("uses only known status keys (unknown keys would silently read as Planned)", () => {
    const allowed = new Set(["available", "limited", "pilot", "comingSoon"]);
    for (const dict of [bn, en]) {
      const keys = [
        ...dict.pages.businessModel.economics.rows.map((r) => r.statusKey),
        ...dict.pages.investors.roadmap.phases.map((p) => p.statusKey),
      ];
      for (const key of keys) expect(allowed.has(key), key).toBe(true);
    }
  });

  it("getDictionary resolves bn/en and rejects unknown locales", async () => {
    await expect(getDictionary("bn")).resolves.toBe(bn);
    await expect(getDictionary("en")).resolves.toBe(en);
    await expect(getDictionary("xx" as never)).rejects.toThrow();
  });
});
