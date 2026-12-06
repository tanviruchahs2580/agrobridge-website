# AgroBridge Website — Full Audit, Devil's-Advocate Review & Overhaul Plan

Date: 2026-12-06 · Scope: repository `tanviruchahs2580/agrobridge-website` + live site `https://agrobridge-website.netlify.app` · Baseline commit `3cbd7d6`

Method: full code read (app routes, components, data, dictionaries, BFF, proxy, tests, CI, Netlify config); live probing (status codes, headers, redirects, sitemap, OG image, API envelope); desktop (1440px) and mobile (390px) visual review of the live Home, Investors and About pages; official-statistics research for market context; review of the prior internal audit (self-scored 89/100) and the independent investor-readiness audit (6.1/10).

---

## 1. Executive verdict

The engineering foundation is genuinely good (strict TypeScript, SSG, bilingual parity tests, hardened lead BFF, security headers, honesty tests). **The investor-facing product is not.** The gap between the self-scored 89/100 and the independent 6.1/10 is not code quality — it is three things:

1. **No working contact path.** Every form on the live site ends in "Online submission is unavailable" (no delivery target in production), and no phone, email or WhatsApp is published. An investor who decides to reach out *cannot*. This is the single most damaging defect and it is invisible to Lighthouse.
2. **Disclaimer-first copy.** The site was built to never over-claim, and over-corrected into broadcasting gaps: "Legal identity: to be published after verification", six "Not reported" rows in the unit-economics table, a public compliance register showing *company registration, trade licence and pesticide retail licence* as "verification in progress", a dashed placeholder where leadership should be, "Early operating stage" as the first line of every page, news items that announce the site is a "preview", and a footer that calls the photography "temporary". Each statement is true; together they tell an investor "there is nothing here yet" and tell a regulator "we may be selling pesticides without a licence".
3. **No investment thesis.** There is no market context, no articulated reason why this model wins, no due-diligence path, and no governance story. The Investors page describes a company; it does not make a case.

Honesty is a strength to keep. The fix is **precision instead of apology**: state verified facts confidently, describe frameworks and policies as what they are, keep unverified items *off the public page* (not on it as blanks), and move "how we measure" into a methodology section that reads as rigour rather than absence.

## 2. Devil's-advocate challenges

### 2.1 Challenging the brief
- **"National scale."** AgroBridge operates two centres around Puthia (Rajshahi) with 100 registered farmers. Presenting it *as* a national-scale operator would be a material misrepresentation to investors (and the existing honesty tests rightly forbid it). **Interpretation adopted:** match the *standard* of a national-scale Bangladeshi corporate — design quality, information architecture, governance signals, IR structure, bilingual polish — while the *claims* stay exactly as large as the evidence. National ambition is presented as a phased, clearly-labelled expansion thesis.
- **"Every parameter upgraded."** Some parameters cannot be upgraded by code: legal identity, official contacts, licences, financials, leadership profiles, real photography. Pretending otherwise would be the fastest way to destroy investor trust. These are listed as owner actions (§6) with the code already prepared so each lights up by setting one value.

### 2.2 Challenging the prior work
- **The prior audit's 89/100 measured the wrong thing.** Lighthouse 100 for accessibility/SEO says nothing about whether the page persuades or converts. A site can score 100 and still lose every investor.
- **The public "Compliance Evidence Register" (adopted from the independent audit) is net-harmful in public.** An evidence register belongs in the data room. Publicly listing "Pesticide retail licence — verification in progress" while listing crop protection as a live service is a self-incriminating statement. Replaced by published *policies* plus a documented route to request documents during due diligence.
- **"Not reported" tables are not transparency, they are blank slides.** The KPI framework is valuable — it shows the company knows what to measure. Its value column is not. The framework stays; the blanks go.
- **Placeholder content signals an unfinished company.** Empty-state boxes ("stories will be added after verification"), preview news, and "to be published" cells are removed; the data model renders those sections automatically when real entries are added.

### 2.3 Challenging this plan
- *Will removing disclaimers become over-claiming?* Guarded by tests: unmeasured metrics stay `null` and are never rendered; "registered" is never relabelled "active"; Taherpur's upazila stays unasserted; drone and crop-protection stay "Limited"; no prices, stock, yields, testimonials or partner logos. Snapshot figures are labelled "unaudited, as of" with a date.
- *Is citing national statistics "generic industry statements"?* No — they are official BBS figures with source and year, explicitly labelled as market context and never mixed with company metrics. Local problem claims stay qualitative.
- *Stock photography still undermines trust* (reverse-image search finds it in seconds). Mitigation: photography reduced to landscapes/context, people-centric stock that could be mistaken for AgroBridge staff removed (the Western farmer on "Expert Support"), service cards switched to a consistent icon system, credit kept. Own photography remains the #1 owner action.
- *A new lead path could silently lose leads.* The Netlify Forms adapter treats anything other than a confirmed form-handler response as failure (falls back to today's honest 503), and a dry-run mode keeps smoke tests from writing real submissions.

## 3. Findings by parameter (current state → required state)

Scores are out of 10 for an investor-grade national corporate standard.

| # | Parameter | Score | Key findings | Required |
|---|---|---:|---|---|
| A | Investor trust & narrative | 3 | No thesis, no market context, no DD path; blanks and placeholders dominate; Phase 1 badged "Available"; layout bug merges "Our solution" into "Current traction" | Full IR page: thesis, cited market context, model, traction snapshot, KPI framework, roadmap, use of funds, risks, reporting principles, DD process, enquiry |
| B | Content & copy (BN/EN) | 4 | Defensive tone; repeated caveats on every page; generic hero ("Agricultural services, connected around farmers") | Confident, precise copy; one methodology home; EN hero aligned to the owner-mandated BN headline |
| C | Information architecture | 6 | Good route coverage; header CTA targets farmers only; News/Knowledge Hub thin; no investor path in utility bar | Corporate utility bar (Investors, Partners, Contact, language); empty sections hidden; News removed from nav until real |
| D | Visual design / UI | 5 | Clean but generic template rhythm; orphan 7th service card; uneven investor card; no data-visual language; inner pages share a plain grey header | Refined token system (deep green + harvest accent), editorial type scale, dark inner-page heroes, stat bands, diagrams, consistent icon cards |
| E | UX & conversion | 2 | All forms fail in production; no direct channels; contact page says channels "will be added shortly" | Working delivery path, clear routes per audience, honest failure fallback, response-process expectations |
| F | Imagery & brand | 4 | 100% stock; Western farmer as "Expert Support"; footer calls imagery temporary | Landscape-only contextual imagery, icon system, credit line without "temporary"; own photos as owner action |
| G | Frontend engineering | 8 | Strict TS, SSG, parity tests; duplicated inline SVGs; primitive set too thin for a design system | Shared icon + section primitives, removal of duplication |
| H | Backend / lead pipeline | 5 | Excellent validation/idempotency, but production delivery not configured → 503 for every submission | Netlify Forms adapter (webhook > Netlify Forms > refuse), proxy exclusion, dry-run for smoke, tests |
| I | SEO & social | 7 | Canonical/hreflang/sitemap good; sitemap lists placeholder news; JSON-LD minimal; OG copy generic | Sitemap excludes empty sections; richer JSON-LD (WebSite, conditional legalName/contact); OG copy refresh |
| J | Security & privacy | 7 | Good headers; `X-Powered-By` leaked; privacy policy silent on hosting processor | `poweredByHeader:false`; processor disclosure; form registry `noindex` |
| K | Accessibility | 8 | Strong baseline | Preserve: contrast checks on new palette, focus, landmarks, reduced motion |
| L | Performance | 7 | SSG + next/image; ~119 KB home HTML; many images | Fewer images (icons replace 7 card photos), priority hero only |
| M | DevOps / repo governance | 5 | CI good; **public repo exposes internal threat model, fact register and launch blockers** to anyone doing diligence | Owner decision: make repo private (Netlify keeps access via GitHub app) |
| N | Legal & compliance exposure | 4 | Public "pending" licence statements; privacy/terms not counsel-reviewed | Policy statements only; counsel review remains owner action |

## 4. Market context (official sources, used on the site)

| Figure | Value | Source |
|---|---|---|
| Agricultural (farm) households | 16.88 million (168.81 lakh) | BBS, Agriculture Census 2019 — final report (National Series Vol. 1, Dec 2022) |
| Share of employed population in agriculture | ~45% (45.33%) | BBS, Labour Force Survey 2022 |
| Agriculture share of GDP | ~11% (11.02%, FY2023-24 provisional) | BBS national accounts |

Rendered with source + year, labelled "market context, not AgroBridge performance data".

## 5. Execution plan (step-by-step, each step gated)

| Step | Work | Acceptance gate |
|---|---|---|
| 0 | Baseline: `npm ci`, typecheck, lint, test, build on untouched code | All green before any change |
| 1 | Design system: tokens (palette, accent, type scale), primitives (Container, Eyebrow, SectionHeading, Section tones, PageHero, StatGrid, Card, CtaBand, SourceNote, Icon set) | Typecheck green; contrast ≥ 4.5:1 for all text pairs used |
| 2 | Global chrome: utility bar (Investors/Partners/Contact/language, contacts when configured), main nav, corporate footer (conditional legal name/contacts, credit without "temporary") | Keyboard/menu behaviour unchanged; no "early stage" strip |
| 3 | Home: hero (owner BN headline kept), unaudited snapshot band, integrated model diagram, icon service grid, cited market band, how-it-works, network, platform architecture, audience doors | No placeholder/empty-state boxes; snapshot labelled with date |
| 4 | Investor Relations page rebuilt (see §2.1/§3-A) | Every number is verified snapshot or cited official statistic |
| 5 | About, Business Model, Impact, Locations (+profiles), Technology, Quality & Compliance, Contact, Farmers, Partners, Services, Resources, News, legal pages — copy + layout | BN/EN parity test green; no public "pending licence" statements |
| 6 | Lead delivery: Netlify Forms adapter, static registry, proxy exclusion, dry-run, privacy disclosure, unit tests | Tests prove: webhook precedence, non-confirmed response ⇒ failure, dry-run never delivers |
| 7 | SEO/security: `poweredByHeader:false`, JSON-LD, sitemap rules, OG copy | Tests + smoke green |
| 8 | Tests/smoke updated to the new invariants; full QA: typecheck, lint, unit, build, runtime smoke, visual QA (desktop+mobile, BN+EN), Lighthouse accessibility | Zero failures; screenshots reviewed |
| 9 | Ship: commit in logical units → push branch → PR → verify Netlify deploy preview → merge → verify production matches `main` | Live smoke green on production; rollback = Netlify "publish previous deploy" or `git revert` |

## 6. Owner actions that code cannot complete (prioritised)

1. **Enable Netlify form detection** (Netlify UI → Forms → Enable form detection, then redeploy) and add an email notification — this turns on lead capture immediately. Alternatively set `LEAD_WEBHOOK_URL` to the AgroBridge API.
2. **Publish one official contact channel** — set `NEXT_PUBLIC_CONTACT_EMAIL` and/or `NEXT_PUBLIC_PHONE_DISPLAY`/`NEXT_PUBLIC_PHONE_TEL`/`NEXT_PUBLIC_WHATSAPP_NUMBER` in Netlify.
3. **Legal entity name** — set `NEXT_PUBLIC_LEGAL_NAME`; it then appears in the footer, JSON-LD and investor facts.
4. **Make the GitHub repository private** — internal threat model, fact register and launch-gate documents are currently public.
5. **Leadership profiles** (name, role, short bio, photo with consent) — add to `src/data/leadership.ts`; the section renders automatically.
6. **Own photography** of centres, staff and field services — replace entries in `src/data/images.ts`.
7. **Domain** (e.g. `agrobridge.com.bd`) — update `NEXT_PUBLIC_SITE_URL` + DNS.
8. Counsel review of Privacy/Terms; licence documentation for the data room; reconciled financial KPIs for investor reporting; documented farmer case studies (date, place, problem, service, evidence) once they exist.
