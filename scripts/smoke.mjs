const BASE = process.env.SMOKE_BASE_URL ?? "http://localhost:3000";

const PATHS = [
  "",
  "/about",
  "/about/our-story",
  "/about/compliance",
  "/business-model",
  "/services",
  "/services/agricultural-inputs",
  "/services/seeds",
  "/services/fertilizers",
  "/services/crop-protection",
  "/services/drone",
  "/services/machinery-tools",
  "/farmers",
  "/farmers/register",
  "/farmers/how-it-works",
  "/locations",
  "/locations/mollapara",
  "/locations/taherpur",
  "/technology/agrobridge-app",
  "/impact",
  "/investors",
  "/investors/request-information",
  "/partners",
  "/partners/suppliers",
  "/partners/institutions",
  "/resources",
  "/resources/safe-pesticide-use",
  "/resources/fertilizer-basics",
  "/resources/preparing-for-drone-service",
  "/news",
  "/news/website-launched",
  "/contact",
  "/quality-compliance",
  "/privacy",
  "/terms",
  "/accessibility",
];

let failures = 0;
function check(name, ok, detail = "") {
  if (ok) {
    console.log(`PASS ${name}`);
  } else {
    failures += 1;
    console.log(`FAIL ${name} ${detail}`);
  }
}

async function get(path, init) {
  return fetch(`${BASE}${path}`, { redirect: "manual", ...init });
}

// Locale pages: Bangla canonical at root, English under /en (PRD §5.1).
for (const path of PATHS) {
  const bnRes = await get(path === "" ? "/" : path);
  const bnHtml = await bnRes.text();
  check(`GET bn ${path || "/"} -> 200`, bnRes.status === 200, `(got ${bnRes.status})`);
  check(`GET bn ${path || "/"} html lang=bn-BD`, bnHtml.includes('<html lang="bn-BD"'));
  check(`GET bn ${path || "/"} brand present`, bnHtml.includes("AgroBridge"));

  const enRes = await get(`/en${path}`);
  const enHtml = await enRes.text();
  check(`GET en /en${path} -> 200`, enRes.status === 200, `(got ${enRes.status})`);
  check(`GET en /en${path} html lang=en`, enHtml.includes('<html lang="en"'));
}

// Hero headlines per locale (PRD §9.2)
{
  const bnHtml = await (await get("/")).text();
  check("BN hero headline (PRD §9.2)", bnHtml.includes("কৃষকের প্রয়োজন"));
  const enHtml = await (await get("/en")).text();
  check("EN hero headline (PRD §9.2)", enHtml.includes("connected around farmers"));
}

// Canonical redirects
{
  const bnLegacy = await get("/bn/about");
  check(
    "GET /bn/about -> 308 /about",
    bnLegacy.status === 308 &&
      new URL(bnLegacy.headers.get("location") ?? "", BASE).pathname === "/about",
    `(got ${bnLegacy.status} ${bnLegacy.headers.get("location")})`,
  );
  const legacyInputs = await get("/services/agri-inputs");
  check(
    "GET /services/agri-inputs -> 308 agricultural-inputs",
    legacyInputs.status === 308 &&
      new URL(legacyInputs.headers.get("location") ?? "", BASE).pathname ===
        "/services/agricultural-inputs",
    `(got ${legacyInputs.status} ${legacyInputs.headers.get("location")})`,
  );
}

// 404
{
  const res = await get("/this-page-does-not-exist");
  check("GET unknown route -> 404", res.status === 404, `(got ${res.status})`);
}

// Security headers (PRD §17.4)
{
  const res = await get("/");
  const csp = res.headers.get("content-security-policy") ?? "";
  check("CSP header present with frame-ancestors", csp.includes("frame-ancestors 'none'"));
  check("nosniff header", res.headers.get("x-content-type-options") === "nosniff");
  check("frame DENY header", res.headers.get("x-frame-options") === "DENY");
}

// SEO files
{
  const sitemapText = await (await get("/sitemap.xml")).text();
  check(
    "sitemap contains BN /about canonical (unprefixed, any origin)",
    sitemapText.includes("/about<") && !sitemapText.includes("/bn/about<"),
  );
  check("sitemap contains EN /en/about", sitemapText.includes("/en/about<"));
  check("sitemap contains register route", sitemapText.includes("/farmers/register<"));
  const robotsText = await (await get("/robots.txt")).text();
  check("robots references sitemap", robotsText.includes("sitemap"));
  const manifestText = await (await get("/manifest.webmanifest")).text();
  check("manifest names AgroBridge", manifestText.includes("AgroBridge"));
  const iconRes = await get("/icon.svg");
  check("icon.svg -> 200", iconRes.status === 200, `(got ${iconRes.status})`);
}

// Lead endpoint v2 envelope (PRD §13)
const idemKey = () => `smoke-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
async function postLead(body, withKey = true) {
  return fetch(`${BASE}/api/leads`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...(withKey ? { "Idempotency-Key": idemKey() } : {}),
    },
    body: JSON.stringify(body),
  });
}
{
  const noKey = await postLead(
    { type: "contact", name: "Smoke", message: "Hello there, this is a test.", consent: true, website: "" },
    false,
  );
  check("POST /api/leads without Idempotency-Key -> 400", noKey.status === 400, `(got ${noKey.status})`);
  check("no-key response has X-Request-Id", !!noKey.headers.get("x-request-id"));
  check("no-key response Cache-Control no-store", noKey.headers.get("cache-control") === "no-store");

  const invalid = await postLead({
    type: "farmer",
    name: "Smoke",
    phone: "123",
    consent: true,
    website: "",
  });
  const invalidBody = await invalid.json().catch(() => ({}));
  check("POST /api/leads invalid -> 422", invalid.status === 422, `(got ${invalid.status})`);
  check(
    "422 envelope has VALIDATION_ERROR + fieldErrors",
    invalidBody?.error?.code === "VALIDATION_ERROR" && !!invalidBody?.error?.fieldErrors?.phone,
  );

  const valid = await postLead({
    type: "farmer",
    name: "Smoke Test Farmer",
    phone: "+8801712345678",
    village: "Test Village",
    upazila: "Puthia",
    preferredCentre: "mollapara",
    locale: "en",
    sourcePath: "/farmers/register",
    consent: true,
    website: "",
  });
  const validBody = await valid.json().catch(() => ({}));
  check(
    "POST /api/leads valid -> 201 (dev) or 503 delivery-not-configured (prod, no webhook)",
    valid.status === 201 || valid.status === 503,
    `(got ${valid.status} ${JSON.stringify(validBody)})`,
  );
  check("valid response Cache-Control no-store", valid.headers.get("cache-control") === "no-store");
  if (valid.status === 201) {
    check(
      "201 envelope referenceCode + RECEIVED",
      validBody?.data?.status === "RECEIVED" &&
        typeof validBody?.data?.referenceCode === "string",
    );
  }

  const honeypot = await postLead({
    type: "contact",
    name: "Bot",
    message: "spam spam spam spam",
    consent: true,
    website: "http://spam.example",
  });
  check("POST /api/leads honeypot filled -> 422", honeypot.status === 422, `(got ${honeypot.status})`);
}

console.log(failures === 0 ? "\nSMOKE: ALL PASS" : `\nSMOKE: ${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
