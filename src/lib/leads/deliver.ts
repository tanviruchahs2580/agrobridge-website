import { createHash } from "node:crypto";
import { CONSENT_WORDING_VERSION, type LeadInput } from "./schema";

export type DeliverResult =
  | { ok: true; referenceId: string; mode: "webhook" | "netlify-forms" | "development" }
  | {
      ok: false;
      reason:
        | "delivery-not-configured"
        | "delivery-failed"
        | "idempotency-conflict";
    };

export interface DeliverOptions {
  nodeEnv?: string;
  webhookUrl?: string | null;
  webhookSecret?: string | null;
  idempotencyKey?: string | null;
  fetchFn?: typeof fetch;
  createReferenceId?: () => string;
  /** "netlify-forms" enables the Netlify Forms adapter (no webhook needed). */
  deliveryMode?: string | null;
  /** Origin of the deploy that registered the form, e.g. https://site.netlify.app */
  formsOrigin?: string | null;
}

const PURPOSE_BY_TYPE: Record<LeadInput["type"], string> = {
  farmer: "respond_to_farmer_registration_request",
  service: "respond_to_service_request",
  investor: "respond_to_investor_enquiry",
  partner: "respond_to_partner_enquiry",
  contact: "respond_to_contact_message",
};

/* ------------------------------------------------------------------ */
/* Netlify Forms adapter                                               */
/* ------------------------------------------------------------------ */

/** Must match the form name in public/__forms.html (test-enforced). */
export const NETLIFY_FORM_NAME = "agrobridge-leads";
/** Static skeleton path: Netlify only processes form POSTs to static files. */
export const NETLIFY_FORMS_PATH = "/__forms.html";
/**
 * Present in the skeleton file. If a POST response contains it, the CDN
 * served the static file instead of processing a submission (form
 * detection disabled) — treated as a FAILURE, never as success.
 */
export const FORMS_SKELETON_MARKER = "agrobridge-forms-skeleton";
/** Every field Netlify should store; must exist in the skeleton form. */
export const NETLIFY_FORM_FIELDS = [
  "referenceId",
  "type",
  "name",
  "phone",
  "email",
  "organisation",
  "village",
  "union",
  "upazila",
  "mainCrop",
  "farmSize",
  "preferredCentre",
  "message",
  "locale",
  "sourcePath",
  "consentPurpose",
  "consentWordingVersion",
  "consentCapturedAt",
] as const;

export function buildNetlifyFormBody(
  lead: LeadInput,
  referenceId: string,
  receivedAt: string,
): URLSearchParams {
  const values: Record<(typeof NETLIFY_FORM_FIELDS)[number], string | undefined> = {
    referenceId,
    type: lead.type,
    name: lead.name,
    phone: "phone" in lead ? lead.phone : undefined,
    email: "email" in lead ? lead.email : undefined,
    organisation: "organisation" in lead ? lead.organisation : undefined,
    village: "village" in lead ? lead.village : undefined,
    union: "union" in lead ? lead.union : undefined,
    upazila: "upazila" in lead ? lead.upazila : undefined,
    mainCrop: "mainCrop" in lead ? lead.mainCrop : undefined,
    farmSize: "farmSize" in lead ? lead.farmSize : undefined,
    preferredCentre: "preferredCentre" in lead ? lead.preferredCentre : undefined,
    message: "message" in lead ? lead.message : undefined,
    locale: lead.locale ?? "bn",
    sourcePath: lead.sourcePath,
    consentPurpose: PURPOSE_BY_TYPE[lead.type],
    consentWordingVersion: CONSENT_WORDING_VERSION,
    consentCapturedAt: receivedAt,
  };
  const body = new URLSearchParams({ "form-name": NETLIFY_FORM_NAME });
  for (const field of NETLIFY_FORM_FIELDS) {
    const value = values[field];
    if (value !== undefined && value !== "") body.set(field, value);
  }
  return body;
}

const IDEMPOTENCY_TTL_MS = 10 * 60_000;

// In-flight + completed deliveries by hashed idempotency key (never the raw
// key). Concurrent same-key calls coalesce onto ONE promise registered
// before any await, so double-taps cannot create duplicate deliveries.
// Per-instance only — the authoritative endpoint enforces durably.
const idempotencyCache = new Map<
  string,
  { fingerprint: string; promise: Promise<DeliverResult>; expiresAt: number }
>();

function hash(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

function pruneIdempotencyCache(now: number): void {
  if (idempotencyCache.size <= 1000) return;
  for (const [key, entry] of idempotencyCache) {
    if (entry.expiresAt <= now) idempotencyCache.delete(key);
  }
}

function defaultReferenceId(): string {
  const suffix = crypto.randomUUID().replace(/-/g, "").slice(0, 16).toUpperCase();
  return `AB-${suffix}`;
}

async function extractDownstreamReference(
  response: Response,
): Promise<string | null> {
  try {
    const body = (await response.clone().json()) as {
      data?: { referenceCode?: unknown; referenceId?: unknown };
      referenceCode?: unknown;
      referenceId?: unknown;
    };
    const candidate =
      body?.data?.referenceCode ?? body?.data?.referenceId ?? body?.referenceCode;
    return typeof candidate === "string" && candidate.length > 0
      ? candidate
      : null;
  } catch {
    return null;
  }
}

/**
 * Deliver a validated lead (PRD §13.9 BFF behaviour):
 * - Stamps consent metadata (purpose, wording version, locale, source
 *   route, timestamp) and forwards with the Idempotency-Key header.
 * - Surfaces the authoritative system's referenceCode when it returns one.
 * - Same key + same payload replays/coalesces; different payload conflicts.
 * - Production webhooks must use https (PII + secret in transit).
 * - Targets, in order: LEAD_WEBHOOK_URL (CRM/automation), then Netlify
 *   Forms when LEAD_DELIVERY_MODE=netlify-forms, then dev-accept locally.
 * - Without a target in production: REFUSES — never fake success.
 *
 * Logs never include personal data — only the lead type and reference ID.
 */
export async function deliverLead(
  lead: LeadInput,
  options: DeliverOptions = {},
): Promise<DeliverResult> {
  const nodeEnv = options.nodeEnv ?? process.env.NODE_ENV;
  const webhookUrl =
    options.webhookUrl ?? (process.env.LEAD_WEBHOOK_URL || null);
  const webhookSecret =
    options.webhookSecret ?? (process.env.LEAD_WEBHOOK_SECRET || null);
  const fetchFn = options.fetchFn ?? fetch;
  const createReferenceId = options.createReferenceId ?? defaultReferenceId;
  // Build-time values (inlined by next.config `env` from netlify.toml and
  // Netlify's deploy context): Netlify does not expose netlify.toml
  // variables to functions at runtime.
  const deliveryMode =
    options.deliveryMode !== undefined ? options.deliveryMode : process.env.LEAD_DELIVERY_MODE || null;
  const formsOrigin =
    options.formsOrigin !== undefined ? options.formsOrigin : process.env.LEAD_FORMS_ORIGIN || null;

  if (webhookUrl && nodeEnv === "production" && !webhookUrl.startsWith("https://")) {
    return { ok: false, reason: "delivery-not-configured" };
  }

  const idempotencyKey = options.idempotencyKey || null;
  const cacheKey = idempotencyKey ? hash(idempotencyKey) : null;
  const fingerprint = hash(JSON.stringify(lead)).slice(0, 32);
  const now = Date.now();
  pruneIdempotencyCache(now);

  if (cacheKey) {
    const hit = idempotencyCache.get(cacheKey);
    if (hit && hit.expiresAt > now) {
      if (hit.fingerprint !== fingerprint) {
        return { ok: false, reason: "idempotency-conflict" };
      }
      return hit.promise;
    }
    if (hit) idempotencyCache.delete(cacheKey);
  }

  const doDeliver = async (): Promise<DeliverResult> => {
    if (webhookUrl) {
      const fallbackReferenceId = createReferenceId();
      const receivedAt = new Date().toISOString();
      try {
        const headers: Record<string, string> = {
          "content-type": "application/json",
        };
        if (webhookSecret) headers["x-agrobridge-secret"] = webhookSecret;
        if (idempotencyKey) headers["idempotency-key"] = idempotencyKey;
        const response = await fetchFn(webhookUrl, {
          method: "POST",
          headers,
          body: JSON.stringify({
            referenceId: fallbackReferenceId,
            receivedAt,
            consent: {
              purpose: PURPOSE_BY_TYPE[lead.type],
              wordingVersion: CONSENT_WORDING_VERSION,
              locale: lead.locale ?? "bn",
              sourcePath: lead.sourcePath ?? null,
              capturedAt: receivedAt,
            },
            lead,
          }),
          signal: AbortSignal.timeout(8000),
        });
        if (!response.ok) return { ok: false, reason: "delivery-failed" };
        const downstreamRef = await extractDownstreamReference(response);
        return {
          ok: true,
          referenceId: downstreamRef ?? fallbackReferenceId,
          mode: "webhook",
        };
      } catch {
        return { ok: false, reason: "delivery-failed" };
      }
    }

    if (deliveryMode === "netlify-forms") {
      if (!formsOrigin || (nodeEnv === "production" && !formsOrigin.startsWith("https://"))) {
        return { ok: false, reason: "delivery-not-configured" };
      }
      const referenceId = createReferenceId();
      const receivedAt = new Date().toISOString();
      try {
        const response = await fetchFn(`${formsOrigin.replace(/\/$/, "")}${NETLIFY_FORMS_PATH}`, {
          method: "POST",
          headers: {
            "content-type": "application/x-www-form-urlencoded",
            accept: "text/html",
          },
          body: buildNetlifyFormBody(lead, referenceId, receivedAt).toString(),
          redirect: "manual",
          signal: AbortSignal.timeout(8000),
        });
        // Netlify answers a processed submission with its own success page
        // (2xx) or a redirect to a custom one (3xx). Anything else — or the
        // skeleton file itself echoed back — means nothing was recorded.
        const accepted = response.status >= 200 && response.status < 400;
        const text = accepted ? (await response.text()).slice(0, 200_000) : "";
        if (!accepted || text.includes(FORMS_SKELETON_MARKER)) {
          console.warn(
            JSON.stringify({ event: "lead_delivery_failed", mode: "netlify-forms", status: response.status }),
          );
          return { ok: false, reason: "delivery-failed" };
        }
        console.info(JSON.stringify({ event: "lead_delivered", mode: "netlify-forms", type: lead.type, referenceId }));
        return { ok: true, referenceId, mode: "netlify-forms" };
      } catch {
        return { ok: false, reason: "delivery-failed" };
      }
    }

    if (nodeEnv === "production") {
      return { ok: false, reason: "delivery-not-configured" };
    }

    const referenceId = createReferenceId();
    console.info(
      JSON.stringify({
        event: "lead_accepted_dev",
        type: lead.type,
        referenceId,
      }),
    );
    return { ok: true, referenceId, mode: "development" };
  };

  if (!cacheKey) return doDeliver();

  const promise = doDeliver();
  idempotencyCache.set(cacheKey, {
    fingerprint,
    promise,
    expiresAt: now + IDEMPOTENCY_TTL_MS,
  });
  const result = await promise;
  if (!result.ok) {
    // Only successes replay; failures may be retried with the same key.
    const current = idempotencyCache.get(cacheKey);
    if (current?.promise === promise) idempotencyCache.delete(cacheKey);
  }
  return result;
}
