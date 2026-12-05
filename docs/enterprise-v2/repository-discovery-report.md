# W0 Repository Discovery Report — AgroBridge Website (Enterprise V2)

**Date:** 2026-12-06 · **Branch:** `feat/enterprise-v2` from `main` @ `f44c7ca` · **Baseline tests:** 25/25 PASS, typecheck/lint clean (Node v24.19.0 local; CI Node 22)

## This repository (corporate website — the delivery target)

| Item | Evidence |
|---|---|
| Stack | Next.js 16.5.0 / React 19.3.1 / TypeScript strict / Tailwind v4 / Zod 4 / Vitest 5, npm, lockfile committed |
| Routes | `app/[lang]/…` × bn/en (v1.0 used `/bn` prefix — V2 ADR-002 changes canonical to BN-at-root) |
| Content | Typed dictionaries (`src/i18n/dictionaries`) + structured data (`src/data`); no CMS |
| Lead path | `POST /api/leads` → Zod discriminated schemas → webhook adapter (refuses in production without target) |
| CI | GitHub Actions Node 22: typecheck → lint → test → build (run 47546683463 success) |
| Deployment | None yet — F-20 blocker (no domain/hosting/secrets configured) |

## Existing AgroBridge app/API (separate repo, read-only discovery)

Path: `projects\Agro bridge app` — npm workspaces: Express 4 + Prisma 6 API (`apps/api`), React/Vite web app.

- **No public lead/enquiry endpoint exists** (source search `enquir*`: zero matches).
- **Bookings are authenticated-only** (`apps/api/src/modules/services/routes.ts`: `bookingsRouter.use(requireAuth)`, creation ·201 with notification). Public website must therefore submit *requests/leads*, never bookings — consistent with PRD §4.2/§10.5.
- Prisma models found under queried names: `User`, `Booking` (schema.prisma + postgres variants). No `Farmer`/`Centre`/`Lead` model under those exact names in the searched schemas (farmer identity appears to be `User` with FARMER role; centre/territory concepts unverified in this pass — recorded as assumption A-02, not built upon).
- Existing AGENTS.md (that repo) imposes strict boundaries: Node 22 pin, structured gates, approval before pushing to its `main`, no dependency changes without request. **Decision:** do not modify that repo in this run; website integration proceeds via versioned contract (OpenAPI handover in this repo) until an approved API change lands there.

## Reuse / Extend / New / Defer map (PRD logical entities)

| PRD entity/endpoint | Mapping | Rationale / evidence |
|---|---|---|
| Public pages, locale routing, SEO | EXTEND (this repo) | v1.0 exists; V2 canonical/copy/route changes applied here |
| Farmer (identity) | DEFER to existing domain (`User`, FARMER role) | Public form creates registration *request* only |
| Lead/CRM persistence | NEW (needed in existing API) — **BLOCKER-FEATURE** | No endpoint/model found; contract supplied in `openapi.yaml` |
| Service request/booking | DEFER (authenticated Booking exists) | Public path = lead with `desiredService`; never auto-booking |
| Consent record | NEW (inside lead contract) | Stamped server-side: purpose/version/locale/source/timestamp |
| Centre public profile | EXTEND (this repo data layer) | Authoritative centre model unverified; public projection stays in website data with `verificationStatus: pending` |
| Product catalogue/stock | DEFER | No public sync; availability = enquiry-only (already the site rule) |
| Impact snapshots | EXTEND (this repo `metrics.ts`) | Immutable-snapshot shape; values management-reported only (F-06/F-14 pending) |
| CMS | DEFER → ADR-003 static interim | No identity/RBAC/MFA platform in this repo; secure CMS needs existing-API identity (R1.1) |
| Investor data room | DEFER (PRD R3) | Public enquiry only in R1 |
| Analytics | DEFER (none installed) | Compliant default: no trackers before provider/consent approval (§16.2) |
| Notifications/outbox | DEFER to authoritative API | Website adapter forwards; failure must surface, never fake success |

## Baseline command evidence (pre-change)

`git status` clean on main @ f44c7ca · `npm test` 25/25 · typecheck clean · lint clean · build exit 0 · smoke ALL PASS (v1 routes) · GitHub CI success. No pre-existing failures to separate from regressions.

## Devil's Advocate (W0)

- **Challenge 1 (actual R1 product): PASS with rulings** — remaining work is public site + acquisition layer; CMS/CRM/data-room explicitly deferred with blockers recorded, not silently built.
- **Challenge 2 (architecture fit): PASS** — separate Next.js repo validated (ADR-001); no rewrite of existing app; no duplicate domain models created in this repo (lead webhook payload is a transport contract, not a shadow DB).
- **Challenge 3 (operations fulfilment): BLOCKED-FEATURE** — lead endpoint + queue owners (F-19) sit in the existing API/operations; website refuses leads in production until wired rather than pretending fulfilment.
- **Challenge 4 (defensible facts): BLOCKED per-claim** — F-01–F-20 register governs every public claim; defaults are conservative labels/omission.
- **Challenge 5 (privacy/security): PASS-by-design for website scope** — server-only secrets, hashed-IP rate limiting, no PII logging, security headers (Task 6); residual CSP-inline risk ledgered.
- **Challenge 6 (field UX): PASS pending mobile QA** — BN-first, mobile bar, 360px checks in Task 8.
- **Challenge 7 (operability): PARTIAL** — runbooks/SOPs produced (Task 7); named human owners still pending (F-18/F-19).
