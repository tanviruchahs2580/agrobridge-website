import { describe, expect, it } from "vitest";
import { POST } from "../app/api/leads/route";

const URL = "http://localhost:3000/api/leads";

function jsonRequest(body: unknown, headers: Record<string, string> = {}) {
  return new Request(URL, {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
}

const validFarmer = {
  type: "farmer",
  name: "Route Test Farmer",
  phone: "+8801712345678",
  village: "Test Village",
  upazila: "Puthia",
  consent: true,
  website: "",
};

describe("POST /api/leads handler contract", () => {
  it("rejects submissions without an Idempotency-Key (400) with request headers", async () => {
    const res = await POST(jsonRequest(validFarmer));
    expect(res.status).toBe(400);
    expect(res.headers.get("x-request-id")).toBeTruthy();
    expect(res.headers.get("cache-control")).toBe("no-store");
    const body = (await res.json()) as { error: { code: string } };
    expect(body.error.code).toBe("IDEMPOTENCY_KEY_REQUIRED");
  });

  it("returns 422 with safe fieldErrors for invalid payloads", async () => {
    const res = await POST(
      jsonRequest(
        { ...validFarmer, phone: "123" },
        { "idempotency-key": "route-key-422-0001" },
      ),
    );
    expect(res.status).toBe(422);
    const body = (await res.json()) as {
      error: { code: string; fieldErrors: Record<string, string> };
    };
    expect(body.error.code).toBe("VALIDATION_ERROR");
    expect(body.error.fieldErrors.phone).toBeTruthy();
    // Internal validator codes must not leak to API consumers.
    expect(body.error.fieldErrors.phone).not.toContain("invalid-bd-phone");
  });

  it("accepts a valid farmer lead in development with the 201 RECEIVED envelope", async () => {
    const res = await POST(
      jsonRequest(validFarmer, { "idempotency-key": "route-key-201-0001" }),
    );
    expect(res.status).toBe(201);
    const body = (await res.json()) as {
      success: boolean;
      data: { referenceCode: string; status: string };
      meta: { requestId: string };
    };
    expect(body.success).toBe(true);
    expect(body.data.status).toBe("RECEIVED");
    expect(body.meta.requestId).toBeTruthy();
  });

  it("validates without delivering when the dry-run header is set", async () => {
    const res = await POST(
      jsonRequest(validFarmer, {
        "idempotency-key": "route-key-dry-0001",
        "x-agrobridge-dry-run": "1",
      }),
    );
    expect(res.status).toBe(200);
    const body = (await res.json()) as { success: boolean; data: { status: string; dryRun: boolean } };
    expect(body.data).toEqual({ status: "VALIDATED", dryRun: true });
  });

  it("still rejects invalid payloads in dry-run mode", async () => {
    const res = await POST(
      jsonRequest(
        { ...validFarmer, phone: "123" },
        { "idempotency-key": "route-key-dry-0002", "x-agrobridge-dry-run": "1" },
      ),
    );
    expect(res.status).toBe(422);
  });

  it("rejects oversize chunked bodies with 413 before parsing", async () => {
    const big = JSON.stringify({
      type: "contact",
      name: "x".repeat(20_000),
      message: "hello there, this is a long message",
      consent: true,
      website: "",
    });
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new TextEncoder().encode(big));
        controller.close();
      },
    });
    const req = new Request(URL, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "idempotency-key": "route-key-413-0001",
      },
      body: stream,
      // @ts-expect-error Node undici requires duplex for stream bodies.
      duplex: "half",
    });
    const res = await POST(req);
    expect(res.status).toBe(413);
  });

  it("rejects non-JSON content types with 415", async () => {
    const req = new Request(URL, {
      method: "POST",
      headers: { "content-type": "text/plain", "idempotency-key": "route-key-415-0001" },
      body: "{}",
    });
    const res = await POST(req);
    expect(res.status).toBe(415);
  });
});
