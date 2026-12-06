# Changelog

All notable changes to the AgroBridge website are recorded here.

## [Unreleased]

## [2.0.0] - 2026-12-06 — Investor-grade overhaul

Audit, plan and evidence: `docs/overhaul-2026-12/` (01 audit & plan · 02 design system · 03 verification).

### Added

- **Investor Relations rebuilt as an investment case.**
  - Key facts, then an investment thesis.
  - Cited market context from BBS figures, labelled as context and not company performance.
  - The model by status (Live / Pilot / Planned), current traction and next milestones.
  - KPI framework (definitions only), a phased expansion strategy with the current phase marked, and a new-centre playbook.
  - Use of funds, risks with mitigations, reporting principles and functional accountability.
  - A five-step due-diligence process, a confidential investor enquiry form, and a sticky in-page section nav.
- **Working lead delivery.** A Netlify Forms adapter is used when no webhook is configured; precedence is webhook → Netlify Forms → refuse.
  - Static form registry at `/__forms.html`, excluded from the proxy and from robots.
  - A response only counts as delivered when the form handler confirms it.
  - `x-agrobridge-dry-run` validates without delivering.
- **Design system**: new palette (deep green, harvest gold, warm neutrals) with WCAG AA evidence.
  - Shared icon set, section primitives, architecture and business-model diagrams, and status badges.
  - New logo mark and favicon.
  - Documented in `docs/overhaul-2026-12/02-design-system.md`.
- **Corporate chrome**: dark utility bar (region, configured contacts, Quality & Compliance / Partnerships / Knowledge Hub, language switch); primary nav with active state; accessible mobile menu (Escape closes it and returns focus); four-column corporate footer with centre links.
- **Home**: hero with the owner-mandated Bangla headline and a dated, unaudited operating snapshot, followed by model pillars, an icon service grid, a cited market band, how it works, the network, platform architecture, audience routes and a closing CTA.
- **Page sections**: market stats, leadership grid (renders nothing until profiles exist), form layout, partner application, legal page with table of contents, closing CTA and centre links.
- Organization JSON-LD with conditional legal name and contact point, plus WebSite JSON-LD. OG metadata now includes site name, alternate locale and image alt text.
- Environment variables `NEXT_PUBLIC_LEGAL_NAME` and `LEAD_DELIVERY_MODE`, documented in `.env.example`.
- Tests:
  - Netlify Forms contract and delivery paths.
  - Lead API dry-run.
  - NFC storage of Bangla copy and known status keys.
  - Empty newsroom excluded from the sitemap; OG alt text.
  - WebSite JSON-LD.
  - Smoke checks for redirects, the forms registry and the API disallow rule.

### Changed

- Every page template (32 routes plus the not-found page) was rewritten in both locales: confident, precise copy instead of disclaimer-first copy, with one methodology section (Impact) instead of caveats on every page.
- Service cards are icon-led instead of photo-led, so stock people are never mistaken for staff. Photography is captioned "Illustrative" and credited without "temporary".
- Each service page gets a dedicated request section, with the service pre-selected in the form, and related services.
- Location pages: operating badges, a facts panel, directions and a sibling-centre link.
- Quality & Compliance publishes policies, not a public evidence register. `/about/compliance` permanently redirects to `/quality-compliance`.
- Bangla pages use Bangla numerals in step numbers and counts. Letter-spacing is reset for Bangla, so it no longer breaks conjuncts.
- On phones, wide tables become a definition list (investor KPIs) and stacked cards (business-model economics).
- The newsroom is hidden from the sitemap and marked `noindex` while empty. `X-Powered-By` is removed.

### Fixed

- Every form failed in production ("Online submission is unavailable"); see *Working lead delivery* above.
- The investor page layout merged "Our solution" into "Current traction".
- Heading levels skipped from h1 to h3 on Services, Agricultural Inputs, For Farmers and How it works.
- The header utility bar sat outside any landmark. It is now one `<header>` landmark that sticks at −2.5rem.
- A doubled anchor offset (`scroll-padding` plus `scroll-margin`) landed in-page links 208px low.
- The Technology integration copy overstated current integration. It now describes what happens today and states the single-record goal as a goal.

### Removed

- Public "verification in progress" licence statements, "Not reported" value columns, empty-state placeholder boxes and preview news items.

## [1.1.0] - 2026-12-06 — Enterprise V2 and Netlify hosting

### Added

- Netlify preview hosting configuration (`netlify.toml`, site `agrobridge-website`) and a GitHub Actions Linux deploy workflow with live smoke; first deploy awaits the `NETLIFY_AUTH_TOKEN` repository secret.
- Enterprise V2 upgrade: canonical BN-at-root routing, PRD sitemap routes, hardened lead API, security headers, design tokens/fonts, mobile action bar.
- Enterprise tab-pill header (utility strip, segmented language switch, pill mobile menu) and a full audit with quality rating (`docs/enterprise-v2/audit-2026-12-06.md`: 78 → 89/100 website scope).

### Changed

- Female-worker stock photo replaced everywhere with a realistic male farmer planting photo (visually verified); hero eyebrow restyled as a contrast-safe pill badge.

### Fixed

- Lighthouse color-contrast failures (badge + low-opacity text raised to `/70`; footer credit contrast) — home and investors now score 100/100/100 (Accessibility/Best Practices/SEO, local preview).

## [1.0.0] - 2026-12-05

### Added

- Bilingual (বাংলা default / English) Next.js 16 corporate website: Home, About, Business Model,
  Services (+ Drone, Agricultural Inputs, Machinery & Tools), For Farmers, Locations,
  Technology/AgroBridge App, Impact, Investors, Partners, Knowledge Hub (+ articles), News,
  Contact, Quality & Compliance, Privacy, Terms — statically prerendered in both locales.
- Verified operating snapshot (2 centres, 100 registered farmers, Puthia-focused) with honest
  “Not reported” states for unmeasured metrics; Taherpur upazila intentionally unasserted pending verification.
- Lead capture (farmer registration, service, investor, partner, contact) with Zod validation,
  Bangladeshi phone normalisation, honeypot anti-spam, rate-limited API route, and a webhook
  delivery adapter that refuses silently-dropped leads in production.
- SEO: per-locale metadata with hreflang alternates, sitemap, robots, manifest, favicon.
- Test suite (Vitest): dictionary parity, data-honesty guards, lead schema/delivery, route
  manifest, sitemap coverage; runtime smoke script over all routes × locales.
- Visually verified temporary Unsplash photography with truthful alt text (replacement with
  AgroBridge's own field photography tracked as post-launch work).
- CI workflow (typecheck, lint, test, build on Node 22).
