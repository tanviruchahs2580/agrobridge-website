# CMS / Content Publication Guide (interim static model — ADR-003)

## Interim workflow (current, enforced by tooling)

Content lives in version-controlled structured files — there is **no public admin/CMS endpoint** (by design until staff identity/RBAC/MFA exists on the authoritative API):

1. Edit `src/i18n/dictionaries/{bn,en}.ts` (both locales, key-parity test) or `src/data/*` (services/centres/metrics/images/content) on a feature branch.
2. Run gates: `npm test` (parity + honesty), `npm run typecheck`, `npm run lint`, `npm run build`, smoke.
3. Open PR. **Four-eyes rule:** factual/financial/location claims require a reviewer different from the author (domain reviewer per claim type: Finance for metrics, Operations for centres, Compliance/Agronomy for crop-protection, Product Owner for app features).
4. Merge → CI → deploy → smoke (`node scripts/smoke.mjs` against the deployment URL).
5. Rollback: revert the merge commit and redeploy (immutable builds).

Publication states map: draft = branch/PR · in-review = open PR · approved = PR approval · published = merged+deployed · archived = removed in a later PR (git history retains it).

## Rules

- Never publish unverified F-01–F-20 facts (see `fact-register.md`); missing evidence ⇒ omit/neutral state.
- Images: follow `asset-register.md` (provenance, permission, truthful alt, allowlist test).
- Metrics: only measured snapshot values with `lastUpdated`; corrections ship as new snapshot values via PR (history = audit trail).
- No licence numbers, partner logos, testimonials, prices/stock/dosage without the recorded approval for that fact ID.

## Target CMS (R1.1, when identity exists)

Lifecycle `DRAFT → IN_REVIEW → DOMAIN_REVIEW → APPROVED → PUBLISHED → ARCHIVED`, bilingual fields with completeness gates, authenticated short-lived noindex preview, revision history + rollback, scheduled review dates, server-side RBAC with editor≠publisher for sensitive claims, MFA for publish/finance roles, audit log (PRD §14.3). Do not build a shortcut admin protected by a hidden URL or frontend-only check.
