# Fact Register F-01–F-20 (PRD §24) — AgroBridge Website

Status key: `VERIFIED` evidence seen · `MANAGEMENT-REPORTED` owner-supplied, definition/evidence pending · `PENDING` not supplied · `BLOCKED` dependent claim hidden/omitted.

| ID | Fact | Owner | Status | Public handling in this release |
|---|---|---|---|---|
| F-01 | Legal company name/entity | Management | PENDING | No registration number/name claim in footer/legal pages (env-driven `legalName`, unset) |
| F-02 | Primary domain + official contacts | Management | PENDING | `NEXT_PUBLIC_SITE_URL` default `agrobridge.com.bd` documented as proposed; phone/WhatsApp/email render only when configured |
| F-03 | Mollapara exact address/GPS/photo | Operations | PENDING | Name/area only; `verificationStatus: pending`; no exact pin claim |
| F-04 | Taherpur exact address/GPS/admin area | Operations | PENDING | Name only, no upazila asserted (records conflict) |
| F-05 | Centre hours/status/phone | Centre Managers | PENDING | Hours/phone omitted (config-driven) |
| F-06 | “100 active registered farmers” definition/date | Data + Mgmt | MANAGEMENT-REPORTED | Public label is **“100 Registered Farmers” only** (never “active”); definition/dedup/as-of approval pending — see Ruling R-03 in plan ledger docs |
| F-07 | Full Puthia coverage evidence | Operations | MANAGEMENT-REPORTED | Public wording stays neutral “Puthia-focused” operations; no every-village claim, no coverage map |
| F-08 | Service status by centre | Centre Managers | PENDING | Both centres listed with core categories + “verify at centre” caveat; no per-centre matrix claimed |
| F-09 | Drone scope/capacity/operator/approvals | Drone Ops | PENDING | Request-not-booking language; no capacity/coverage promises; completed-count metric `null` |
| F-10 | Catalogue + supplier permissions | Procurement | PENDING | No branded product cards/prices/stock; category-level enquiry only |
| F-11 | Licences/compliance documents | Compliance | PENDING | Compliance page states commitments only; no licence numbers; blocks pesticide-specific claims |
| F-12 | App build/features/screenshots/download | Product Owner | PENDING | Restrained overview + illustrative mock labelled as such; roadmap separated; download CTA only if URL configured |
| F-13 | Photo/testimonial permissions | Field Team | PENDING | No testimonials/stories published (honest empty state); stock imagery credited + flagged temporary |
| F-14 | Sales/revenue/gross-profit definitions & figures | Finance | PENDING | All financial metrics `null` → “Not reported”; GMV≠revenue≠profit explained |
| F-15 | Funding ask/valuation/use-of-funds figures | Mgmt/Finance | PENDING | Use-of-funds *categories* only; no amount/equity/valuation anywhere |
| F-16 | Privacy/retention/terms legal review | Mgmt/Legal | PENDING | Draft privacy/terms published as site policy text — **general launch blocker until counsel review**; flagged in launch checklist |
| F-17 | Brand logo/fonts/socials asset pack | Management | PARTIAL | Interim logo/typography in code; official socials omitted until supplied |
| F-18 | Named content editor/approver | Management | PENDING | PR-based four-eyes interim (ADR-003); named RACI pending |
| F-19 | Lead queues/hours/SLA/escalation | Operations | PENDING | No response-time promises in copy; SOP doc defines proposed queues pending Operations sign-off |
| F-20 | Hosting/secrets/DNS/backup ownership | Engineering | PENDING | Preview/local only; production deploy blocked until configured (checklist) |

**Gate rule applied:** F-01/F-02/F-16/F-20 block *general public launch*; F-03–F-05 block exact maps; F-06/F-07 block active/coverage claims; F-11 blocks pesticide claims; F-14/F-15 block financial numbers. The site ships in preview/staging-ready condition with those claims hidden or neutral — it is not represented as production-live.
