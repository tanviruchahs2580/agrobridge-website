# Lead Handling SOP (proposed — Operations sign-off pending, F-19)

## Queues & review targets (PRD §10.6 proposals — not public promises)

| Lead type | Queue | First review target | Escalation |
|---|---|---|---|
| Farmer registration | Farmer Operations | 1 business day | Unassigned → Operations Lead → Management |
| Product enquiry (service type) | Assigned centre / Sales | 1 business day | Same |
| General service request | Service Operations | 1 business day | Same |
| Drone request | Drone Operations | 1 business day (feasibility before any confirmation) | Same |
| Investor enquiry | Management | 3 business days | Management |
| Supplier/partner | Procurement / Business Development | 3 business days | Management |
| General contact | Admin triage | 1 business day | Operations Lead |

Business hours/holiday calendar and SLA clock to be configured by Operations — **no response-time promise is published on the website**.

## Daily routine (operations owner)

1. Review unassigned + overdue leads and the exception queue (notification failures, delivery-not-configured events).
2. Triage spam/duplicates (link duplicates to canonical record; never silently delete per PRD §10.4).
3. Verify farmer registration requests (phone + profile) through the existing onboarding workflow — website submission alone never creates a farmer.
4. For service/drone requests: verify location/crop/area/capacity, then quote/schedule via the operations system. Public receipt = `RECEIVED` only; `SCHEDULED` requires staff confirmation + farmer agreement.
5. Record outcome + actor/timestamp on every transition (authoritative system).

## Failure paths

- **Notification outage:** lead persists in authoritative system (outbox retry/dead-letter visible to staff). Website BFF never reports success without target acknowledgement.
- **No target configured (503):** visitor sees retry/call fallback; zero fake successes. Alert engineering if 503 rate > 0 in production.
- **Duplicate taps:** Idempotency-Key replays original result; conflicting payload → 409, staff review if repeated.
- **No public status lookup** by reference code (deliberate — prevents enumeration). Status communication happens via staff callback.

## Roles (RACI summary — named humans pending F-18/F-19)

Management Accountable for investor/finance queues · Operations Lead owns daily review · Centre Managers own centre-assigned leads · Engineering owns BFF/webhook health · Content Editor owns form copy changes via PR process.
