import { createHash } from "node:crypto";
import { CONSENT_WORDING_VERSION, type LeadInput } from "./schema";

export type DeliverResult =
  | { ok: true; referenceId: string; mode: "webhook" | "development" }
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
}

const IDEMPOTENCY_TTL_MS = 10 * 60_000;

const PURPOSE_BY_TYPE: Record<LeadInput["type"], string> = {
  farmer: "respond_to_farmer_registration_request",
  service: "respond_to_service_request",
  investor: "respond_to_investor_enquiry",
  partner: "respond_to_partner_enquiry",
  contact: "respond_to_contact_message",
};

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
