# AgroBridge Enterprise V2 Upgrade — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Upgrade the existing AgroBridge website (v1.0.0, main @ f44c7ca) to Enterprise V2 PRD standard for a Bangladesh national-scale launch — canonical BN-at-root routing, PRD copy deck, expanded routes, hardened lead API (idempotency/consent/no-store/request-id), security headers, design tokens/fonts, mobile action bar, and the full W0–W8 evidence artefact set — without fabricating any F-01–F-20 fact.

**Architecture:** Keep the separate Next.js 16 website repo (ADR-001 validated by W0: existing AgroBridge API has no public lead endpoint; bookings are authenticated-only). Website remains BFF-style: validated leads forward via `LEAD_WEBHOOK_URL` to the authoritative system when an endpoint exists; production without a target refuses honestly. Locale routing: Bangla at `/…`, English at `/en/…` via `proxy.ts` rewrite to the internal `[lang]` segment (ADR-002). Static structured content with PR-reviewed publication (ADR-003).

**Tech Stack:** Next.js 16.5 · React 19.3 · TS strict · Tailwind v4 · Zod 4 · Vitest · Inter + Noto Sans Bengali

**Spec:** `Downloads/AgroBridge_Website_PRD_Enterprise_V2.md` + `AgroBridge_Website_Execution_Master_Prompt_Enterprise_V2.md` (copies summarised in `docs/enterprise-v2/`)

## Global Constraints (PRD, binding)

- Facts F-01–F-20 gate claims (see `docs/enterprise-v2/fact-register.md`); missing evidence ⇒ neutral/hidden state, never invented values.
- Registered ≠ active ≠ transacting ≠ repeat. Lead ≠ farmer. Request ≠ booking. GMV ≠ revenue ≠ gross profit.
- No public prices/stock/dosage, no fake stories/logos/licences/app features, no secrets in repo or bundle.
- Server validation authoritative; unknown fields rejected; body ≤16 KB; `Cache-Control: no-store` on mutations; `X-Request-Id` on API responses.
- TDD per task; gates: typecheck + lint + test + build + smoke before push.

## Tasks

### Task 1 — Canonical locale routing (proxy) + metadata/sitemap
Files: create `proxy.ts`; modify `src/i18n/locales.ts`, `src/lib/metadata.ts`, `app/sitemap.ts`, `app/manifest.ts`, `app/[lang]/layout.tsx` (lang="bn-BD"), `src/components/layout/LanguageSwitch.tsx`, `tests/{routes,metadata,dictionaries}.test.ts`, `scripts/smoke.mjs`; delete `app/route.ts`.
- [ ] RED: update tests to root-BN expectations (sitemap bn unprefixed, manifest incl. proxy.ts, smoke bn paths), run — FAIL.
- [ ] GREEN: proxy rewrite/redirects, localizedPath, canonicals, hreflang bn-BD; run tests — PASS.

### Task 2 — Lead API v2 (strict schemas, consent metadata, idempotency, envelope, headers)
Files: `src/lib/leads/{schema,deliver}.ts`, `app/api/leads/route.ts`, `src/components/forms/LeadForm.tsx`, `tests/leads.test.ts`, `scripts/smoke.mjs`.
- [ ] RED: farmer village/upazila required, unknown-field rejection, idempotency single-fetch, consent envelope; run — FAIL.
- [ ] GREEN: strictObject branches, 16 KB + content-type 415, hashed-IP rate limit, Idempotency-Key replay cache, 201 envelope `{success,data:{referenceCode,status},meta:{requestId}}`, client sends key+locale+sourcePath; full suite PASS.

### Task 3 — Design system: tokens, fonts, mobile action bar
Files: `app/[lang]/layout.tsx` (Inter+Noto Sans Bengali), `src/app/globals.css` (brand-100/muted/border/danger/warning tokens), `src/components/layout/MobileActionBar.tsx`, layout spacer, dict `common.mobileBar`.
- [ ] RED: smoke/test assert bn-BD lang + mobile bar presence via DOM check in smoke; run — FAIL (bar absent).
- [ ] GREEN: fonts/tokens/bar (call only if phone configured); build PASS.

### Task 4 — PRD copy deck adoption (§9)
Files: both dictionaries, `tests/dictionaries.test.ts`, homepage proof footnote render.
- [ ] RED: headline expectation = §9.2 BN headline; run — FAIL.
- [ ] GREEN: hero/proof/services/how-it-works/consent/success copy per §9.2–9.11, availability labels (LIMITED/UNAVAILABLE, PLANNED wording); parity PASS.

### Task 5 — Route expansion to PRD sitemap (§5.2, §8)
Files: new pages `services/{agricultural-inputs,seeds,fertilizers,crop-protection}`, `farmers/{register,how-it-works}`, `locations/[slug]`, `investors/request-information`, `partners/{suppliers,institutions}`, `news/[slug]`, `accessibility`, `about/{our-story,compliance}`; `services.ts` pageSlugs; dict copy both locales; route manifest + sitemap tests.
- [ ] RED: manifest lists new files — FAIL.
- [ ] GREEN: pages via shared components (ServiceSubPage/LeadForm), agri-inputs→agricultural-inputs redirect in proxy; build+smoke PASS.

### Task 6 — Security headers + hardening
Files: `next.config.ts` headers(), threat-model doc.
- [ ] RED: smoke asserts CSP/nosniff/frame headers + POST no-store — FAIL before.
- [ ] GREEN: headers configured (no HSTS until subdomain-ready per PRD); smoke PASS.

### Task 7 — Enterprise artefacts (docs/enterprise-v2/)
Discovery, architecture-map+ADRs, fact-register, traceability, threat-model, data-privacy-map, route/content inventory, asset-register, OpenAPI contract, lead SOP, CMS guide, deployment runbook, launch checklist, verification report. Each doc contains real status/evidence or explicit blocker — no empty shells.

### Task 8 — Visual QA + final review + release
Home/Investors/Farmers screenshots (BN+EN), fix defects, code-reviewer subagent whole-branch review, fix Critical/Important via TDD, full gates, commit per task, push `feat/enterprise-v2`, PR to main, CI green, preview reopened (single tab).

## Review Focus
1. BN visitor lands on English or /bn-prefixed canonical → sitemap/metadata tests + smoke root checks.
2. Lead silently lost or duplicated → idempotency + refusal-before-persistence tests, envelope contract.
3. PII in logs/URLs/analytics → hashed-IP limiter, no-PII log assertions in code review, docs privacy map.
4. Fabricated national-scale claims (coverage/active/logo) → data-honesty test extensions + fact register gates.
5. Broken form on low-end mobile → mobile bar safe-area, 360px screenshot/DOM checks, smoke.

## Self-review
Spec coverage: PRD §5 routes→T5, §6 tokens→T3, §9 copy→T4, §10/§13 forms-API→T2, §17/§18 security→T6+docs, §20 QA→T8, §24 facts→artefacts. Deferred with rulings: CMS product (ADR-003 static interim), authoritative lead persistence endpoint in existing API (BLOCKER-FEATURE + OpenAPI handover), analytics provider (none until approved — compliant default), HSTS (after subdomains). Type names consistent: `leadSchema`, `deliverLead`, `localizedPath`, `pageMetadata`, `ServiceSubPage`.
