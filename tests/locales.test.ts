import { describe, expect, it } from "vitest";
import { isLocale, localizedPath } from "@/i18n/locales";

describe("canonical locale routing (PRD §5.1)", () => {
  it("serves Bangla at the root without a /bn prefix", () => {
    expect(localizedPath("bn", "/")).toBe("/");
    expect(localizedPath("bn", "/about")).toBe("/about");
    expect(localizedPath("bn", "/services/drone")).toBe("/services/drone");
  });

  it("serves English under /en", () => {
    expect(localizedPath("en", "/")).toBe("/en");
    expect(localizedPath("en", "/about")).toBe("/en/about");
    expect(localizedPath("en", "/services/drone")).toBe("/en/services/drone");
  });

  it("recognises bn/en and rejects others", () => {
    expect(isLocale("bn")).toBe(true);
    expect(isLocale("en")).toBe(true);
    expect(isLocale("xx")).toBe(false);
    expect(isLocale("bn-BD")).toBe(false);
  });
});
