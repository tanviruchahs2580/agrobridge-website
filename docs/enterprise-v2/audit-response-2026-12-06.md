# Audit Response Register — Investor-Readiness Audit 2026-12-06

Source: `AgroBridge_Website_Investor_Readiness_Audit_2026-12-06.md` (independent review, overall 6.1/10 investor-readiness). This register maps every code-owned finding to the fix shipped in this repo; owner/external items stay explicitly blocked (never fabricated).

Status key: `FIXED` verified in repo · `BLOCKED` needs named external owner/system · `DEFERRED` later release per PRD gates.

| ID | Severity | Finding | Action in this repo | Acceptance evidence | Status |
|---|---|---|---|---|---|
| P0-01 | P0 | Lead delivery unproven; adapter refuses without target | BFF hardened (single-flight idempotency, consent stamp, downstream referenceCode surfaced, streamed 16 KB cap, safe errors). Authoritative endpoint does not exist in current API (W0) — contract in `openapi.yaml` | `tests/leads.test.ts` concurrent replay/conflict; `tests/lead-route.test.ts`; live smoke 503-path | BLOCKED (external endpoint) |
| P0-02 | P0 | Legal identity unpublished | No value invented; legalName stays env-driven and hidden until F-01 evidence | Fact register F-01 | BLOCKED (owner/legal) |
| P0-03 | P0 | No official contact channels | Header strip + contact page render phone/email/WhatsApp only when configured; failure fallback uses centre route when no phone | Browser QA; site config conditional rendering | BLOCKED (owner data) |
| P0-04 | P0 | Centre profiles incomplete | Profile pages restructured to spec (status row, last-verified pending, services caveat); no GPS/hours invented | Smoke centre routes; fact register F-03–F-05 | BLOCKED (field verification) |
| P0-05 | P0 | Farmer count unreconciled | Public label stays “Registered” only (never active); snapshot footnote + methodology section added | Data-honesty tests | BLOCKED (F-06 definition) |
| P0-06 | P0 | 7 categories vs 6 records | Canonical taxonomy = service records (incl. new Digital Platform record); snapshot count derived via `services.length`; test asserts equality | `tests/data-honesty.test.ts` | FIXED |
| P0-07 | P0 | Drone/pesticide “Available” overstates readiness | Both downgraded to **Limited** (সীমিত প্রাপ্যতা) pending F-08/F-09/F-11 matrices; request-not-booking copy retained | Data-honesty status test | FIXED (gating) |
| P0-08 | P0 | Licence claims without evidence | Crop-protection copy reworded to licence-compliant policy + verification pending; compliance evidence register added (all rows pending except SOP summary) | Page render + smoke | FIXED (wording) / BLOCKED (evidence) |
| P0-09 | P0 | Privacy/Terms legal review pending | Pages carry draft status in launch checklist; no compliance claim made | Fact register F-16 | BLOCKED (counsel) |
| P0-10 | P0 | Hosting/DNS/backup/rollback sign-off | Netlify Git-connected deploy live; rollback rehearsed (see verification report addendum); backups = git + secret inventory (no DB in this repo) | Deploy + rollback evidence | PASS (rollback rehearsed live 2026-12-06; domain F-02 pending) |
| P0-11 | P0 | App evidence absent | Page stays restrained: illustrative mock labelled, roadmap separated, download CTA only if configured. Digital Platform service record added with same restraint | Smoke tech route | BLOCKED (F-12 owner evidence) |
| P0-12 | P0 | Owners unnamed | RACI/SOP docs name roles; named humans await Management (F-18/F-19) | lead-handling-sop.md | BLOCKED (owner) |
| P1-1/2 | P1 | No leadership/governance proof | Leadership sections added (About + Investors) as honest pending states — no invented names | Page renders | BLOCKED (F-18 profiles) |
| P1-3 | P1 | No investor dashboard | Impact methodology section + KPI dictionary framing; values stay Not reported until Finance approves | Impact page | BLOCKED (F-14 data) |
| P1-4/5 | P1 | No centre/unit economics | Unit-economics framework table (CAC, AOV, margins, repeat, centre result, break-even) published as measurement structure, all Not reported | Investors page | FIXED (structure) |
| P1-6 | P1 | No verified case studies | Empty state retained (consent-gated); methodology note added | Impact page | BLOCKED (F-13 cases) |
| P1-7 | P1 | Partner model thin | Supplier/Institution pages + locked partner forms; qualification steps summarised; no logos without permission | Routes + smoke | FIXED (structure) |
| P1-8 | P1 | No investor brief structure | Company-at-a-glance, capital plan (no figures), risks, expansion playbook, locked investor form, data-room request without portal | Investors page | FIXED (structure) |
| P1-9 | P1 | Thin news/resources | News reworded to preview notices (already); resources show review-pending state, no fabricated reviewers | Content data | FIXED (honesty) |
| P1-10 | P1 | Stock imagery dominance | Male-farmer photo swap (owner request) + all imagery truthfully alt-captioned; own photos remain F-13 follow-up | Visual audit | PARTIAL |
| §5.4 | P1 | Compliance evidence register missing | 8-row register on Quality & Compliance page (pending/published/draft states) | Page render | FIXED (structure) |
| §5.5 | P1 | Farmer rights/grievance missing | Rights section (data clarity, correction/deletion, complaint process, registration≠entitlement) + contact grievance block | Farmers/Contact pages | FIXED |
| §7-2 | P1 | In-memory rate limiting | Trusted-hop client IP, hashed storage, bounded/pruned maps, Retry-After; durable limiter remains deploy-platform work | Route tests | PARTIAL |
| §7-3 | P1 | CSP unsafe-inline | Nonce CSP attempted via proxy, then **reverted after live QA** (SSG prerender/nonce mismatch blocked all chunks on Netlify); script `'unsafe-inline'` retained as documented residual + host-scoped HSTS added | `tests/proxy.test.ts`, live browser console check | PARTIAL |
| §7-5 | P1 | Taxonomy inconsistency | See P0-06 | Data tests | FIXED |
| §7-7 | P1 | Limited structured data/social | Organization JSON-LD (verified facts only) + dynamic OG image + Twitter cards | `tests/structured-data.test.ts`, `tests/metadata.test.ts`, live `/opengraph-image` | FIXED |
| §7-8 | P1 | No field performance evidence | Lighthouse (browser tool) Home+Investors 100/100/100 a11y/BP/SEO after contrast fixes; field RUM still unavailable | verification-report.md | PARTIAL |
| §7-10 | P1 | Investor form type changeable | Type locked on dedicated pages (investor/register/service/partner); general contact retains chooser | Browser QA (locked chip, no selector) | FIXED |
| §7-9 | P1 | No observability | Request IDs + structured minimal logs in BFF; uptime/alerts = deploy-platform config at domain (runbook) | Smoke headers | PARTIAL |

## Logo (owner-requested redesign)

New mark: bridge arch + deck + pillars crowned by a two-leaf sprout (sage/white) on a forest gradient — updated in header, `app/icon.svg` (favicon/PWA), and OG image. Same geometry across touchpoints for consistency.

## Score context

Independent audit: **6.1/10 investor readiness** (evidence/governance weighted). This repo's website-scope rating after this pass: **89/100** (`audit-2026-12-06.md`, updated with this pass' deltas in verification report). The gap between the two numbers is exactly the external evidence listed above — code fixes cannot close it, and this register does not pretend otherwise.
