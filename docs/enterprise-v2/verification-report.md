# Verification Report — Enterprise V2 (2026-12-06)

## Environment

- Local: Node v24.19.0, npm 11.17.0, Windows/PowerShell. Repo pins Node 22 (`.nvmrc`); GitHub CI verifies on Node 22.
- Stack: Next.js 16.5.0 / React 19.3.1 / TypeScript strict / Tailwind v4 / Vitest 5.
- Baseline (W0, pre-change main @ f44c7ca): tests 25/25, typecheck/lint clean, build exit 0 — no pre-existing failures.

## Automated evidence (final candidate)

| Check | Command | Result |
|---|---|---|
| Unit/integration suite | `npm test` | **48/48 passed** (9 files: dictionaries parity, data honesty, locales, metadata/sitemap, route manifest, lead schemas+delivery incl. concurrent idempotency, lead-route handler incl. streamed 413, proxy routing) |
| Types | `npm run typecheck` | clean |
| Lint | `npm run lint` | clean (0 warnings) |
| Production build | `npm run build` | exit 0; Proxy active; all routes SSG ×2 locales |
| Runtime smoke | `node scripts/smoke.mjs` vs `next start` | **ALL PASS** — 36 paths × BN/EN (status, `lang`, brand), PRD headlines, 308 canonical/legacy redirects, 404, CSP/nosniff/frame headers, sitemap/robots/manifest/icon, lead API (400 no-key, 422 envelope, 201-dev/503-prod-none, honeypot 422, no-store, X-Request-Id) |
| CI (GitHub, Node 22) | push/PR workflow | typecheck → lint → test → build → smoke; see run linked from PR |

## Browser verification (production build, localhost:3000)

- Home BN: PRD §9.2 hero renders in Noto Sans Bengali; mobile action bar present; hero/subtitle overlap measured and fixed (subtitle bottom 415px < bar top 467px at 670×526 viewport).
- Investors EN + Register BN + Home: **0 console errors** (hydration defect from nested `<h2>` found and fixed during QA).
- Form: invalid phone submit shows localized field error (`সঠিক বাংলাদেশি মোবাইল…`); valid submit against production build without webhook shows honest delivery-failure notice (no fake success).

## Independent review (code-reviewer subagent, whole-branch)

Request-changes verdict with 3 Critical / 9 Important. Fix pass (commit 06b80fc) addressed: single-flight idempotency + downstream reference surfacing (C1), streamed 16 KB cap (C2), licence-claim rewording (C3), trusted-hop rate limiting + bounded maps + Retry-After (I1), plain-text validation (I2), 409 key-rotation lifecycle (I3), per-centre claim removal (I4), directions-link removal pending F-03/F-04 (I5), preview-safe news copy (I6), safe-area spacer (I7), og:url + 404 canonicals (I8), handler/proxy tests + CI smoke (I9), plus minor items (single-hop redirects, key length, safe 422 messages, reference entropy, https-only webhooks, PRD alias routes).

## Not run / blocked (honest gaps)

- Lighthouse (browser tool, local preview): `/en/investors` Accessibility 100 / Best Practices 100 / SEO 100; `/` (BN) initially 96 (color-contrast failures on `/50`/`/45` opacity text + coming-soon badge) → fixed to **100/100/100, zero failures**. The tool does not benchmark Performance; field RUM/Core Web Vitals still unavailable — PRD §17 field targets remain unverified.
- Screen-reader manual pass: **not run** (keyboard/DOM labelled checks done; AT pass pending).
- Real low-end Android device: **not run** (responsive CSS + 670px viewport geometry verified instead).
- Backup/restore + rollback rehearsal: **not run** (no production/data tier in this repo; runbook defines procedure).
- Authoritative lead persistence E2E: **blocked** — no public endpoint exists in the current AgroBridge API (W0); contract in `openapi.yaml`.
- Production deployment: **not performed** — F-01/F-02/F-16/F-20 gates open (see production-launch-checklist.md).

## Addendum 2026-12-06 (redesign + audit pass)

- Header redesigned (utility strip, tab-pill nav, segmented language), male-farmer photography swap, guideline fixes (focus-to-first-error, Intl dates, tabular numerals, contrast `/70`).
- Lighthouse re-audit (browser tool, local production build): Home BN + Investors EN Accessibility/Best Practices/SEO **100/100/100, zero failures**. Performance category is not benchmarked by this tool; field data still unavailable.
- Full audit + rating: `audit-2026-12-06.md` (78 → 89/100 website scope).
- Deployed to Netlify via Git connection; live smoke re-run after deploy (see README/launch checklist).

## Addendum 2026-12-06 (rollback rehearsal)

- Rehearsed on the live Netlify project **2026-12-06**: published Git-connected deploy `main@3f60d58`, then used Deploy details → **Publish deploy** (confirm) to roll production back to `main@795d45b`. Verified at the edge: live CSP reverted to the previous build's policy (`script-src 'unsafe-inline'`, no nonce) with HTTP 200.
- Redeploy path verified immediately after: a normal `main` push (this docs commit) triggers a fresh Git build and republishes HEAD — confirmed by the Published deploy changing to the new commit and a full live smoke pass.
- Rollback owner: project owner (Netlify project admin). Rollback time: <1 minute (republish existing deploy, no rebuild). Forward-fix = push fix commit (Git-connected auto-deploy).

## Release candidate

Branch `feat/enterprise-v2`, HEAD at time of report: see git log. Status: **staging/preview-ready; production blocked by external facts/systems** (not by website code defects found in review, after fix pass).

## Addendum 2026-12-06 — Netlify hosting

- Netlify site created: `agrobridge-website` → https://agrobridge-website.netlify.app (project `fb0f6aa6-96c6-4b59-9261-2b99d53e97f6`), linked locally; `netlify.toml` + GitHub Actions deploy workflow (`.github/workflows/deploy-netlify.yml`) committed.
- Local `netlify deploy --build` on Windows fails bundling the Turbopack edge runtime (`Cannot find module './chunks/[turbopack]_runtime.js'`) — Linux builds are the supported path.
- **Deployed 2026-12-06 via GitHub connection** (owner authorised GitHub in Netlify UI; `main@639be54` published, Next.js Runtime). Live smoke (`SMOKE_BASE_URL=https://agrobridge-website.netlify.app`): all routes/redirects/headers/API pass; one smoke-script assertion initially hardcoded the production domain for sitemap canonicals — fixed to be origin-agnostic (site output was correct). The Actions deploy workflow remains as a manual fallback (skips cleanly without its secret); Git-connected builds are now the primary path. No credential was copied from the local CLI config into GitHub.
- Accessibility fixes from Lighthouse findings shipped with this addendum (badge + `/50`/`/45` → `/70` text, footer credit contrast); re-audit: home + investors 100/100/100, zero failures.
