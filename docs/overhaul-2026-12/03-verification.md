# Overhaul 2026-12 — Verification Report

Date: 2026-12-06 · Branch `claude/sweet-mendel-6j6c15` (baseline `main` @ `3cbd7d6`) · Plan: `01-audit-and-plan.md`

This report records what was checked before release, the results, what is still open, and what only the
owner can do. Deployment checks (deploy preview and production) are recorded on the pull request and
in the release summary, because they happen after this file is committed.

## 1. Quality gate (local production build, Node 22)

| Gate | Result |
|---|---|
| `npm run typecheck` (strict) | Pass, 0 errors |
| `npm run lint` (Next + jsx-a11y) | Pass, 0 warnings |
| `npm test` (Vitest) | **75 / 75 passed** in 11 files |
| `npm run build` | Pass: 75 static pages generated, plus the dynamic `/api/leads` and `/opengraph-image` |
| `node scripts/smoke.mjs` (production server) | **198 / 198 checks passed** (see below) |

The smoke suite covers:

- Every route in both locales, including one `<h1>`, `lang`, canonical and hreflang per page.
- The Bangla and English hero copy.
- 308 redirects (`/bn/*`, trailing slash, renamed slugs, `/about/compliance`).
- `sitemap.xml`, `robots.txt` (sitemap reference and `/api/` disallowed), manifest and icon.
- The `/__forms.html` registry.
- The lead API contract: 400 without an idempotency key, 422 envelope with field errors, 200 for a dry run, 201 (development) or 503 (production without delivery), `no-store`, and honeypot rejection.

Running the smoke suite twice in a row against one server correctly returns **429 RATE_LIMITED** on the
API checks. The limiter is working; it is not a defect.

## 2. Browser QA (Playwright + Chromium)

| Check | Scope | Result |
|---|---|---|
| Accessibility: axe-core 4.x, WCAG 2.0/2.1 A + AA + best-practice | All 66 sitemap URLs at 1280px and 375px (132 page-views) | **0 violations** |
| Horizontal overflow at 360px, exactly one `<h1>`, runtime errors | All 66 sitemap URLs | 0 overflow, 66/66 single `<h1>`, 0 page errors |
| Heading order (no skipped levels) | All Bangla pages | 0 skips |
| Sticky header | `/en/investors` scrolled | One `banner` landmark. The utility bar scrolls away and the main bar plus section nav stay pinned with no gap. Anchor targets land 120px from the top |
| Client-side navigation | Home → Locations / Impact / Contact / Business Model | Soft navigation (no full reload), correct `<h1>` and `lang`, 0 errors |
| Visual review | Desktop 1440px: Home (BN/EN), Investors, Business Model, Locations, Technology. Mobile 390px: Home, Investors, Drone service, Contact | Reviewed. Issues found were fixed (see §3) |

Accessibility was verified with axe-core, the engine behind Lighthouse's accessibility audit, across
every page instead of Lighthouse on two pages. The contrast evidence for every token pairing is in
`02-design-system.md` §3.

## 3. Defects found during QA and fixed before release

| Defect | Fix |
|---|---|
| Investor KPI table clipped sideways on phones | Rebuilt as a definition list that stacks below `sm` |
| 7-column economics table unreadable at 360px | Stacked cards below `md`; keyboard-focusable scroll container above |
| h1 → h3 skips on 4 page types (8 URLs) | `headingLevel` prop on `ServiceCard` and `NumberedSteps` |
| Header utility bar outside any landmark (all pages) | Single `<header>` sticking at −2.5rem |
| Duplicate landmark name on Business Model | Scroll container uses `role="group"` |
| 13px labels at 4.38:1 contrast in the new mobile cards | Raised to `/70` (6.07:1) |
| Anchor links landed 208px low (`scroll-padding` and `scroll-margin` stacked) | One `scroll-padding-top: 7.5rem` |
| Dark page header merged into the dark diagram section | Diagram moved to a dark panel on a light section |
| "Planned" badges stretched across roadmap cards | `items-start` |
| Technology copy overstated integration ("requests flow into the operating system") | Now describes the reference-numbered routing that exists today; the single record is stated as a goal |
| "Investors" duplicated in the utility bar and the primary nav | Utility bar now links Quality & Compliance (a due-diligence page that was previously footer-only) |
| Bangla letter-spacing broke conjuncts; Latin step numbers on Bangla pages; unclear drone icon | Tracking reset for `:lang(bn)`; Bangla numerals; icon redrawn |

## 4. Scorecard (same parameters as the audit, out of 10)

The "After" column is what the code can reach on its own. The ceiling column shows where the owner
actions in §5 take it.

| # | Parameter | Before | After | Ceiling | What still limits it |
|---|---|---:|---:|---:|---|
| A | Investor trust & narrative | 3 | 8 | 9 | Leadership profiles, legal entity, reconciled financials |
| B | Content & copy (BN/EN) | 4 | 8 | 9 | Owner proofreading of Bangla tone; real case studies |
| C | Information architecture | 6 | 8 | 9 | Newsroom returns when real news exists |
| D | Visual design / UI | 5 | 8 | 9 | Own photography |
| E | UX & conversion | 2 | 6 | 9 | Forms fail closed until Netlify form detection is on; no published phone/email |
| F | Imagery & brand | 4 | 6 | 9 | Stock imagery, though now captioned, landscape-led and icon-led |
| G | Frontend engineering | 8 | 9 | 9 | — |
| H | Backend / lead pipeline | 5 | 8 | 9 | One-time activation; later a webhook into the AgroBridge API |
| I | SEO & social | 7 | 9 | 9 | Production domain |
| J | Security & privacy | 7 | 8 | 8 | CSP keeps `'unsafe-inline'` (SSG cannot carry per-request nonces) |
| K | Accessibility | 8 | 9 | 9 | — |
| L | Performance | 7 | 8 | 8 | Home now requests 2 optimised images instead of 9. HTML is larger because of richer content (175 KB raw, ~24 KB gzip) |
| M | DevOps / repo governance | 5 | 6 | 8 | Repository still public |
| N | Legal & compliance exposure | 4 | 7 | 9 | Counsel review of Privacy/Terms |

## 5. Owner actions (in priority order)

1. **Turn on lead capture:** Netlify → *Site configuration → Forms* → enable form detection, then
   trigger a redeploy. Add an email notification for the `agrobridge-leads` form. Until then the API
   refuses submissions with a clear message (nothing is lost silently). Alternatively set
   `LEAD_WEBHOOK_URL` (and `LEAD_WEBHOOK_SECRET`) to the AgroBridge API.
2. **Publish at least one official contact:** set `NEXT_PUBLIC_CONTACT_EMAIL` and/or
   `NEXT_PUBLIC_PHONE_DISPLAY` + `NEXT_PUBLIC_PHONE_TEL` + `NEXT_PUBLIC_WHATSAPP_NUMBER` in Netlify
   environment variables. The utility bar, footer, contact page, mobile call button and JSON-LD
   contact point appear automatically.
3. **Legal entity:** set `NEXT_PUBLIC_LEGAL_NAME`. It appears in the footer copyright, investor key
   facts and Organization JSON-LD.
4. **Make the GitHub repository private.** Netlify keeps access through its GitHub app. Internal
   audit and threat-model documents are currently public.
5. **Leadership:** add approved names, roles and bios to `src/data/leadership.ts`. The section
   renders on About and Investors automatically.
6. **Photography:** replace the illustrative images in `src/data/images.ts` with AgroBridge's own
   (centres, staff, field services).
7. **Domain:** buy and point a domain (e.g. `agrobridge.com.bd`), then update `NEXT_PUBLIC_SITE_URL`
   in `netlify.toml`.
8. **Counsel review** of Privacy, Terms and Quality & Compliance wording. Prepare licence documents and
   reconciled KPIs for the data room. Confirm Taherpur's upazila.

## 6. Known issues and residual risks

| Item | Impact | Status |
|---|---|---|
| **Prefetch 404s in the browser console.** Next 16's optimistic routing assumes `/locations` matches `[lang]` with `lang=locations`, because the Bangla-at-root rewrite hides the `[lang]` segment. The guessed segment prefetch returns 404, then the client asks the server for the real route. | Console noise only. Navigation stays client-side and correct (verified). | Pre-existing: production shows it today on `/news` and `/privacy`. A fix means restructuring locale routing; deferred. |
| CSP allows `'unsafe-inline'` scripts | Weaker XSS defence-in-depth | Pre-existing, documented in the threat model. Nonces are impossible with fully static HTML. |
| Lead rate limiter is in-memory per function instance | Best-effort on serverless | Pre-existing. Netlify Forms adds its own spam filtering; the honeypot and validation remain. |
| Illustrative stock photography | Reverse-image search identifies it | Captioned and credited; owner action 6 |
| Netlify Forms needs one-time UI activation | Forms fail closed until then | Owner action 1 |

## 7. Rollback

Each deploy is atomic on Netlify. To roll back, use *Deploys → previous production deploy → Publish
deploy* (instant), or `git revert` the merge commit on `main` (auto-deploys). A live
publish → rollback → republish rehearsal is recorded in `docs/enterprise-v2/verification-report.md`.
