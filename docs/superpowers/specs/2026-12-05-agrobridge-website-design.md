# AgroBridge Website — Design Spec

**Date:** 2026-12-05 · **Repo:** `tanviruchahs2580/agrobridge-website` · **Status:** Approved by owner instruction ("full permission to execute"; blueprint supplied in full)

## Intent

Build AgroBridge's public website as an **investor-ready agritech business platform** — not a shop, not a brochure. One site serving three audiences: farmers (BN-first, mobile-first), investors/partners (EN-capable, evidence-first), and suppliers/ecosystem partners.

## Verified facts the site may state

- 2 physical service centres: Mollapara and Taherpur (exact addresses/hours: owner to supply — config-driven, see below).
- 100 registered farmers (registered ≠ active/transacting; never conflated).
- Core operating area: Puthia-focused. **Taherpur's upazila is NOT asserted** — records conflict (Bagmara vs Puthia); site shows "Taherpur" with a verification flag in data until owner confirms.
- Active categories: seeds, fertilizers, pesticides, drone services, agricultural tools/agri inputs, digital app (7 listed categories incl. "other farm inputs").
- Revenue, margins, active-farmer counts, order volumes: **not reported** — displayed as "Not reported / প্রকাশিত নয়", never estimated.

## Goals / Non-goals / Anti-goals

- **Goals:** P0 launch site (blueprint §15 Phase 1) complete and deployable: Home, About, Business Model, Services (+3 subpages), Farmers, Locations, Technology/App, Impact, Investors, Partners, Resources, News, Contact, Quality & Compliance, Privacy, Terms. BN (default) + EN. Lead capture wired to a delivery adapter. SEO/metadata/sitemap/robots. Tests + CI.
- **Non-goals (Phase 2–4, architecture-ready but not built):** farmer CRM/ops dashboard, live inventory/prices, investor data room, CMS UI. These are documented roadmap + typed integration points (env-based API/webhook config), not fake screens.
- **Anti-goals:** no fabricated testimonials, yields, prices, stock, logos, licences, or app features; no AI-generated "farmer" photography presented as real; no duplicate farmer database; no secrets in repo.

## Approaches considered

1. **Next.js 16 + TypeScript + Tailwind v4, `[lang]` routing** — SSR/SSG, per-locale metadata, image optimization, static prerender. Chosen.
2. Vite SPA (reuse existing app stack) — rejected: poor SEO/indexing for investor discovery; existing app stays separate per blueprint §8.1.
3. Static HTML — rejected: no i18n routing, metadata, or lead endpoints without rework.

## Architecture

- `app/[lang]/…` pages; `app/page.tsx` redirects `/` → `/bn`. No middleware.
- `src/i18n/dictionaries/{bn,en}.ts` — single typed dictionary; parity enforced by test. Language = dictionary keys, not a library (no next-intl dependency needed at this size).
- `src/data/` — services, centres (+ `verificationStatus`), metrics snapshot, news/resources, images (only HEAD-verified Unsplash URLs; credit line in footer).
- `src/config/site.ts` — owner-supplied facts (phone, WhatsApp, email, app URL, legal name). Empty value ⇒ UI conditionally omits the element. Never invented.
- `src/lib/leads/` — Zod schemas (BD phone normalisation), honeypot, delivery adapter: `LEAD_WEBHOOK_URL` POST if set; dev-only accept otherwise; production without delivery target returns an error + phone fallback CTA. Leads are never silently dropped.
- Fonts: Hind Siliguri (BN+EN) via `next/font/google`. Palette per blueprint §12: Forest `#166534`, Soft `#F5F7F3`, Charcoal `#202923`, Sage `#A3B18A`, White.
- Design principle (frontend-design): one bold moment — full-bleed field photography hero with the Bengali headline "কৃষকের সব প্রয়োজন, এক প্ল্যাটফর্মে।" — everything else quiet, white-space-led, left-aligned, real links over decoration. No numbered-marker decoration except the genuine 4-step "How it works" sequence; no gradient washes; shadows minimal.
- Images: temporary verified Unsplash photography, clearly replaceable via `src/data/images.ts`; footer credits Unsplash and notes replacement with AgroBridge's own photography after launch.

## SEO / a11y / performance

Per-locale `generateMetadata` (title/description/OpenGraph/hreflang alternates), `app/sitemap.ts`, `app/robots.ts`, semantic landmarks, skip-link, visible focus, `prefers-reduced-motion` respected, min 48px touch targets on primary CTAs, `next/image` with `sizes`, lazy below-fold images.

## Forms

Farmer registration, service (drone) request, investor request, partner/supplier, contact — all share the lead pipeline with a `type` discriminator routed per blueprint §13. Client validation mirrors server Zod schemas. Success state shows a reference ID; failure states stay on-page with field errors.

## Testing

Vitest: dictionary parity, no-empty-keys, lead schema (valid/invalid BD phone, honeypot field), data honesty (metrics nulls stay null; Taherpur has no upazila claim; every image URL is in the verified list; no price/stock fields exist), route-manifest completeness. Gates: `typecheck`, `lint`, `test`, `build`, HTTP smoke of every route × 2 locales, screenshot review of Home.

## Open items for owner (do not block launch; config/UI already handles absence)

Legal company name/registration · centre street addresses, hours, phone, map pins · Taherpur upazila confirmation · official phone/WhatsApp/email · app download URL · licence/authorisation documents for Compliance page · partner logos (permission) · 3–5 real farmer case studies (Impact page ships with an honest "case studies in documentation" state until supplied — no fabricated stories).
