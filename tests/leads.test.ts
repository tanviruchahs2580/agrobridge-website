import { describe, expect, it, vi } from "vitest";
import { leadSchema, normalizeBdPhone } from "@/lib/leads/schema";
import { deliverLead } from "@/lib/leads/deliver";

describe("normalizeBdPhone", () => {
  it("normalises local, +880, and 880 formats to 01XXXXXXXXX", () => {
    expect(normalizeBdPhone("01712-345678")).toBe("01712345678");
    expect(normalizeBdPhone("+8801712345678")).toBe("01712345678");
    expect(normalizeBdPhone("8801712345678")).toBe("01712345678");
    expect(normalizeBdPhone(" 01712 345678 ")).toBe("01712345678");
  });

  it("rejects short numbers and invalid operator prefixes", () => {
    expect(normalizeBdPhone("0171234567")).toBeNull();
    expect(normalizeBdPhone("01212345678")).toBeNull();
    expect(normalizeBdPhone("")).toBeNull();
    expect(normalizeBdPhone("not-a-phone")).toBeNull();
  });
});

const consent = { consent: true, website: "" };

describe("leadSchema", () => {
  it("accepts a minimal valid farmer registration and normalises the phone", () => {
    const result = leadSchema.safeParse({
      type: "farmer",
      name: "Test Farmer",
      phone: "+8801712345678",
      preferredCentre: "mollapara",
      ...consent,
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.phone).toBe("01712345678");
    }
  });

  it("rejects a farmer request without consent", () => {
    const result = leadSchema.safeParse({
      type: "farmer",
      name: "Test Farmer",
      phone: "01712345678",
      consent: false,
      website: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a service request without a message", () => {
    const result = leadSchema.safeParse({
      type: "service",
      name: "Test Farmer",
      phone: "01712345678",
      ...consent,
    });
    expect(result.success).toBe(false);
  });

  it("requires email for investors and organisation for partners", () => {
    expect(
      leadSchema.safeParse({
        type: "investor",
        name: "Investor",
        ...consent,
      }).success,
    ).toBe(false);
    expect(
      leadSchema.safeParse({
        type: "partner",
        name: "Supplier Person",
        phone: "01712345678",
        ...consent,
      }).success,
    ).toBe(false);
  });

  it("rejects submissions that fill the honeypot field", () => {
    const result = leadSchema.safeParse({
      type: "contact",
      name: "Bot",
      message: "spam spam spam",
      consent: true,
      website: "http://spam.example",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid Bangladeshi phone number", () => {
    const result = leadSchema.safeParse({
      type: "farmer",
      name: "Test Farmer",
      phone: "12345",
      ...consent,
    });
    expect(result.success).toBe(false);
  });
});

describe("deliverLead", () => {
  const lead = {
    type: "farmer" as const,
    name: "Test Farmer",
    phone: "01712345678",
    consent: true as const,
    website: "" as const,
  };

  it("refuses to silently accept leads in production without a delivery target", async () => {
    const result = await deliverLead(lead, {
      nodeEnv: "production",
      webhookUrl: null,
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toBe("delivery-not-configured");
  });

  it("accepts leads in development mode when no webhook is configured", async () => {
    const result = await deliverLead(lead, {
      nodeEnv: "development",
      webhookUrl: null,
      createReferenceId: () => "AB-TEST-0001",
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.mode).toBe("development");
      expect(result.referenceId).toBe("AB-TEST-0001");
    }
  });

  it("posts to the webhook and reports failure when the endpoint errors", async () => {
    const okFetch = vi.fn(async () => new Response(null, { status: 200 }));
    const okResult = await deliverLead(lead, {
      nodeEnv: "production",
      webhookUrl: "https://example.invalid/leads",
      fetchFn: okFetch as never,
      createReferenceId: () => "AB-WEB-0002",
    });
    expect(okResult.ok).toBe(true);
    expect(okFetch).toHaveBeenCalledTimes(1);

    const badFetch = vi.fn(async () => new Response(null, { status: 500 }));
    const badResult = await deliverLead(lead, {
      nodeEnv: "production",
      webhookUrl: "https://example.invalid/leads",
      fetchFn: badFetch as never,
    });
    expect(badResult.ok).toBe(false);
    if (!badResult.ok) expect(badResult.reason).toBe("delivery-failed");
  });
});
