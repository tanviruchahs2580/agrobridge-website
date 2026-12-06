# AgroBridge Design System (overhaul 2026-12)

Source of truth: `src/app/globals.css` (`@theme` tokens) and the primitives in `src/components/`.
This document records *why* the system looks the way it does, the rules every page follows, and the
contrast evidence behind the WCAG AA claim in `globals.css`.

## 1. Brand intent

AgroBridge must read as an institution a farmer can trust with a purchase and an investor can trust with
diligence — not as a startup landing page. The system therefore favours:

- **Authority over decoration.** One deep agricultural green carries the brand; a harvest-gold accent is
  reserved for the single most important action or figure on a surface.
- **Evidence over adjectives.** Numbers appear in `StatGrid` / `MarketStats` with a definition, a date
  and a source line. Nothing is styled to look like a metric unless it is one.
- **Calm, generous structure.** Sections alternate white → soft → dark to give long pages a rhythm;
  each section has one heading and one job.
- **Bangla first.** Bangla is the default locale and every component is checked in Bangla (longer words,
  conjuncts, Bangla numerals) before English.

## 2. Tokens

| Token | Value | Use |
|---|---|---|
| `forest` / `brand-700` | `#0e5a3c` | Primary actions, links, active nav, icons |
| `forest-dark` / `brand-800` | `#0a3d2a` | Hover/pressed states |
| `brand-900` | `#072a1d` | Dark sections, page headers, footer, utility bar |
| `brand-100` / `brand-50` | `#e4f2e9` / `#f1f8f3` | Icon badges, status chips, subtle fills |
| `soft` / `canvas` | `#f6f7f2` | Alternate section background |
| `charcoal` | `#18211c` | Body text and headings |
| `muted` | `#56635b` | Secondary text |
| `line` | `#e1e6df` | Borders and dividers |
| `sage` | `#a9c7a4` | Decorative accents on dark surfaces |
| `harvest` | `#d9a93f` | Gold accent: primary CTA on dark, key figures |
| `harvest-ink` | `#8a5f06` | Gold *text* on light surfaces (eyebrows, step numbers) |
| `danger` / `warning` | `#b42318` / `#8a5a00` | Form errors / cautions |

Legacy names (`forest`, `soft`, `charcoal`, `sage`) are kept as aliases so every existing component
inherited the refreshed palette without a rename sweep.

### Typography

- **Inter** (Latin) and **Noto Sans Bengali** (Bangla) via `next/font/google`, self-hosted at build.
- Headings: bold, tight leading, `text-wrap: balance` (set globally in `globals.css`). Body: 16–18px, relaxed leading.
- Eyebrows are uppercase with letter-spacing — **but letter-spacing is reset for Bangla**
  (`:lang(bn) [class*="tracking-["] { letter-spacing: normal }`), because tracking breaks Bangla
  conjuncts and matras.
- Numbers use the locale's numeral system (`formatCount`, `NumberedSteps lang=…`): Bangla pages show
  Bangla digits.

## 3. Contrast evidence (WCAG 2.1 AA, normal text ≥ 4.5:1)

Computed with the WCAG relative-luminance formula; alpha colours are blended onto their background.

| Pairing | Ratio |
|---|---|
| charcoal on white | 16.49:1 |
| charcoal on soft | 15.32:1 |
| charcoal/75 on white (body copy) | 7.28:1 |
| charcoal/70 on white (captions, labels) | 6.07:1 |
| charcoal/70 on soft | 5.89:1 |
| muted on white | 6.30:1 |
| forest on white (links, buttons) | 8.25:1 |
| forest on soft | 7.66:1 |
| white on forest (primary button) | 8.25:1 |
| forest on brand-100 (status chip) | 7.14:1 |
| harvest-ink on white (eyebrow) | 5.64:1 |
| harvest-ink on soft | 5.24:1 |
| white on brand-900 | 15.46:1 |
| white/80 on brand-900 | 10.27:1 |
| white/70 on brand-900 | 8.20:1 |
| harvest on brand-900 (gold on dark) | 7.14:1 |
| brand-900 on harvest (gold button label) | 7.14:1 |
| sage on brand-900 | 8.39:1 |
| danger on white | 6.57:1 |
| warning on white | 5.93:1 |

**Rule:** never use text below `/70` opacity on light surfaces or below `/70` on dark ones. `harvest`
(the bright gold) is never used for text on white — use `harvest-ink`.

Verification: an axe-core scan (WCAG 2.0/2.1 A + AA + best-practice) over all 66 sitemap URLs at 1280px
and 375px reports **0 violations** (see `03-verification.md`).

## 4. Layout rules

- Container: `max-w-7xl`, horizontal padding 20/24/32px (mobile/sm/lg).
- Section padding: 64/80/96px vertical. Tones: `white`, `soft`, `dark` — never two dark sections in a
  row, and never a dark section directly after a dark `PageHeader` (it merges into one oversized hero).
- **One `<h1>` per page**, then `h2` per section, `h3` inside cards. If a grid sits directly under the
  page header with no section heading, pass `headingLevel={2}` to `ServiceCard` / `NumberedSteps`.
- Anchor offsets: a single `scroll-padding-top: 7.5rem` on `html`. Do not add `scroll-margin` to
  targets — the two stack.
- Header: one `<header>` landmark containing the dark utility bar (md+) and the main bar. On md+ it
  sticks at `-2.5rem` so the utility bar scrolls away and only the 72px main bar stays pinned.
- Mobile: a fixed bottom action bar (Call when configured, Find centre, Get service); a matching
  `brand-900` spacer after the footer keeps the last footer row visible.
- Tables: only for genuinely tabular data. Two-column "term → definition" content is a `<dl>`. Wide
  tables get a stacked card view below `md` and a keyboard-focusable scroll container above it.

## 5. Component inventory

| Layer | Components |
|---|---|
| Layout | `Header` (utility bar + primary nav + accessible mobile menu with Escape/focus return), `Footer`, `MobileActionBar`, `LanguageSwitch`, `LogoMark` / `Wordmark` |
| Primitives (`ui/ui.tsx`) | `Section`, `PageHeader`, `SectionHeading`, `Eyebrow`, `ButtonLink` (primary / secondary / light / gold / outlineLight), `TextLink`, `StatGrid`, `IconBadge`, `FeatureCard`, `CheckList`, `NumberedSteps`, `SourceNote`, `CtaBand`, `StatusBadge` (+ `statusFromKey`) |
| Diagrams | `ArchitectureDiagram` (farmer → app → central record → centres / field teams), business-model flow on `/business-model` |
| Navigation aids | `SectionNav` (sticky in-page nav on the investor page) |
| Sections | `MarketStats`, `LeadershipGrid` (renders nothing until people are added), `FormLayout`, `InvestorEnquiry`, `PartnerApplication`, `ClosingCta`, `CentreLinks`, `LegalPage` |
| Services | `ServiceCard` (stretched-link card with status), `ServiceSubPage`, `ServiceRequestSection` |
| Forms | `LeadForm` (typed by lead kind, Zod-validated, honeypot, idempotency key) |

## 6. Status language

Every service, roadmap phase and revenue stream carries one of four statuses, rendered by `StatusBadge`:
**Available** · **Limited** · **Pilot** · **Planned**. Unknown keys fall back to *Planned* — the
conservative reading — and a test fails if a dictionary uses an unknown key.

## 7. Imagery

Photography is illustrative (Unsplash) and is captioned as such on every page that uses it; the footer
credits the source. Service cards are icon-led, not photo-led, so stock people are never mistaken for
AgroBridge staff or customers. Replace with AgroBridge's own field photography as it becomes available
(`src/data/images.ts`).
