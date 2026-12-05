# Route & Content Inventory (BN canonical / EN mirror)

All routes prerendered in both locales; BN at root, EN under `/en`. Owner = accountable role (named humans pending F-18); Status = publication state.

| Route | Content | Owner (role) | Status |
|---|---|---|---|
| `/` | Hero (§9.2), proof strip (conditional), services, how-it-works, centres, app, stories(empty-state), investor/partner/news | Content Editor | PUBLISHED (preview) |
| `/about`, `/about/our-story`, `/about/compliance` | Overview, positioning, compliance summary | Content Editor | PUBLISHED (preview) |
| `/business-model` | Model diagram, revenue streams by status | Management/Finance (figures gated F-14/15) | PUBLISHED (preview) |
| `/services` + `/services/agricultural-inputs` | Category directory + enquiry | Operations | PUBLISHED (preview) |
| `/services/seeds` `/services/fertilizers` | Category detail, enquiry-only availability | Procurement/Centre Mgrs (F-08/F-10 pending) | PUBLISHED (preview, cautious copy) |
| `/services/crop-protection` | Label-first safe use; **no dosage claims** | Compliance/Agronomy review pending (F-11) | PUBLISHED (preview, commitments only) |
| `/services/drone` | Scope + request-not-booking | Drone Ops pending (F-09) | PUBLISHED (preview) |
| `/services/machinery-tools` | Tools live; machinery pilot | Operations | PUBLISHED (preview) |
| `/farmers` `/farmers/register` `/farmers/how-it-works` | Pathways, registration *request*, steps | Farmer Operations (F-19) | PUBLISHED (preview) |
| `/locations` `/locations/[mollapara|taherpur]` | Centre profiles, verification-pending states, no exact pins | Operations (F-03/04/05) | PUBLISHED (preview, pending badges) |
| `/technology/agrobridge-app` | Overview, roadmap separated, illustrative mock labelled | Product Owner pending (F-12) | PUBLISHED (preview, restrained) |
| `/impact` | Snapshot + definitions + GMV explainer; case studies empty-state | Finance/Data pending (F-06/14) | PUBLISHED (preview) |
| `/investors` `/investors/request-information` | Overview + enquiry; no figures | Management (F-15) | PUBLISHED (preview) |
| `/partners` `/partners/suppliers` `/partners/institutions` | Enquiry routes; no logos/endorsement claims | Procurement/BD | PUBLISHED (preview) |
| `/resources` + articles (3) | Educational guidance w/ review dates | Agronomy reviewer pending | PUBLISHED (preview) |
| `/news` + articles (3 launch notices) | Dated announcements | Content Editor | PUBLISHED (preview) |
| `/contact` | Channels (only if configured) + form | Admin triage (F-19) | PUBLISHED (preview) |
| `/quality-compliance` | Commitments; no licence numbers (F-11) | Compliance | PUBLISHED (preview) |
| `/privacy` `/terms` `/accessibility` | Draft policies/statements | Legal review pending (F-16) | DRAFT — launch blocker |

Legacy: `/services/agri-inputs` → 308 `/services/agricultural-inputs`; `/bn/*` → 308 unprefixed. Unknown slugs → 404 (no leaked draft content).

Parity evidence: `tests/dictionaries.test.ts` (identical key trees BN/EN, no empty strings) + smoke 200/lang checks for every route.
