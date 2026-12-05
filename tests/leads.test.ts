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
      village: "Test Village",
      upazila: "Puthia",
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
      village: "Test Village",
      upazila: "Puthia",
      consent: false,
      website: "",
    });
    expect(result.success).toBe(false);
  });

  it("requires village and upazila for farmer registration (PRD §10.2)", () => {
    const result = leadSchema.safeParse({
      type: "farmer",
      name: "Test Farmer",
      phone: "01712345678",
      ...consent,
    });
    expect(result.success).toBe(false);
  });

  it("rejects unknown fields (strict payloads)", () => {
    const result = leadSchema.safeParse({
      type: "contact",
      name: "Test Person",
      message: "Hello, I have a question.",
      evil: "injected",
      ...consent,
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
    village: "Test Village",
    upazila: "Puthia",
    locale: "bn" as const,
    sourcePath: "/farmers/register",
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

  it("stamps consent metadata (version, locale, source, timestamp) into the webhook envelope", async () => {
    let sentBody: unknown = null;
    const fetchFn = vi.fn(async (_url: string, init: { body: string }) => {
      sentBody = JSON.parse(init.body) as unknown;
      return new Response(null, { status: 200 });
    });
    const result = await deliverLead(lead, {
      nodeEnv: "production",
      webhookUrl: "https://example.invalid/leads",
      fetchFn: fetchFn as never,
    });
    expect(result.ok).toBe(true);
    const body = sentBody as {
      consent: {
        wordingVersion: string;
        locale: string;
        sourcePath: string;
        capturedAt: string;
      };
    };
    expect(body.consent.wordingVersion).toBeTruthy();
    expect(body.consent.locale).toBe("bn");
    expect(body.consent.sourcePath).toBe("/farmers/register");
    expect(body.consent.capturedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });

  it("replays the same result for the same idempotency key without a second delivery", async () => {
    const fetchFn = vi.fn(async () => new Response(null, { status: 200 }));
    const opts = {
      nodeEnv: "production",
      webhookUrl: "https://example.invalid/leads",
      fetchFn: fetchFn as never,
      idempotencyKey: "key-replay-1",
      createReferenceId: () => "AB-IDEM-0001",
    };
    const first = await deliverLead(lead, opts);
    const second = await deliverLead(lead, opts);
    expect(first.ok && second.ok).toBe(true);
    if (first.ok && second.ok) {
      expect(second.referenceId).toBe(first.referenceId);
    }
    expect(fetchFn).toHaveBeenCalledTimes(1);
  });

  it("rejects HTML/control characters in free-text fields (plain text only)", () => {
    const badName = leadSchema.safeParse({
      type: "farmer",
      name: "<b>Test</b>",
      phone: "01712345678",
      village: "Test Village",
      upazila: "Puthia",
      ...consent,
    });
    expect(badName.success).toBe(false);
    const badMessage = leadSchema.safeParse({
      type: "contact",
      name: "Test Person",
      message: "Hello <script>alert(1)</script> there",
      ...consent,
    });
    expect(badMessage.success).toBe(false);
  });

  it("maps farmer consent purpose to the registration purpose code", async () => {
    let sentBody: unknown = null;
    const fetchFn = vi.fn(async (_url: string, init: { body: string }) => {
      sentBody = JSON.parse(init.body) as { consent: { purpose: string } };
      return new Response(JSON.stringify({ data: { referenceCode: "AGB-REQ-DOWN1" } }), {
        status: 201,
        headers: { "content-type": "application/json" },
      });
    });
    const result = await deliverLead(lead, {
      nodeEnv: "production",
      webhookUrl: "https://example.invalid/leads",
      fetchFn: fetchFn as never,
      createReferenceId: () => "AB-LOCAL-9999",
    });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.referenceId).toBe("AGB-REQ-DOWN1");
    expect(
      (sentBody as { consent: { purpose: string } } | null)?.consent.purpose,
    ).toBe("respond_to_farmer_registration_request");
  });

  it("refuses plain-http webhooks in production (PII + secret must use TLS)", async () => {
    const fetchFn = vi.fn(async () => new Response(null, { status: 200 }));
    const result = await deliverLead(lead, {
      nodeEnv: "production",
      webhookUrl: "http://example.invalid/leads",
      fetchFn: fetchFn as never,
    });
    expect(result.ok).toBe(false);
    expect(fetchFn).not.toHaveBeenCalled();
  });

  it("coalesces concurrent same-key submissions into one delivery", async () => {
    let calls = 0;
    const fetchFn = vi.fn(async () => {
      calls += 1;
      await new Promise((r) => setTimeout(r, 30));
      return new Response(null, { status: 200 });
    });
    const opts = {
      nodeEnv: "production",
      webhookUrl: "https://example.invalid/leads",
      fetchFn: fetchFn as never,
      idempotencyKey: "key-concurrent-1",
      createReferenceId: () => "AB-CONC-0001",
    };
    const [a, b] = await Promise.all([deliverLead(lead, opts), deliverLead(lead, opts)]);
    expect(a.ok && b.ok).toBe(true);
    if (a.ok && b.ok) expect(b.referenceId).toBe(a.referenceId);
    expect(calls).toBe(1);
  });

  it("reports a conflict when an idempotency key is reused with a different payload", async () => {
    const fetchFn = vi.fn(async () => new Response(null, { status: 200 }));
    const opts = {
      nodeEnv: "production",
      webhookUrl: "https://example.invalid/leads",
      fetchFn: fetchFn as never,
      idempotencyKey: "key-conflict-1",
    };
    const first = await deliverLead(lead, opts);
    expect(first.ok).toBe(true);
    const changed = { ...lead, village: "Another Village" };
    const second = await deliverLead(changed, opts);
    expect(second.ok).toBe(false);
    if (!second.ok) expect(second.reason).toBe("idempotency-conflict");
    expect(fetchFn).toHaveBeenCalledTimes(1);
  });
});
