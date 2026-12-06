# AgroBridge Website

**AgroBridge — Integrated Agricultural Services & Technology**

Bilingual (বাংলা default / English) corporate and investor-relations website for AgroBridge, an
integrated agricultural services company operating service centres in Rajshahi, Bangladesh. It is a
public business platform (farmer services, service centres, technology, impact, partnerships and
investor relations). It is not an online shop and does not duplicate the AgroBridge farmer app.

- Live: https://agrobridge-website.netlify.app (Netlify, auto-deploys from `main`)
- Overhaul 2026-12: audit & plan `docs/overhaul-2026-12/01-audit-and-plan.md` · design system
  `docs/overhaul-2026-12/02-design-system.md` · verification `docs/overhaul-2026-12/03-verification.md`
- Earlier history: `docs/superpowers/`, `docs/enterprise-v2/`, `docs/audit/`

## Quick start

Requires Node.js 22 LTS (`.nvmrc`).

```bash
npm install
cp .env.example .env.local   # adjust values; never commit .env.local
npm run dev                  # http://localhost:3000 serves Bangla at the root
```

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server on port 3000 |
| `npm run build` / `npm run start` | Production build / serve on port 3000 |
| `npm test` | Vitest suite (see *Tests* below) |
| `npm run typecheck` | `tsc --noEmit` (strict) |
| `npm run lint` | ESLint (Next.js flat config, jsx-a11y) |
| `SMOKE_BASE_URL=<url> node scripts/smoke.mjs` | Runtime smoke (default `http://localhost:3000`) against a running server: every route × locale, redirects, SEO files, forms skeleton, lead API contract |

CI (`.github/workflows/ci.yml`) runs typecheck → lint → test → build → smoke on Node 22.

## Stack

- **Next.js 16.5 / React 19 / TypeScript (strict)**: App Router, every page statically prerendered in both locales
- **Tailwind CSS v4**: tokens in `src/app/globals.css` (`@theme`): deep green `#0e5a3c`, dark `#072a1d`, harvest gold `#d9a93f`, charcoal `#18211c`. See the design-system doc
- **Inter** (Latin) + **Noto Sans Bengali** via `next/font/google`
- **Zod 4** validation · **Vitest** · npm

## Routing

- Bangla is canonical at the root (`/about`). `proxy.ts` rewrites it internally to the `[lang]=bn` segment.
- English lives under `/en/...`.
- Legacy `/bn/...`, trailing-slash and renamed URLs resolve in one 308 hop. `/about/compliance`
  now redirects to `/quality-compliance`.
- `app/[lang]/…` holds every public page; `app/api/leads` is the lead BFF.

## How the code is organised

| Path | Contents |
|---|---|
| `src/i18n/dictionaries/{bn,en}.ts` | All copy. BN is the type source; EN must match key-for-key (test-enforced). Bangla is stored in Unicode NFC |
| `src/data/` | Verified content only: centres, services (+status), metrics snapshot, images, resources, news, leadership. Market statistics and their sources live in the dictionaries |
| `src/config/site.ts` | Owner-supplied facts from `NEXT_PUBLIC_*` env vars. **Empty ⇒ the element is omitted** (contacts are never invented) |
| `src/components/` | `layout/` (header, footer, mobile bar), `ui/` (primitives, icons, diagrams), `sections/` (page sections), `services/`, `forms/` |
| `src/lib/leads/` | Lead schemas (BD phone normalisation), delivery adapter (webhook / Netlify Forms), anti-spam |
| `src/lib/metadata.ts`, `structured-data.ts` | Per-page metadata, hreflang, OG, Organization + WebSite JSON-LD |

## Content rules (do not weaken)

- **Claims stay as large as the evidence.** Verified snapshot: 2 service centres (Mollapara,
  Taherpur), 100 registered farmers (unaudited, dated), Puthia-focused, 7 service categories.
- **Unmeasured metrics are not published.** Revenue, gross profit, active/transacting farmers, repeat
  rate, orders and drone operations are `null` in `src/data/metrics.ts`. They are never shown as
  blanks or estimates. The site publishes the KPI *definitions* (GMV ≠ revenue ≠ gross profit;
  registered ≠ active).
- **National ambition is labelled strategy.** Roadmap phases 2–4 are marked *Planned*. Services and
  revenue streams carry Available / Limited / Pilot / Planned status.
- **Taherpur's upazila is not asserted** (records conflict) until the owner verifies it.
- No prices, stock claims, testimonials, partner logos, licence numbers or leadership profiles until
  they are real and approved. `LeadershipGrid` and the newsroom render nothing while their data is empty.
- Market statistics are official sources (BBS), each cited on the page, and labelled as market
  context, not AgroBridge performance.

`tests/data-honesty.test.ts` and `tests/dictionaries.test.ts` fail if these regress.

## Lead delivery

Forms validate client- and server-side, then `deliverLead()` (`src/lib/leads/deliver.ts`) tries, in
order:

1. **Webhook:** `LEAD_WEBHOOK_URL` set → POST JSON (optional `x-agrobridge-secret` from
   `LEAD_WEBHOOK_SECRET`). Use this to connect the AgroBridge API.
2. **Netlify Forms:** `LEAD_DELIVERY_MODE=netlify-forms` (set in `netlify.toml`). The API posts the
   lead server-side to `/__forms.html`, whose hidden form `agrobridge-leads` Netlify registers at
   deploy. Submissions appear under *Netlify → Forms*. **Requires form detection to be enabled once in
   the Netlify UI.** Until then delivery fails closed with a clear message.
3. **Development:** accepted locally for testing.
4. **Otherwise:** refused with a clear user-facing message. A lead is never silently dropped.

Every lead gets a reference ID. Logs never contain personal data. The API supports
`x-agrobridge-dry-run: 1`, which validates without delivering; the smoke test uses it against
deployed environments.

## Environment variables

See `.env.example`.

- **Public:** `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_LEGAL_NAME`, `NEXT_PUBLIC_PHONE_DISPLAY`,
  `NEXT_PUBLIC_PHONE_TEL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_CONTACT_EMAIL`,
  `NEXT_PUBLIC_APP_ANDROID_URL`.
- **Server:** `LEAD_WEBHOOK_URL`, `LEAD_WEBHOOK_SECRET`, `LEAD_DELIVERY_MODE`.

Netlify `[build.environment]` values are build-time only, so `next.config.ts` inlines
`LEAD_DELIVERY_MODE` and the deploy origin (`LEAD_FORMS_ORIGIN`) into the server bundle.

## Tests

| File | Guards |
|---|---|
| `dictionaries.test.ts` | BN/EN key parity, no empty strings, NFC storage, known status keys |
| `data-honesty.test.ts` | Verified centres and snapshot only, unreported metrics stay null, no price/stock/yield claims, verified images with bilingual alt text, regulated services gated |
| `leads.test.ts`, `lead-route.test.ts` | Schemas, phone normalisation, envelope, idempotency, rate limit, honeypot, dry-run |
| `netlify-forms.test.ts` | Forms skeleton ↔ field contract, delivery success/failure paths, webhook precedence |
| `proxy.test.ts`, `locales.test.ts`, `routes.test.ts` | Canonical routing, redirects, route manifest |
| `metadata.test.ts`, `structured-data.test.ts` | Sitemap coverage, hreflang, OG, JSON-LD |
| `smoke.test.ts` | Design tokens and global CSS contract |

## Updating content

| Content | Where | Owner |
|---|---|---|
| Snapshot metrics (+ `lastUpdated`) | `src/data/metrics.ts` | Operations/Finance: measured values only |
| Centres | `src/data/centres.ts` | Admin: confirm Taherpur upazila first |
| Services & status | `src/data/services.ts` | Operations |
| Leadership | `src/data/leadership.ts` | Management: approved names, roles, bios |
| News / resources | `src/data/content.ts` | Content team |
| Copy (BN/EN) | `src/i18n/dictionaries/` | Keep both locales in sync |
| Photography | `src/data/images.ts` | Replace illustrative Unsplash images with AgroBridge's own |

## Owner actions still required

See `docs/overhaul-2026-12/03-verification.md` §5. In short:

- Enable Netlify form detection (or set `LEAD_WEBHOOK_URL`).
- Set the official contacts and legal name.
- Add the leadership profiles.
- Supply own photography, the production domain, and a counsel review of the legal pages.

## Deploy

Netlify site `agrobridge-website` is Git-connected: pushing to `main` builds on Netlify's Linux
builders with the Next.js runtime, and pull requests get deploy previews. A manual GitHub Actions
deploy workflow remains as a fallback (needs the `NETLIFY_AUTH_TOKEN` secret). Canonical URLs follow
`NEXT_PUBLIC_SITE_URL` in `netlify.toml`. Changing that one value plus DNS moves the site to the
production domain (suggested: `agrobridge.com.bd`, availability to be verified).

## Safety & isolation

This repo is isolated from the AgroBridge app: separate history, port 3000, no shared `.env`, no
copied secrets. `.env*` files are gitignored; only `.env.example` (names only) is committed.
