# AgroBridge Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (owner supplied "full permission to execute" = inline/native execution) to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Launch-ready bilingual (BN default / EN) investor-ready AgroBridge corporate website (Phase 1 / P0 of the blueprint), in a new isolated GitHub repo, with honest metrics, lead capture, and full test/build evidence.

**Architecture:** Next.js 16 App Router, `app/[lang]` segment, typed BN/EN dictionaries, `src/data` content layer, `src/config/site.ts` for owner facts (absent ⇒ element omitted), lead API route + webhook adapter. No middleware, no DB, no duplicate farmer data — future CRM/App integration via env config only.

**Tech Stack:** Next.js 16.5 · React 19.3 · TypeScript (strict) · Tailwind CSS v4 · Zod · Vitest 5 · ESLint 9 · npm (Node 22 pinned in `.nvmrc`/`engines`; local verification on Node v24 disclosed in receipts)

**Spec:** `docs/superpowers/specs/2026-12-05-agrobridge-website-design.md`

## Global Constraints

- Verified snapshot only: 2 centres (Mollapara, Taherpur) · 100 registered farmers · Puthia-focused · 7 listed categories · App exists. Revenue/margins/active farmers/orders: `null` → rendered "Not reported", never estimated.
- Taherpur upazila MUST NOT be asserted (records conflict). Data carries `verificationStatus: "pending"`; UI omits upazila for that centre.
- No prices, live stock, fabricated testimonials/case studies, partner logos, licences, or app features. Unbuilt capabilities labelled Pilot/Roadmap/Coming Soon.
- No secrets in repo. `.env*` gitignored; `.env.example` lists names only. Existing app repo (`projects\Agro bridge app`) is read-only reference — never modified, its `.env` never read.
- Isolation: new folder `projects\agrobridge-website`, dev port 3000 (never 5173/4000), repo-local git identity `tanviruchahs2580 <…@users.noreply.github.com>`.
- Images: only HEAD-verified Unsplash URLs recorded in `docs/audit/env-and-image-audit.md` during build; footer credits + replacement note.
- Palette (blueprint §12): Forest `#166534`, Soft `#F5F7F3`, Charcoal `#202923`, Sage `#A3B18A`. Font: Hind Siliguri (BN+EN).
- Every production-code behaviour gets a test written first (TDD); config/scaffold files exempt.

## Review Focus

1. A BN visitor sees English fallback or a missing key → BN/EN dictionary-parity + non-empty test (Task 2).
2. An investor sees an invented revenue/active-farmer number → honesty test asserts `null` metrics + "Not reported" rendering keys (Task 3).
3. Taherpur shown in the wrong upazila → data test asserts no `upazila` claim while verification pending (Task 3).
4. A lead form accepts a bad BD phone or silently drops a submission → Zod schema tests + adapter error-path test (Task 7).
5. A hero/content image 404s in production → allowlist test: every image URL ∈ verified list committed in Task 1 audit; build + HTTP smoke (Tasks 1, 9).

---

### Task 1: Scaffold, tooling, audit record, CI

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `vitest.config.ts`, `.gitignore`, `.nvmrc`, `.env.example`, `.github/workflows/ci.yml`, `src/app/globals.css` (Tailwind v4 `@import "tailwindcss"` + `@theme`), `docs/audit/env-and-image-audit.md`
- Test: `tests/smoke.test.ts` (placeholder suite runs)

**Interfaces:**
- Produces: scripts `dev` (port 3000), `build`, `start`, `lint`, `typecheck`, `test`; theme tokens `--color-forest/soft/charcoal/sage`, `--font-sans`.

- [ ] Step 1: Write audit doc (Node/npm/gh versions, isolation decisions, verified image list, rejected URLs).
- [ ] Step 2: Write `tests/smoke.test.ts`; run `npm test` — expect FAIL (no runner config) before config, GREEN after minimal config.
- [ ] Step 3: Write configs + `globals.css` theme. Run: `npm install`, `npm run typecheck`, `npm run lint`, `npm test`. Expected: pass.
- [ ] Step 4: Commit `chore: scaffold Next.js 16 + Tailwind v4 toolchain and audit record`.

### Task 2: i18n core + dictionaries

**Files:**
- Create: `src/i18n/locales.ts` (`["bn","en"]`, `defaultLocale="bn"`, `isLocale()`), `src/i18n/dictionaries/bn.ts`, `src/i18n/dictionaries/en.ts`, `src/i18n/get-dictionary.ts`, `app/robots.ts` is Task 8
- Test: `tests/dictionaries.test.ts`

**Interfaces:**
- Produces: `type Dictionary = typeof bn`; `getDictionary(lang): Promise<Dictionary>`; `locales`, `defaultLocale`.

- [ ] Step 1: Test: EN keys exactly equal BN keys (deep), no empty strings, `getDictionary("xx")` rejects.
- [ ] Step 2: Run — FAIL (modules missing).
- [ ] Step 3: Implement dictionaries covering nav, CTAs, all page copy owned by later tasks (keys added per task; parity test guards).
- [ ] Step 4: Run tests — PASS. Commit `feat: bilingual dictionary system with parity test`.

### Task 3: Content data layer (honest snapshot)

**Files:**
- Create: `src/config/site.ts`, `src/data/centres.ts`, `src/data/services.ts`, `src/data/metrics.ts`, `src/data/images.ts`, `src/data/content.ts` (news/resources/impact placeholders-as-empty-states)
- Test: `tests/data-honesty.test.ts`

**Interfaces:**
- Produces: `centres: Centre[]` (`name bn/en, verificationStatus, services[], mapQuery?`), `services: Service[]` (`slug, status: "available"|"pilot"|"coming-soon", …`), `snapshotMetrics`, `images` record, `siteConfig` (all values `string | null`).

- [ ] Step 1: Test: centres length 2; Taherpur `upazila` undefined + status pending; revenue/active fields `null`; every image URL in verified allowlist; no object has `price`/`stock` keys (deep scan).
- [ ] Step 2: Run — FAIL.
- [ ] Step 3: Implement data files from blueprint snapshot only.
- [ ] Step 4: Run — PASS. Commit `feat: verified content data layer with honesty tests`.

### Task 4: Layout, header/footer, language switch

**Files:**
- Create: `app/[lang]/layout.tsx` (root html lang, Hind Siliguri), `app/[lang]/…` shell components in `src/components/layout/{Header,Footer,LanguageSwitch,SkipLink}.tsx`, `app/page.tsx` (redirect `/`→`/bn`), `app/not-found.tsx`
- Test: `tests/routes.test.ts` (route manifest vs `app/` tree)

**Interfaces:**
- Consumes: dictionaries, `siteConfig` (conditional phone/WhatsApp/social rendering).
- Produces: `localizedPath(lang, path)` helper.

- [ ] Step 1: Test route manifest lists every spec page × 2 locales.
- [ ] Step 2: Run — FAIL (pages missing; manifest test drives Task 5/6 file creation).
- [ ] Step 3: Implement layout/components; mobile menu with 48px targets; visible focus styles.
- [ ] Step 4: Run — PASS (manifest updated as pages land). Commit `feat: localized layout, header/footer, language switch`.

### Task 5: Homepage

**Files:**
- Create: `app/[lang]/page.tsx`, `src/components/home/{Hero,Snapshot,ServiceGrid,NetworkPreview,HowItWorks,AppShowcase,InvestorHighlight}.tsx`
- Test: covered by build + smoke (Task 9); dictionary parity (Task 2)

**Interfaces:**
- Consumes: `snapshotMetrics`, `services`, `centres`, `images`.
- Produces: homepage sections 1–9 per blueprint §4.1 (stories section renders honest empty-state until owner supplies case studies).

- [ ] Step 1: Implement sections with verified `next/image` assets (`priority` hero only, others lazy).
- [ ] Step 2: `npm run build` — PASS, both locales prerendered.
- [ ] Step 3: Commit `feat: homepage with snapshot, services, network, app, investor sections`.

### Task 6: All remaining pages

**Files:**
- Create: `about`, `business-model`, `services` + `services/drone|agri-inputs|machinery-tools`, `farmers`, `locations`, `technology/agrobridge-app`, `impact`, `investors`, `partners`, `resources`, `news`, `contact`, `quality-compliance`, `privacy`, `terms` under `app/[lang]/`
- Test: `tests/routes.test.ts` full manifest

**Interfaces:**
- Consumes: data layer, dictionaries, shared `PageHeader`/`LeadForm` (Task 7 for farmers/contact/investors/partners/drone).

- [ ] Step 1: Implement pages; Locations renders coverage narrative + per-centre cards (no asserted Taherpur upazila); Impact dashboard shows real snapshot + explicit Not-reported tiles; Investors: problem→solution→traction→model→expansion→funding-areas→data-room-request (no amounts invented).
- [ ] Step 2: Run route test + build — PASS.
- [ ] Step 3: Commit `feat: all corporate pages (about, services, farmers, locations, investors, impact, …)`.

### Task 7: Lead capture pipeline + forms

**Files:**
- Create: `src/lib/leads/schema.ts`, `src/lib/leads/deliver.ts`, `app/api/leads/route.ts`, `src/components/forms/LeadForm.tsx`
- Test: `tests/leads.test.ts`

**Interfaces:**
- Produces: `leadSchema` (discriminated by `type`: farmer | service | investor | partner | contact), `normalizeBdPhone`, `deliverLead(lead): Promise<{ok:true,referenceId}|{ok:false,reason}>`, honeypot field `website`.

- [ ] Step 1: Test: valid BN farmer payload passes; `+8801…`/local formats normalise; bad phone, missing consent, filled honeypot rejected; delivery with no webhook in production mode returns `{ok:false}` (never silent-ok).
- [ ] Step 2: Run — FAIL.
- [ ] Step 3: Implement schemas, adapter (webhook POST w/ timeout; dev accept flagged `delivered:"dev-log"`), route handler (400 on invalid, 502/503 on delivery failure), form UI (field errors, success reference ID, pending state).
- [ ] Step 4: Run full tests — PASS. Commit `feat: lead capture with BD phone validation and delivery adapter`.

### Task 8: SEO, metadata, sitemap/robots/manifest

**Files:**
- Create: `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`, `src/lib/metadata.ts` (`pageMetadata(lang, path, titleKey)`)
- Test: `tests/metadata.test.ts` (alternates contain both locales; sitemap covers manifest routes)

- [ ] Step 1: Test sitemap URL set ⊇ route manifest × locales using `NEXT_PUBLIC_SITE_URL` origin.
- [ ] Step 2: Run — FAIL. Step 3: Implement. Step 4: PASS. Commit `feat: localized metadata, sitemap, robots, manifest`.

### Task 9: Full verification

**Files:**
- Create: `scripts/smoke.mjs` (fetch every route × locale from running server; assert 200 + `<html lang>` + no "undefined" text)
- Test: gates themselves

- [ ] Step 1: `npm run typecheck && npm run lint && npm test && npm run build` — all clean, output recorded.
- [ ] Step 2: Start prod server on 3000; run smoke; screenshot Home (BN+EN, mobile+desktop) and critique vs §12 (one bold hero, restrained chrome); fix defects found, re-run.
- [ ] Step 3: Accessibility spot-checks (focus visible, labels, alt text, contrast of forest-on-white) recorded in audit doc.
- [ ] Step 4: Commit `chore: verification smoke script and fixes`.

### Task 10: GitHub repository + handover

**Files:**
- Create: `README.md` (run, env table, content-update guide, Phase 2–4 roadmap, owner data checklist from blueprint §17), `CHANGELOG.md` (Unreleased)

- [ ] Step 1: `gh repo create tanviruchahs2580/agrobridge-website --public --source=. --push` (name from folder; description set).
- [ ] Step 2: Verify remote `main` == local HEAD via `gh api`; CI green on GitHub Actions.
- [ ] Step 3: Final report with evidence statuses; list owner-supplied data still needed. No production deploy without owner's hosting/approval step (documented Vercel steps in README).

---

## Self-review

- **Spec coverage:** every blueprint P0 page → Tasks 5–6; honesty rules → Global Constraints + Task 3/7 tests; §13 lead routing → Task 7 `type` discriminator; §14 data room → Investors page request-flow only (portal itself = Phase 3 non-goal, stated on page + README); §8.1 stack → Task 1; §12 design → Task 4/5 + screenshot critique Task 9.
- **Step scan:** each step names exact files/commands/outputs; page-copy bodies live in dictionaries (exact copy is the spec's own BN headlines/CTAs, quoted in Task 2 step 3 implementation).
- **Type consistency:** `Dictionary`, `Centre.verificationStatus`, `Service.status`, `deliverLead` result shape used identically across tasks.
- **Review Focus:** all 5 items map to tests in Tasks 2/3/7/8/9.
- **Proportion:** plan ≈ spec length; no full code bodies — signatures + test assertions only.
