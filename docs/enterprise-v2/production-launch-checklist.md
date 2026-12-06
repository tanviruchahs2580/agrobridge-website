# Production Launch Checklist (Enterprise V2 gates)

Verdict key: `PASS` evidenced · `BLOCKED` external fact/system · `N/A` rationale recorded. Production deploy requires zero BLOCKED on launch-gating rows.

## Business facts (F-01–F-20 — see fact-register.md)

- [ ] F-01 legal identity approved — **BLOCKED**
- [ ] F-02 domain + official contacts verified — **BLOCKED**
- [ ] F-03/F-04 centre addresses/GPS field-verified — **BLOCKED** (pages currently pending-state)
- [ ] F-05 hours/phone signed profiles — **BLOCKED**
- [ ] F-06 farmer metric definition + deduped count — **BLOCKED** (conservative label interim)
- [ ] F-07 Puthia coverage evidence — **BLOCKED** (neutral wording interim)
- [ ] F-08/F-09/F-10 service/catalogue matrices — **BLOCKED**
- [ ] F-11 licences/compliance review — **BLOCKED**
- [ ] F-12 app build/features/screenshots — **BLOCKED**
- [ ] F-13 image/testimonial permissions — **BLOCKED** (no stories published)
- [ ] F-14/F-15 finance/funding figures — **BLOCKED** (none published)
- [ ] F-16 privacy/terms counsel review — **BLOCKED** (launch blocker)
- [ ] F-17 brand pack — **PARTIAL** (interim assets)
- [ ] F-18/F-19 named editor/approver + lead SOP sign-off — **BLOCKED**
- [ ] F-20 hosting/secrets/DNS/backup ownership — **BLOCKED**

## Engineering gates

- [x] CI green on merged commit (typecheck/lint/test/build)
- [x] Route/locale parity + honesty tests green
- [x] Lead BFF contract tests (validation, idempotency, consent stamp, refusal-without-target)
- [x] Security headers + no-store + request-id (smoke-verified)
- [ ] Authoritative lead endpoint live + persistence/outbox proven E2E — **BLOCKED-FEATURE**
- [x] Staging smoke on canonical-like URL — **PASS 2026-12-06** on https://agrobridge-website.netlify.app (Git-connected deploy of `main`; full smoke green after origin-agnostic sitemap assertion fix)
- [ ] Rollback rehearsed (redeploy previous build) — **PENDING staging**
- [x] No secrets/PII in repo or client bundle (reviewed)

## Experience gates

- [x] BN/EN parity, keyboard-operable forms, visible focus, labelled fields
- [x] Mobile action bar (safe-area, conditional call) + responsive screenshots
- [ ] Screen-reader pass on representative routes — **PENDING (manual)**
- [ ] Lighthouse ≥85 mobile recorded with environment — **NOT RUN** (local preview only)
- [ ] Real low-end Android test — **NOT RUN** (no device lab access)

## Approvals

Management / Operations / Finance / Agronomy-Compliance / Product / Engineering-QA sign-offs: **all PENDING** (record names+dates here when given). No production deploy until signed.
