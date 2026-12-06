import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  FORMS_SKELETON_MARKER,
  NETLIFY_FORM_FIELDS,
  NETLIFY_FORM_NAME,
  NETLIFY_FORMS_PATH,
  buildNetlifyFormBody,
  deliverLead,
} from "@/lib/leads/deliver";
import { CONSENT_WORDING_VERSION, type LeadInput } from "@/lib/leads/schema";

const skeleton = readFileSync(path.join(process.cwd(), "public", "__forms.html"), "utf8");

const lead: LeadInput = {
  type: "service",
  name: "Forms Test Farmer",
  phone: "01712345678",
  message: "Need a drone spraying quote for 2 acres.",
  consent: true,
  website: "",
  locale: "en",
  sourcePath: "/en/services/drone",
};

const ORIGIN = "https://agrobridge-website.netlify.app";
const NETLIFY_SUCCESS_HTML = "<html><body><h1>Thank you!</h1><p>Your form submission has been received.</p></body></html>";

function fakeFetch(status: number, body: string, calls: Array<{ url: string; init: RequestInit }> = []) {
  return (async (url: string | URL | Request, init?: RequestInit) => {
    calls.push({ url: String(url), init: init ?? {} });
    return new Response(body, { status, headers: { "content-type": "text/html" } });
  }) as typeof fetch;
}

let counter = 0;
const nextKey = () => `forms-test-key-${++counter}-${Date.now()}`;

describe("Netlify Forms skeleton contract", () => {
  it("registers the form name the adapter posts to", () => {
    expect(skeleton).toContain(`name="${NETLIFY_FORM_NAME}"`);
    expect(skeleton).toContain('data-netlify="true"');
    expect(NETLIFY_FORMS_PATH).toBe("/__forms.html");
  });

  it("declares every field the adapter sends (Netlify drops unknown fields)", () => {
    for (const field of NETLIFY_FORM_FIELDS) {
      expect(skeleton, `field ${field}`).toMatch(new RegExp(`name="${field}"`));
    }
  });

  it("carries the skeleton marker and is never indexed", () => {
    expect(skeleton).toContain(FORMS_SKELETON_MARKER);
    expect(skeleton).toContain('content="noindex, nofollow"');
  });
});

describe("buildNetlifyFormBody", () => {
  it("encodes form-name, lead fields and consent metadata; omits absent fields", () => {
    const body = buildNetlifyFormBody(lead, "AB-TEST", "2026-12-06T00:00:00.000Z");
    expect(body.get("form-name")).toBe(NETLIFY_FORM_NAME);
    expect(body.get("referenceId")).toBe("AB-TEST");
    expect(body.get("type")).toBe("service");
    expect(body.get("phone")).toBe("01712345678");
    expect(body.get("consentWordingVersion")).toBe(CONSENT_WORDING_VERSION);
    expect(body.get("consentPurpose")).toBe("respond_to_service_request");
    expect(body.has("email")).toBe(false);
    expect(body.has("website")).toBe(false);
    for (const key of body.keys()) {
      if (key === "form-name") continue;
      expect(NETLIFY_FORM_FIELDS as readonly string[]).toContain(key);
    }
  });
});

describe("deliverLead — netlify-forms mode", () => {
  const base = { nodeEnv: "production", webhookUrl: null, deliveryMode: "netlify-forms", formsOrigin: ORIGIN };

  it("posts urlencoded to the skeleton path and succeeds on Netlify's success page", async () => {
    const calls: Array<{ url: string; init: RequestInit }> = [];
    const result = await deliverLead(lead, {
      ...base,
      idempotencyKey: nextKey(),
      fetchFn: fakeFetch(200, NETLIFY_SUCCESS_HTML, calls),
      createReferenceId: () => "AB-FORMS-OK",
    });
    expect(result).toEqual({ ok: true, referenceId: "AB-FORMS-OK", mode: "netlify-forms" });
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe(`${ORIGIN}/__forms.html`);
    expect((calls[0].init.headers as Record<string, string>)["content-type"]).toBe(
      "application/x-www-form-urlencoded",
    );
    expect(String(calls[0].init.body)).toContain(`form-name=${NETLIFY_FORM_NAME}`);
  });

  it("fails closed when the CDN echoes the static skeleton (form detection off)", async () => {
    const result = await deliverLead(lead, { ...base, idempotencyKey: nextKey(), fetchFn: fakeFetch(200, skeleton) });
    expect(result).toEqual({ ok: false, reason: "delivery-failed" });
  });

  it.each([404, 405, 500])("fails closed on HTTP %i", async (status) => {
    const result = await deliverLead(lead, { ...base, idempotencyKey: nextKey(), fetchFn: fakeFetch(status, "nope") });
    expect(result).toEqual({ ok: false, reason: "delivery-failed" });
  });

  it("fails closed when the network call throws", async () => {
    const throwing = (async () => {
      throw new Error("network down");
    }) as typeof fetch;
    const result = await deliverLead(lead, { ...base, idempotencyKey: nextKey(), fetchFn: throwing });
    expect(result).toEqual({ ok: false, reason: "delivery-failed" });
  });

  it("refuses without an origin, or with a non-https origin in production", async () => {
    const noOrigin = await deliverLead(lead, { ...base, formsOrigin: null, idempotencyKey: nextKey() });
    expect(noOrigin).toEqual({ ok: false, reason: "delivery-not-configured" });
    const insecure = await deliverLead(lead, {
      ...base,
      formsOrigin: "http://agrobridge-website.netlify.app",
      idempotencyKey: nextKey(),
    });
    expect(insecure).toEqual({ ok: false, reason: "delivery-not-configured" });
  });

  it("lets a configured webhook take precedence over Netlify Forms", async () => {
    const calls: Array<{ url: string; init: RequestInit }> = [];
    const result = await deliverLead(lead, {
      ...base,
      webhookUrl: "https://crm.example.test/hook",
      idempotencyKey: nextKey(),
      fetchFn: fakeFetch(200, "{}", calls),
      createReferenceId: () => "AB-HOOK",
    });
    expect(result).toEqual({ ok: true, referenceId: "AB-HOOK", mode: "webhook" });
    expect(calls[0].url).toBe("https://crm.example.test/hook");
  });

  it("without the mode, production still refuses (no silent default)", async () => {
    const result = await deliverLead(lead, {
      nodeEnv: "production",
      webhookUrl: null,
      deliveryMode: null,
      idempotencyKey: nextKey(),
    });
    expect(result).toEqual({ ok: false, reason: "delivery-not-configured" });
  });
});
