import { describe, expect, it } from "vitest";
import { buildOrganizationJsonLd, buildWebsiteJsonLd } from "@/lib/structured-data";

describe("organization structured data (verified facts only)", () => {
  it("contains name, url, logo and operating area — no invented address/contact", () => {
    const data = buildOrganizationJsonLd({
      siteUrl: "https://agrobridge-website.netlify.app",
      phoneDisplay: null,
    });
    expect(data["@type"]).toBe("Organization");
    expect(data.name).toBe("AgroBridge");
    expect(data.url).toBe("https://agrobridge-website.netlify.app");
    expect(String(data.logo)).toContain("/icon.svg");
    expect(JSON.stringify(data)).not.toContain("telephone");
    expect(JSON.stringify(data)).not.toContain("address");
  });

  it("includes contactPoint only when a verified phone is configured", () => {
    const data = buildOrganizationJsonLd({
      siteUrl: "https://example.com",
      phoneDisplay: "+8801000000000",
    });
    expect(data.contactPoint).toBeTruthy();
  });
});

describe("owner-configured facts and website schema", () => {
  it("adds legalName and email only when configured", () => {
    const bare = buildOrganizationJsonLd({ siteUrl: "https://example.com", phoneDisplay: null });
    expect(JSON.stringify(bare)).not.toContain("legalName");
    expect(JSON.stringify(bare)).not.toContain("email");
    const full = buildOrganizationJsonLd({
      siteUrl: "https://example.com",
      phoneDisplay: null,
      email: "info@example.com",
      legalName: "Example Ltd.",
    });
    expect(full.legalName).toBe("Example Ltd.");
    expect(JSON.stringify(full.contactPoint)).toContain("info@example.com");
  });

  it("links the WebSite to the Organization and sets the page language", () => {
    const site = buildWebsiteJsonLd({ siteUrl: "https://example.com/", lang: "en" });
    expect(site["@type"]).toBe("WebSite");
    expect(site.url).toBe("https://example.com/en");
    expect(site.inLanguage).toBe("en");
    expect(site.publisher["@id"]).toBe("https://example.com/#organization");
  });
});
