# Threat Model (website scope) — PRD §18 mapping

| Threat | Controls in this repo | Test/evidence | Residual risk |
|---|---|---|---|
| PII scraping via public API | POST-only lead intake; no public GET data endpoints; DTO envelope returns only referenceCode/status | Smoke API checks; no GET routes exist | Low. Authoritative endpoint must keep allowlist (OpenAPI handover) |
| Form spam / flood | Honeypot field; hashed-IP rate limit (10/min) keyed on platform `x-real-ip` or last (trusted) XFF hop with bounded/pruned maps + `Retry-After`; streamed 16 KB body cap enforced before parsing; strict plain-text schemas | `tests/leads.test.ts`, `tests/lead-route.test.ts`, smoke | Medium: in-memory limiter is per-instance — move to edge/durable limiter at deploy (P2); CGNAT sharing noted |
| Duplicate submission | Idempotency-Key required; BFF replay cache (key hash + payload fingerprint); conflict → 409 | Unit tests: replay single-fetch, conflict | Low at BFF; authoritative endpoint must enforce durably |
| IDOR | No object-read endpoints exist; reference codes are random (`AB-`+UUID slice), no status lookup by code | Route inventory | Low |
| Stored XSS | Plain-text inputs (Zod length/type limits), React output encoding, no dangerouslySetInnerHTML | Code search + schema tests | Low |
| CSRF | No cookie-authenticated mutations (public forms are unauthenticated + idempotency key) | Architecture review | Low; staff CMS (future) needs CSRF/SameSite |
| Cache leakage | `Cache-Control: no-store` + `X-Request-Id` on every API response; public pages are static non-personal | Smoke header assertions | Low |
| Secret leakage | Server env only (`LEAD_WEBHOOK_*` non-public); `.env*` gitignored; bundle contains no secrets | `git ls-files` env check; config review | Low |
| File malware | No uploads anywhere in R1 | Route inventory | None (surface absent) |
| Account compromise | No admin/login surface in website repo | Route inventory | CMS deferred precisely to avoid weak auth (ADR-003) |
| Content misinformation | Fact register gates; honesty tests (no price/stock/yield/active/coverage claims); PR-reviewed static content | `tests/data-honesty.test.ts` | Medium until F-approvals signed (process, not code) |
| Notification failure | Persistence-before-success at authoritative endpoint (contract); BFF refuses in prod without target instead of faking success | deliverLead tests + smoke 503 path | Medium: depends on F-19/API implementation |
| Map/address tampering | No exact pins published; centres `verificationStatus: pending` | Data tests | Low |
| Dependency compromise | Lockfile committed; CI `npm ci` frozen install; audit at install (0 vulns at scaffold) | CI runs | Low; quarterly audit cadence in runbook |
| Clickjacking / sniffing | CSP `frame-ancestors 'none'`, `X-Frame-Options: DENY`, `nosniff`, referrer + permissions policies | Smoke header checks | Medium. CSP uses `'unsafe-inline'` for scripts/styles — a nonce CSP was attempted 2026-12-06 and reverted after live QA proved SSG-prerendered HTML cannot match per-request nonces (blocked all Next chunks on Netlify); revisit only with per-request rendering. HSTS host-scoped via proxy |

No P0/P1 security findings open in website scope. Privacy/security sign-off still required before production (F-16/F-20).
