import { describe, expect, it } from "vitest";
import { buildOrganizationJsonLd } from "@/lib/structured-data";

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
