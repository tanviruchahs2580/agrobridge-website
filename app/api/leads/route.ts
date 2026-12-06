import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/leads/schema";
import { deliverLead } from "@/lib/leads/deliver";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16_384;
const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60_000;
const IDEMPOTENCY_KEY_MIN = 8;
const IDEMPOTENCY_KEY_MAX = 200;

// Best-effort in-memory limiter (per server instance). Replace with a
// durable limiter (edge/WAF or Redis) when the CRM integration lands.
// Client IPs are stored only as short hashes, never raw.
const hits = new Map<string, number[]>();

function rateLimited(hashedKey: string): boolean {
  const now = Date.now();
  if (hits.size > 1000) {
    for (const [key, stamps] of hits) {
      if (stamps.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(key);
    }
  }
  const recent = (hits.get(hashedKey) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(hashedKey, recent);
  return recent.length > RATE_LIMIT;
}

class PayloadTooLargeError extends Error {}

async function readBodyWithLimit(request: Request): Promise<string> {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BODY_BYTES) {
      await reader.cancel().catch(() => undefined);
      throw new PayloadTooLargeError();
    }
    chunks.push(value);
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(merged);
}

const SAFE_FIELD_MESSAGES: Record<string, string> = {
  name: "Check the name you entered.",
  phone: "Enter a valid mobile number.",
  email: "Enter a valid email address.",
  organisation: "Check the organisation name.",
  village: "Check the village or locality.",
  union: "Check the union name.",
  upazila: "Check the upazila name.",
  mainCrop: "Check the crop entry.",
  farmSize: "Check the farm size entry.",
  preferredCentre: "Choose a valid centre.",
  message: "Check your message.",
  consent: "Consent is required to proceed.",
};

function errorBody(
  requestId: string,
  code: string,
  message: string,
  fieldErrors?: Record<string, string>,
) {
  return {
    success: false as const,
    error: {
      code,
      message,
      ...(fieldErrors ? { fieldErrors } : {}),
    },
    meta: { requestId },
  };
}

export async function POST(request: Request) {
  const requestId = crypto.randomUUID();
  const respond = (status: number, body: unknown, extraHeaders: Record<string, string> = {}) =>
    NextResponse.json(body, {
      status,
      headers: {
        "X-Request-Id": requestId,
        "Cache-Control": "no-store",
        ...extraHeaders,
      },
    });

  // Trusted client IP: platform-set x-real-ip first, else the LAST
  // X-Forwarded-For hop (appended by the trusted proxy; the first hop is
  // client-spoofable). Hashed before storage.
  const forwardedFor = request.headers.get("x-forwarded-for") ?? "";
  const forwardedHops = forwardedFor.split(",").map((s) => s.trim()).filter(Boolean);
  const clientIp =
    request.headers.get("x-real-ip")?.trim() ||
    forwardedHops[forwardedHops.length - 1] ||
    "local";
  const rateKey = createHash("sha256").update(clientIp).digest("hex").slice(0, 24);
  if (rateLimited(rateKey)) {
    return respond(
      429,
      errorBody(requestId, "RATE_LIMITED", "Too many requests. Please try again shortly."),
      { "Retry-After": "60" },
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return respond(
      415,
      errorBody(requestId, "UNSUPPORTED_MEDIA_TYPE", "Expected application/json."),
    );
  }

  const idempotencyKey = request.headers.get("idempotency-key")?.trim() || null;
  if (
    !idempotencyKey ||
    idempotencyKey.length < IDEMPOTENCY_KEY_MIN ||
    idempotencyKey.length > IDEMPOTENCY_KEY_MAX
  ) {
    return respond(
      400,
      errorBody(
        requestId,
        "IDEMPOTENCY_KEY_REQUIRED",
        "An Idempotency-Key header (8–200 characters) is required for submissions.",
      ),
    );
  }

  let rawBody: string;
  try {
    rawBody = await readBodyWithLimit(request);
  } catch (err) {
    if (err instanceof PayloadTooLargeError) {
      return respond(
        413,
        errorBody(requestId, "PAYLOAD_TOO_LARGE", "Request body is too large."),
      );
    }
    throw err;
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody) as unknown;
  } catch {
    return respond(
      400,
      errorBody(requestId, "MALFORMED_REQUEST", "Request body is not valid JSON."),
    );
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path.map(String).join(".") || "form";
      if (!fieldErrors[field]) {
        fieldErrors[field] =
          SAFE_FIELD_MESSAGES[field] ?? "Check the submitted information.";
      }
    }
    return respond(
      422,
      errorBody(
        requestId,
        "VALIDATION_ERROR",
        "Please check the submitted information.",
        fieldErrors,
      ),
    );
  }

  if (!parsed.data.locale) {
    const acceptLanguage = (request.headers.get("accept-language") ?? "").toLowerCase();
    parsed.data.locale = acceptLanguage.startsWith("en") ? "en" : "bn";
  }

  // Dry run: full validation without delivery. Lets smoke tests exercise
  // the live endpoint without creating real submissions.
  if (request.headers.get("x-agrobridge-dry-run") === "1") {
    return respond(200, {
      success: true,
      data: { status: "VALIDATED", dryRun: true },
      meta: { requestId },
    });
  }

  const result = await deliverLead(parsed.data, { idempotencyKey });
  if (!result.ok) {
    if (result.reason === "idempotency-conflict") {
      return respond(
        409,
        errorBody(
          requestId,
          "IDEMPOTENCY_CONFLICT",
          "This submission key was already used with different information. Please start a new request.",
        ),
      );
    }
    return respond(
      503,
      errorBody(
        requestId,
        result.reason === "delivery-not-configured"
          ? "DELIVERY_NOT_CONFIGURED"
          : "DEPENDENCY_UNAVAILABLE",
        "We could not submit your request right now. Please try again or contact us by phone.",
      ),
    );
  }

  return respond(201, {
    success: true,
    data: {
      referenceCode: result.referenceId,
      status: "RECEIVED",
      message:
        "Your request has been received. This is not a confirmed service booking.",
    },
    meta: { requestId },
  });
}
