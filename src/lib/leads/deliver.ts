import type { LeadInput } from "./schema";

export type DeliverResult =
  | { ok: true; referenceId: string; mode: "webhook" | "development" }
  | { ok: false; reason: "delivery-not-configured" | "delivery-failed" };

export interface DeliverOptions {
  nodeEnv?: string;
  webhookUrl?: string | null;
  webhookSecret?: string | null;
  fetchFn?: typeof fetch;
  createReferenceId?: () => string;
}

function defaultReferenceId(): string {
  const suffix = crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase();
  return `AB-${suffix}`;
}

/**
 * Deliver a validated lead.
 *
 * - With LEAD_WEBHOOK_URL set: POSTs the lead to the operator's endpoint
 *   (e.g. the existing AgroBridge API) and reports real success/failure.
 * - Without it in non-production: accepts locally for development only.
 * - Without it in production: REFUSES (ok:false) so a lead is never
 *   silently dropped while the visitor believes it was sent.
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
  const referenceId = createReferenceId();

  if (webhookUrl) {
    try {
      const headers: Record<string, string> = {
        "content-type": "application/json",
      };
      if (webhookSecret) headers["x-agrobridge-secret"] = webhookSecret;
      const response = await fetchFn(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({
          referenceId,
          receivedAt: new Date().toISOString(),
          lead,
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) return { ok: false, reason: "delivery-failed" };
      return { ok: true, referenceId, mode: "webhook" };
    } catch {
      return { ok: false, reason: "delivery-failed" };
    }
  }

  if (nodeEnv === "production") {
    return { ok: false, reason: "delivery-not-configured" };
  }

  console.info(
    JSON.stringify({
      event: "lead_accepted_dev",
      type: lead.type,
      referenceId,
    }),
  );
  return { ok: true, referenceId, mode: "development" };
}
