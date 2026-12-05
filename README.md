# AgroBridge Website

**AgroBridge — Integrated Agricultural Services & Technology Platform**

Investor-ready bilingual (বাংলা default / English) corporate website for AgroBridge, built to the
AgroBridge Website Architecture & Investor-Readiness Blueprint (Phase 1 / P0 release). It is a public
business platform — farmer services, locations, technology, impact, and investor relations — not an
online shop and not a duplicate of the AgroBridge farmer app.

Repo: `tanviruchahs2580/agrobridge-website` · Design spec: `docs/superpowers/specs/2026-12-05-agrobridge-website-design.md` · Plan: `docs/superpowers/plans/2026-12-05-agrobridge-website.md` · Environment/image audit: `docs/audit/env-and-image-audit.md`

## Quick start

Requires Node.js 22 LTS (pinned in `.nvmrc`; local verification for v1.0.0 ran on Node v24.19.0 — see audit doc).

```bash
npm install
cp .env.example .env.local   # adjust values; never commit .env.local
npm run dev                  # http://localhost:3000 (redirects to /bn)
```

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server on port 3000 |
| `npm run build` / `npm run start` | Production build / serve on port 3000 |
| `npm test` | Vitest suite (dictionary parity, data honesty, lead schemas, routes, sitemap) |
| `npm run typecheck` | `tsc --noEmit` (strict) |
| `npm run lint` | ESLint (Next.js flat config) |
| `node scripts/smoke.mjs` | Runtime smoke against a running server (`SMOKE_BASE_URL` overridable) |

CI (`.github/workflows/ci.yml`) runs typecheck → lint → test → build on Node 22.

## Stack

- **Next.js 16.5 / React 19.3 / TypeScript (strict)** — App Router, `[lang]` segment, statically prerendered pages
- **Tailwind CSS v4** — blueprint palette in `src/app/globals.css` (`@theme`): Forest `#166534`, Soft `#F5F7F3`, Charcoal `#202923`, Sage `#A3B18A`
- **Hind Siliguri** (Bengali + Latin) via `next/font/google`
- **Zod** lead validation · **Vitest** tests · npm (no pnpm)

## How the site is organised

- `app/[lang]/…` — every public page in both locales (`/bn` default, `/en`); `/` redirects by `Accept-Language`
- `src/i18n/dictionaries/{bn,en}.ts` — all UI copy; BN is the type source, EN must match key-for-key (test-enforced)
- `src/data/` — verified content only: centres, services, metrics snapshot, images, news/resources
- `src/config/site.ts` — owner-supplied facts from `NEXT_PUBLIC_*` env vars; **empty ⇒ the UI omits the element** (a phone number is never invented)
- `src/lib/leads/` — lead schemas (BD phone normalisation), delivery adapter, honeypot anti-spam
- `app/api/leads/route.ts` — validated lead intake with rate limiting; returns a reference ID

### Honesty rules built into the code (do not weaken)

Verified snapshot only: **2 centres (Mollapara, Taherpur) · 100 registered farmers · Puthia-focused ·
7 listed categories**. Revenue, gross profit, monthly active / transacting farmers, repeat rate,
orders, and drone-operation counts are `null` in `src/data/metrics.ts` and render as “Not reported”
until Finance reports real figures (GMV ≠ revenue ≠ gross profit). **Taherpur's upazila is not asserted**
(records conflict — Bagmara vs Puthia) until the owner verifies it. There are no prices, live-stock
claims, fabricated testimonials/case studies, partner logos, licence numbers, or unbuilt app features
presented as live — unbuilt capabilities are labelled Pilot / Roadmap / Coming Soon. Automated tests
(`tests/data-honesty.test.ts`) fail if any of these regress.

### Lead delivery — wire this before public launch

Forms validate client- and server-side, then `deliverLead()` either POSTs to `LEAD_WEBHOOK_URL`
(point it at the existing AgroBridge API enquiry route when ready) or, in production without a
webhook, **refuses with a clear user-facing message** — a lead is never silently dropped. In
development it accepts locally for testing. Set `LEAD_WEBHOOK_SECRET` to send `x-agrobridge-secret`;
verify it on the receiving endpoint. Never expose farmer personal data in logs (the adapter logs only
type + reference ID).

## Environment variables

See `.env.example`. Public (`NEXT_PUBLIC_*`): `SITE_URL`, `LEGAL_NAME`, `PHONE_DISPLAY`, `PHONE_TEL`,
`WHATSAPP_NUMBER`, `CONTACT_EMAIL`, `APP_ANDROID_URL`. Server-only: `LEAD_WEBHOOK_URL`,
`LEAD_WEBHOOK_SECRET`. Leave owner contact values empty until confirmed — the site hides those
elements rather than showing placeholders.

## Updating content (governance)

| Content | Where | Cadence / owner |
|---|---|---|
| Verified metrics | `src/data/metrics.ts` + `lastUpdated` | Monthly, Operations/Finance — only measured values |
| Centre details | `src/data/centres.ts` (+ env contact facts) | On change, Admin — confirm Taherpur upazila first |
| Services & status | `src/data/services.ts` | On change, Operations |
| News / resources | `src/data/content.ts` | Weekly / monthly, Field & Content teams |
| Page copy (BN/EN) | `src/i18n/dictionaries/` | Keep both locales in sync (parity test) |
| Photography | `src/data/images.ts` | Replace Unsplash temporaries with AgroBridge's own field photos post-launch; verify subject + alt text, add ID to the verified set |

## Owner data still needed (blueprint §17 checklist)

Legal company name/registration · Mollapara & Taherpur exact addresses, GPS, hours, contact persons ·
**Taherpur upazila confirmation** · official phone/WhatsApp/email · Android app URL · pesticide licence
& supplier authorisation details for the Quality & Compliance page · partner logos (with permission) ·
3–5 documented farmer case studies (date, place, problem, service, evidence) for the Impact page ·
monthly sales/margin/repeat-farmer reporting to replace `null` metrics · real centre/app screenshots.

## Roadmap (not in this release)

Phase 2: CRM/lead integration with the existing AgroBridge API (Express/Prisma), drone booking
workflow, catalogue integration, centre-wise operations. Phase 3: verified KPI dashboard, comments-
controlled Investor Data Room (authenticated, expiring access, audit logs, watermarking — never public
URLs), CMS. Phase 4: multi-centre onboarding and expansion analytics. The lead adapter and env-based
config in this release are the integration seams; **no second farmer database should be created** —
the website integrates with the existing app's central operational data via API.

## Deploy

**Netlify (current preview hosting):** site `agrobridge-website` → https://agrobridge-website.netlify.app
(`netlify.toml` in repo). Deploys run from GitHub Actions on Linux (`.github/workflows/deploy-netlify.yml`:
build → deploy → live smoke). One-time setup: add the `NETLIFY_AUTH_TOKEN` repository secret
(personal access token from app.netlify.com → User settings → Applications), then run the workflow
manually or push to `main`. Local Windows `netlify deploy --build` fails in Turbopack edge bundling —
use CI/Git builds. Before the real domain is bought, canonical URLs point at the netlify.app preview
origin (`NEXT_PUBLIC_SITE_URL` in `netlify.toml`); updating that one value + DNS moves everything.

Alternative: Vercel-ready (static SSG + one Node API route) — import the repo, set the env vars above
(especially `LEAD_WEBHOOK_URL` before announcing the forms), build command `npm run build`. Suggested
production domain per blueprint: `agrobridge.com.bd` (verify availability/DNS first); future subdomains
`app.` / `ops.` / `invest.` are separate systems, out of scope here.

## Safety & isolation

This repo is fully isolated from the existing AgroBridge app (`projects\Agro bridge app`): separate
folder, git history, port 3000 (never 5173/4000), no shared `.env`, no copied secrets. `.env*` files
are gitignored; only `.env.example` (names only) is committed. Temporary Unsplash photography is
credited in the footer and must be replaced with AgroBridge's own imagery.
