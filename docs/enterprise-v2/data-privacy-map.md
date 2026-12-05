# Data & Privacy Map (website scope) — PRD §12/§15

## Classification applied

| Class | Website examples | Handling |
|---|---|---|
| Public | Published pages, centre names/areas, approved snapshot (100 registered, 2 centres) | Served unauthenticated after approval |
| Internal | Unpublished dict/data drafts in git history | Repo access only |
| Confidential | Investor deck (not stored here), supplier terms (not collected beyond enquiry) | Never in this repo; separate approved channel |
| Restricted/Personal | Lead name/phone/email/village/union/upazila/message, consent evidence | Minimised collection; server-only handling; never logged/analyticked |

## Personal-data flows

| Data | Purpose | Source | Destination | Retention owner | Analytics |
|---|---|---|---|---|---|
| Name, phone | Respond to request | Forms (farmer/service/partner/contact) | Authoritative API via webhook (once wired); dev-only local accept | Operations (F-19) — **retention period pending F-16 approval** | Excluded |
| Village/union/upazila, crop, farm size | Routing/eligibility | Farmer/service forms | Same | Operations | Excluded (no exact locality in events — no analytics installed, ADR-005) |
| Email, organisation | Investor/partner follow-up | Investor/partner forms | Same (Management/Procurement queues) | Management | Excluded |
| Consent evidence | Demonstrate stated preference | Checkbox + server stamp (wording version `website-forms-v2-2026-12-05`, locale, sourcePath, timestamp) | Lead envelope | Privacy/admin role (TBD named) | Excluded |
| Client IP | Rate limiting only | Edge header | Hashed (SHA-256, truncated) in-memory window | Engineering | Never logged raw |
| Message free text | Request detail | Forms | Same | Operations | Excluded; never logged by BFF |

## Rules enforced in code

- Logs: structured `{event,type,referenceId}` only — no payload/PII (deliver.ts).
- URLs: lead references are random codes; no PII in query strings (forms POST bodies only).
- Public metrics: snapshot shape with `lastUpdated`; registered/active/transacting/repeat and GMV/revenue/profit never conflated (`src/data/metrics.ts`, honesty tests).
- Timestamps: consent/delivery stamps ISO-8601 UTC; display converts at render (dates are date-only snapshot metadata).
- Money/area: no money fields on website; farm size is free-text with unit guidance, no numeric processing.

## Pending (launch blockers)

Retention periods per category, deletion/correction workflow owner, processor inventory (hosting/email/SMS), and counsel review of Privacy/Terms — all F-16. Until approved: production cannot be announced as launch-ready (see launch checklist).
