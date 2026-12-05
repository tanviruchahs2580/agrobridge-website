const BASE = process.env.SMOKE_BASE_URL ?? "http://localhost:3000";

const PATHS = [
  "",
  "/about",
  "/business-model",
  "/services",
  "/services/drone",
  "/services/agri-inputs",
  "/services/machinery-tools",
  "/farmers",
  "/locations",
  "/technology/agrobridge-app",
  "/impact",
  "/investors",
  "/partners",
  "/resources",
  "/resources/safe-pesticide-use",
  "/resources/fertilizer-basics",
  "/resources/preparing-for-drone-service",
  "/news",
  "/contact",
  "/quality-compliance",
  "/privacy",
  "/terms",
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

// Locale pages
for (const lang of ["bn", "en"]) {
  for (const path of PATHS) {
    const res = await get(`/${lang}${path}`);
    const html = await res.text();
    check(`GET /${lang}${path} -> 200`, res.status === 200, `(got ${res.status})`);
    check(
      `GET /${lang}${path} html lang=${lang}`,
      html.includes(`<html lang="${lang}"`),
    );
    check(`GET /${lang}${path} brand present`, html.includes("AgroBridge"));
    check(
      `GET /${lang}${path} no >undefined<`,
      !html.includes(">undefined<"),
    );
  }
}

// Home hero headlines per locale
{
  const bnHtml = await (await get("/bn")).text();
  check("BN hero headline", bnHtml.includes("কৃষকের সব প্রয়োজন"));
  const enHtml = await (await get("/en")).text();
  check("EN hero headline", enHtml.includes("Everything a farmer needs"));
  check("EN home shows not-reported honesty note", enHtml.includes("Not reported") || enHtml.includes("100 registered farmers"));
}

// Root redirect honours Accept-Language, defaults to Bangla
{
  const resDefault = await get("/");
  const locDefault = resDefault.headers.get("location") ?? "";
  check("GET / redirects to /bn by default", locDefault.endsWith("/bn"), `(location=${locDefault})`);
  const resEn = await get("/", { headers: { "accept-language": "en-US,en;q=0.9" } });
  const locEn = resEn.headers.get("location") ?? "";
  check("GET / redirects to /en for English visitors", locEn.endsWith("/en"), `(location=${locEn})`);
}

// 404
{
  const res = await get("/bn/this-page-does-not-exist");
  check("GET unknown route -> 404", res.status === 404, `(got ${res.status})`);
}

// SEO files
{
  const sitemapText = await (await get("/sitemap.xml")).text();
  check("sitemap contains /bn/about", sitemapText.includes("/bn/about"));
  check("sitemap contains /en/investors", sitemapText.includes("/en/investors"));
  const robotsText = await (await get("/robots.txt")).text();
  check("robots references sitemap", robotsText.includes("sitemap"));
  const manifestText = await (await get("/manifest.webmanifest")).text();
  check("manifest names AgroBridge", manifestText.includes("AgroBridge"));
  const iconRes = await get("/icon.svg");
  check("icon.svg -> 200", iconRes.status === 200, `(got ${iconRes.status})`);
}

// Lead endpoint: invalid rejected, valid accepted (or cleanly refused when
// production has no webhook configured — never a 400/500 for valid input).
{
  const invalid = await fetch(`${BASE}/api/leads`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ type: "farmer", name: "X", phone: "123", consent: false, website: "" }),
  });
  check("POST /api/leads invalid -> 400", invalid.status === 400, `(got ${invalid.status})`);

  const valid = await fetch(`${BASE}/api/leads`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      type: "farmer",
      name: "Smoke Test Farmer",
      phone: "+8801712345678",
      preferredCentre: "mollapara",
      consent: true,
      website: "",
    }),
  });
  const validBody = await valid.json().catch(() => ({}));
  check(
    "POST /api/leads valid -> 200 (dev) or 503 delivery-not-configured (prod, no webhook)",
    valid.status === 200 || valid.status === 503,
    `(got ${valid.status} ${JSON.stringify(validBody)})`,
  );
  if (valid.status === 200) {
    check("valid lead returns referenceId", typeof validBody.referenceId === "string" && validBody.referenceId.startsWith("AB-"));
  }

  const honeypot = await fetch(`${BASE}/api/leads`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      type: "contact",
      name: "Bot",
      message: "spam spam spam spam",
      consent: true,
      website: "http://spam.example",
    }),
  });
  check("POST /api/leads honeypot filled -> 400", honeypot.status === 400, `(got ${honeypot.status})`);
}

console.log(failures === 0 ? "\nSMOKE: ALL PASS" : `\nSMOKE: ${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
