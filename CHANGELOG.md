# Changelog

All notable changes to the AgroBridge website are recorded here.

## [Unreleased]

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
