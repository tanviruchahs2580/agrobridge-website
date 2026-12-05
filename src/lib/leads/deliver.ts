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

// Successful deliveries by hashed idempotency key (never the raw key).
// In-memory per instance — the authoritative endpoint must enforce the
// same semantics durably; this guards double-taps/retries at the BFF.
const idempotencyCache = new Map<
  string,
  { fingerprint: string; referenceId: string; mode: "webhook" | "development"; expiresAt: number }
>();

function hash(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

function defaultReferenceId(): string {
  const suffix = crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase();
  return `AB-${suffix}`;
}

/**
 * Deliver a validated lead (PRD §13.9 BFF behaviour):
 * - Stamps consent metadata (purpose, wording version, locale, source
 *   route, timestamp) and forwards with the Idempotency-Key header.
 * - Same key + same payload replays the original result (one delivery);
 *   same key + different payload is an idempotency conflict.
 * - With LEAD_WEBHOOK_URL set: POSTs to the authoritative endpoint.
 * - Without it in non-production: accepts locally for development only.
 * - Without it in production: REFUSES — a lead is never silently dropped
 *   while the visitor believes it was sent.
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

  const idempotencyKey = options.idempotencyKey || null;
  const cacheKey = idempotencyKey ? hash(idempotencyKey) : null;
  const fingerprint = hash(JSON.stringify(lead)).slice(0, 32);

  if (cacheKey) {
    const hit = idempotencyCache.get(cacheKey);
    if (hit && hit.expiresAt > Date.now()) {
      if (hit.fingerprint !== fingerprint) {
        return { ok: false, reason: "idempotency-conflict" };
      }
      return { ok: true, referenceId: hit.referenceId, mode: hit.mode };
    }
    if (hit) idempotencyCache.delete(cacheKey);
  }

  const complete = (
    result: Extract<DeliverResult, { ok: true }>,
  ): DeliverResult => {
    if (cacheKey) {
      idempotencyCache.set(cacheKey, {
        fingerprint,
        referenceId: result.referenceId,
        mode: result.mode,
        expiresAt: Date.now() + IDEMPOTENCY_TTL_MS,
      });
    }
    return result;
  };

  if (webhookUrl) {
    const referenceId = createReferenceId();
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
          referenceId,
          receivedAt,
          consent: {
            purpose: `respond_to_${lead.type}_request`,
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
      return complete({ ok: true, referenceId, mode: "webhook" });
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
  return complete({ ok: true, referenceId, mode: "development" });
}
