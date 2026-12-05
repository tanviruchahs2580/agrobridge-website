import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/leads/schema";
import { deliverLead } from "@/lib/leads/deliver";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 32_768;
const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60_000;

// Best-effort in-memory limiter (per server instance). Replace with a
// durable limiter (e.g. Upstash) when the CRM integration lands.
const hits = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > RATE_LIMIT;
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: "payload-too-large" },
      { status: 413 },
    );
  }

  const forwardedFor = request.headers.get("x-forwarded-for") ?? "";
  const clientKey = forwardedFor.split(",")[0]?.trim() || "local";
  if (rateLimited(clientKey)) {
    return NextResponse.json(
      { ok: false, error: "rate-limited" },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid-json" },
      { status: 400 },
    );
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        errors: parsed.error.issues.map((issue) => ({
          field: issue.path.map(String).join(".") || "form",
          code: issue.code,
        })),
      },
      { status: 400 },
    );
  }

  const result = await deliverLead(parsed.data);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.reason },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true, referenceId: result.referenceId });
}
