import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/leads/schema";
import { deliverLead } from "@/lib/leads/deliver";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16_384;
const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60_000;

// Best-effort in-memory limiter (per server instance). Replace with a
// durable limiter (edge/WAF or Redis) when the CRM integration lands.
// Client IPs are stored only as short hashes, never raw.
const hits = new Map<string, number[]>();

function rateLimited(hashedKey: string): boolean {
  const now = Date.now();
  const recent = (hits.get(hashedKey) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(hashedKey, recent);
  return recent.length > RATE_LIMIT;
}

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
  const respond = (status: number, body: unknown) =>
    NextResponse.json(body, {
      status,
      headers: {
        "X-Request-Id": requestId,
        "Cache-Control": "no-store",
      },
    });

  const forwardedFor = request.headers.get("x-forwarded-for") ?? "";
  const clientIp = forwardedFor.split(",")[0]?.trim() || "local";
  const rateKey = createHash("sha256").update(clientIp).digest("hex").slice(0, 24);
  if (rateLimited(rateKey)) {
    return respond(
      429,
      errorBody(requestId, "RATE_LIMITED", "Too many requests. Please try again shortly."),
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return respond(
      415,
      errorBody(requestId, "UNSUPPORTED_MEDIA_TYPE", "Expected application/json."),
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return respond(
      413,
      errorBody(requestId, "PAYLOAD_TOO_LARGE", "Request body is too large."),
    );
  }

  const idempotencyKey = request.headers.get("idempotency-key")?.trim() || null;
  if (!idempotencyKey) {
    return respond(
      400,
      errorBody(
        requestId,
        "IDEMPOTENCY_KEY_REQUIRED",
        "An Idempotency-Key header is required for submissions.",
      ),
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return respond(
      400,
      errorBody(requestId, "MALFORMED_REQUEST", "Request body is not valid JSON."),
    );
  }

  if (JSON.stringify(body).length > MAX_BODY_BYTES) {
    return respond(
      413,
      errorBody(requestId, "PAYLOAD_TOO_LARGE", "Request body is too large."),
    );
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path.map(String).join(".") || "form";
      if (!fieldErrors[field]) fieldErrors[field] = issue.message;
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
