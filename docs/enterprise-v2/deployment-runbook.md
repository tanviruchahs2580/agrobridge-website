# Deployment Runbook (website repo)

## Environments

| Env | Purpose | Data | Config |
|---|---|---|---|
| local | Development | No production data needed (forms accept in dev mode only) | `.env.local` from `.env.example` |
| staging/preview | Acceptance + smoke | Synthetic test leads only | Preview deployment of the PR/commit |
| production | Public launch (**blocked until checklist passes**) | Real leads via authoritative API | Managed secrets (names below) |

## Configuration (names only — values in secret manager, never repo)

Public: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_LEGAL_NAME`, `NEXT_PUBLIC_PHONE_DISPLAY`, `NEXT_PUBLIC_PHONE_TEL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_APP_ANDROID_URL`.
Server-only: `LEAD_WEBHOOK_URL`, `LEAD_WEBHOOK_SECRET`.
Node pinned 22 (`.nvmrc`); package manager npm with committed lockfile (`npm ci` in CI).

## Release procedure

1. Merge PR to `main` only after CI green (typecheck/lint/test/build) + fact gates for touched claims.
2. Deploy immutable build (Vercel or approved host) with env configured; **set `LEAD_WEBHOOK_URL` before announcing forms** (otherwise production correctly refuses submissions with 503).
3. Smoke: `SMOKE_BASE_URL=https://<canonical> node scripts/smoke.mjs` — must print ALL PASS (note: valid-lead check accepts 201, or 503 only before webhook wiring).
4. Verify: TLS, `/` BN + `/en` routing, `/bn/*` 308s, sitemap/robots/manifest, security headers, form end-to-end persistence in authoritative system, no PII in logs.
5. Record release (commit SHA, timestamp, approver) in `verification-report.md` practice going forward.

## Rollback

Frontend-only rollback: redeploy previous immutable build or `git revert` the release merge + redeploy. No database migrations exist in this repo. `/bn/*` and legacy-inputs redirects are in `proxy.ts` — reverting restores prior routing; keep redirects for at least one release after any slug change.

## Backup / recovery

This repo persists no business data: recovery = git remote (GitHub) + env inventory in secret manager + redeploy. Authoritative lead/farmer data backup and restore testing belong to the existing API owner (F-20) — **must be evidenced before production** (RPO/RTO per PRD §17.2 once approved).

## Monitoring (activate at deploy)

Uptime + 5xx rate, API latency, lead POST success/error/429 rates, unassigned-lead age (authoritative system), JS errors, Core Web Vitals. Alert owners/roster: pending F-19/F-20 sign-off — do not launch unmonitored.
