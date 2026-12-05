# PRD Traceability Matrix — Enterprise V2 (website repo scope)

Status: `PASS` implemented + verified in this repo · `BLOCKED` needs external owner/system · `DEFER` later release per PRD · `N/A` with rationale.

| PRD area | Requirement (short) | Implementation | Evidence | Status |
|---|---|---|---|---|
| §5.1 Locale routing | BN at root, EN under /en, hreflang bn-BD | `proxy.ts`, `localizedPath`, metadata/sitemap | `tests/locales.test.ts`, `tests/metadata.test.ts`, smoke redirects | PASS |
| §5.2 Sitemap routes | Full public sitemap incl. subpages | 36 paths × 2 locales | `tests/routes.test.ts`, smoke all-pass | PASS |
| §5.3/§6 Mobile | Sticky action bar, safe-area | `MobileActionBar` + spacer | Browser DOM/visual QA (Task 8) | PASS |
| §6.2 Tokens | PRD colour tokens | `globals.css` @theme (brand-100/muted/line/danger/warning added) | Build + visual QA | PASS |
| §6.3 Typography | Inter + Noto Sans Bengali tested | `next/font` in layout | Screenshot BN/EN rendering | PASS |
| §6.6 Media governance | No fake ops imagery; provenance | `src/data/images.ts` + asset-register | Visual ID audit (v1) | PASS (temp stock; F-13 pending replacement) |
| §7 HOME-01..10 | Homepage sections + acceptance | Home page sections per wireframe | Smoke + screenshots | PASS* (*HOME-05/06 evidence-gated: centres pending F-03/04, app mock labelled illustrative F-12) |
| §8 Page specs | Page-by-page UI + states | All routes implemented w/ pending/empty states | Smoke 200s, visual QA | PASS* (facts per fact-register) |
| §9 Copy deck | Exact BN/EN copy §9.2–9.11 | Dictionaries (hero/proof/services/how/consent/success) | `tests/dictionaries.test.ts`, smoke headlines | PASS |
| §9.3 Proof strip | Conditional 100-farmer metric | “100 Registered Farmers” (never “active”) + footnote + date | Data-honesty tests | BLOCKED-FEATURE (F-06 definition pending; conservative label per §0.2) |
| §10 Forms | Server validation authoritative | Zod strict discriminated unions, 16 KB, unknown-field reject | `tests/leads.test.ts` (33 suite) | PASS (website layer) |
| §10.4 Lead lifecycle | RECEIVED…CLOSED states | Website returns RECEIVED; lifecycle owned by authoritative system | OpenAPI contract handover | BLOCKED-FEATURE (no endpoint in existing API — W0) |
| §10.5 Service lifecycle | Request ≠ booking | Copy + form microcopy explicit; status RECEIVED only | Smoke + UI text checks | PASS (representation) / BLOCKED (fulfilment system) |
| §11/§13 API | BFF rules, envelope, status map, headers | `/api/leads` v2: 201/400/409/413/415/422/429/503, X-Request-Id, no-store | Smoke API segment + unit tests | PASS (BFF) |
| §13.9 Persistence+outbox | Persist before success, outbox retry | Webhook forwarding seam; refuses in prod without target | deliverLead tests | BLOCKED-FEATURE (endpoint + outbox in existing API) |
| §12 Data governance | Classification, metric contract, snapshots | `metrics.ts` immutable snapshot shape; honesty tests | `tests/data-honesty.test.ts` | PASS (website) |
| §14 RBAC/CMS | Permission matrix, 4-eyes publish | ADR-003 static PR-reviewed interim; no public admin exists | `cms-content-guide.md` | DEFER (R1.1, identity-dependent) |
| §14.4 Investor access | R1 enquiry only | Public page + form; no portal/files | Routes + smoke | PASS |
| §15 Privacy | Inventory, retention, rights | `data-privacy-map.md`; privacy page draft | Docs + page routes | PARTIAL (F-16 counsel review pending) |
| §16 SEO/analytics | Canonical/hreflang/sitemap; PII-free events | SEO implemented; analytics intentionally absent (ADR-005) | `tests/metadata.test.ts`, smoke | PASS / DEFER (provider) |
| §17 NFR | Perf/a11y/security baselines | Security headers Task 6; budget guidance in runbook | Smoke header checks; Lighthouse not run (see verification-report) | PARTIAL |
| §18 Threat model | Threat→control→test mapping | `threat-model.md` | Smoke + leads tests | PASS (website scope) |
| §19 Ops/RACI | Queues, cadence, owners | `lead-handling-sop.md` (proposed, sign-off pending F-19) | Doc | BLOCKED-FEATURE |
| §20 QA | E2E-01..15 equivalents | Unit+contract-ish+smoke+browser form tests | `verification-report.md` | PARTIAL (CMS/RBAC/notification cases N/A until systems exist) |
| §21 CI/CD/recovery | Gates, rollback | GitHub Actions CI; rollback = revert deploy (static) | CI run evidence | PASS (CI) / BLOCKED (prod deploy F-20) |
| §24 Facts F-01–F-20 | Register + gates | `fact-register.md` | Doc + honesty tests | BLOCKED per-item (see register) |

Totals (this repo): PASS 13 · PARTIAL/PASS* 4 · BLOCKED-FEATURE 5 · DEFER 2 · FAIL 0. No P0/P1 website-scope defects open at time of writing; launch blockers are external facts/systems listed above.
