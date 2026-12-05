# Architecture Map & ADRs — AgroBridge Website Enterprise V2

## Context

```text
Farmers / Investors / Partners (BN default, EN toggle)
        │
        ▼
Next.js corporate website (THIS repo) — SSG pages, proxy locale routing, forms UI
        │
        ├─ POST /api/leads (BFF route, this repo)
        │     strict Zod schemas → consent stamping → idempotency → rate limit
        │     → LEAD_WEBHOOK_URL (existing Express API, once endpoint exists)
        │     → production without target: refuses (503), never fakes success
        │
        └─ Static structured content (dictionaries + src/data) — PR-reviewed publication
Existing AgroBridge API/app (separate repo, read-only in this run):
  authenticated Farmer(User)/Booking domain · PostgreSQL · operations UI
  └─ TODO (R1 integration): public lead endpoint per docs/enterprise-v2/openapi.yaml
```

System-of-record rule (PRD §12.1): farmer identity, farms, stock, sales, bookings, finance stay in the existing domain. This repo stores no farmer database; lead payloads are transport envelopes.

## ADRs

### ADR-001 — Separate Next.js corporate website repo (validated W0)
Status: accepted (existing decision, re-validated). Existing API has no public lead endpoint and bookings require auth — a separate presentation/BFF layer minimizes regression. Alternative (embedding pages in Vite farmer app) rejected: SEO/SSR needs + app regression risk.

### ADR-002 — Canonical locale routing: Bangla at root, English under /en
Status: accepted (PRD §5.1 normative). Implemented with `proxy.ts`: `/about` rewrites internally to `[lang]=bn`; `/en/about` serves directly; legacy `/bn/*` 308-redirects to unprefixed canonicals. `hreflang bn-BD` + `en`, `x-default` → BN. Cost if wrong: URL breakage mitigated by /bn redirects + sitemap regeneration in the same release.

### ADR-003 — Static structured-content launch; CMS deferred to R1.1
Status: accepted-with-blocker. PRD R1 prefers CMS, but this repo has no staff identity/RBAC/MFA substrate and building a secure one without the existing API's identity system would create a parallel account system (PRD-forbidden). Interim: bilingual dictionaries + typed data files edited via reviewed pull requests (four-eyes: author ≠ merger for factual claims), parity/honesty tests as gates. CMS becomes R1.1 once existing-API identity/RBAC is available. Cost if wrong: content changes need a deploy — accepted, documented in launch checklist as ops limitation.

### ADR-004 — Lead persistence lives in the authoritative API; website is BFF only
Status: accepted. `POST /api/leads` validates, stamps consent (purpose/version/locale/source/timestamp), enforces idempotency + rate limits, forwards via webhook with `Idempotency-Key` + secret header. Server secrets never use `NEXT_PUBLIC_`. Production without a configured target returns 503 — persistence-before-success is enforced at the authoritative endpoint when wired (OpenAPI contract provided).

### ADR-005 — No analytics/tracker in R1 interim
Status: accepted. No provider/consent UX approved (F-16 pending); emitting events to an unapproved processor would violate PRD §16.2. Event taxonomy is documented for future wiring with strict PII exclusion.

### ADR-006 — Security headers without HSTS (until subdomains ready)
Status: accepted. CSP (self + Unsplash images), `nosniff`, frame denial, referrer + permissions policies ship now; HSTS deferred per PRD §3.3 until canonical host/subdomains are ready. Nonce-based strict CSP is a P2 hardening backlog item (current CSP requires `'unsafe-inline'` for Next RSC payloads — residual risk recorded in threat model).
