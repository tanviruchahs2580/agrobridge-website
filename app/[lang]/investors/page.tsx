import type { Metadata } from "next";
import { InvestorEnquiry } from "@/components/sections/InvestorEnquiry";
import { LeadershipGrid } from "@/components/sections/LeadershipGrid";
import { MarketStats } from "@/components/sections/MarketStats";
import { Icon, type IconName } from "@/components/ui/icons";
import { SectionNav } from "@/components/ui/SectionNav";
import {
  ButtonLink,
  CheckList,
  Eyebrow,
  FeatureCard,
  NumberedSteps,
  PageHeader,
  Section,
  SectionHeading,
  SourceNote,
  StatGrid,
  StatusBadge,
  TextLink,
  statusFromKey,
} from "@/components/ui/ui";
import { siteConfig } from "@/config/site";
import { leadership } from "@/data/leadership";
import { snapshotMetrics } from "@/data/metrics";
import { localizedPath } from "@/i18n/locales";
import { formatCount, formatDisplayDate } from "@/lib/format";
import { loadPage, pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang, dict } = await loadPage(params);
  return pageMetadata({
    lang,
    dict,
    path: "/investors",
    title: dict.nav.investorRelations,
    description: dict.pages.investors.intro,
  });
}

const THESIS_ICONS: IconName[] = ["store", "layers", "clipboard", "database", "scale"];
const FUND_ICONS: IconName[] = ["store", "sack", "drone", "smartphone", "expert", "truck", "users"];
const RISK_ICONS: IconName[] = ["leaf", "sack", "scale", "target", "clipboard", "lock"];
const PRINCIPLE_ICONS: IconName[] = ["document", "chart", "users", "shield"];

export default async function InvestorsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const page = dict.pages.investors;
  const metrics = snapshotMetrics;
  const rows = dict.pages.businessModel.economics.rows;
  const modelColumns = [
    {
      title: page.model.liveTitle,
      status: "available" as const,
      streams: rows.filter((r) => r.statusKey === "available" || r.statusKey === "limited"),
    },
    { title: page.model.pilotTitle, status: "pilot" as const, streams: rows.filter((r) => r.statusKey === "pilot") },
    {
      title: page.model.plannedTitle,
      status: "coming-soon" as const,
      streams: rows.filter((r) => r.statusKey === "comingSoon"),
    },
  ];

  const nav = page.sectionNav;
  const navItems = [
    { id: "thesis", label: nav.thesis },
    { id: "market", label: nav.market },
    { id: "model", label: nav.model },
    { id: "traction", label: nav.traction },
    { id: "strategy", label: nav.strategy },
    { id: "risks", label: nav.risks },
    { id: "governance", label: nav.governance },
    { id: "process", label: nav.process },
  ];

  return (
    <>
      <PageHeader eyebrow={page.eyebrow} title={page.title} intro={page.intro}>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#enquiry" variant="gold" icon>
            {page.primaryCta}
          </ButtonLink>
          <ButtonLink href={localizedPath(lang, "/business-model")} variant="outlineLight">
            {page.secondaryCta}
          </ButtonLink>
        </div>
        <div className="mt-12 border-t border-white/15 pt-10">
          <StatGrid
            tone="dark"
            items={[
              { value: page.keyFacts.stageValue, label: page.keyFacts.stage, hint: page.keyFacts.stageHint },
              { value: formatCount(metrics.serviceCentres, lang), label: page.keyFacts.centres },
              {
                value: formatCount(metrics.registeredFarmers, lang),
                label: page.keyFacts.farmers,
                hint: `${page.keyFacts.farmersHint} · ${dict.common.asOf} ${formatDisplayDate(metrics.lastUpdated, lang)}`,
              },
              { value: formatCount(metrics.serviceCategories, lang), label: page.keyFacts.categories },
            ]}
          />
          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 text-sm">
            <div className="flex gap-2">
              <dt className="text-white/65">{page.keyFacts.headquarters}:</dt>
              <dd className="font-semibold text-white">{dict.common.region}</dd>
            </div>
            {siteConfig.legalName ? (
              <div className="flex gap-2">
                <dt className="text-white/65">{page.keyFacts.legalEntity}:</dt>
                <dd className="font-semibold text-white">{siteConfig.legalName}</dd>
              </div>
            ) : null}
          </dl>
        </div>
      </PageHeader>

      <SectionNav label={dict.common.onThisPage} items={navItems} />

      {/* Thesis */}
      <Section id="thesis" labelledBy="thesis-title">
        <SectionHeading id="thesis-title" eyebrow={page.thesis.eyebrow} title={page.thesis.title} lead={page.thesis.lead} />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {page.thesis.pillars.map((pillar, index) => (
            <div key={pillar.title} className={index < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
              <FeatureCard icon={THESIS_ICONS[index]} title={pillar.title} text={pillar.text} />
            </div>
          ))}
        </div>
      </Section>

      {/* Market */}
      <Section id="market" tone="soft" labelledBy="market-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading id="market-title" eyebrow={dict.market.eyebrow} title={dict.market.title} lead={dict.market.lead} />
            <div className="mt-10">
              <MarketStats market={dict.market} sourceLabel={dict.common.sourceLabel} />
            </div>
          </div>
          <aside className="self-start rounded-2xl border border-line bg-white p-7 sm:p-8 lg:col-span-5 lg:mt-24">
            <Eyebrow>{page.gap.eyebrow}</Eyebrow>
            <h3 className="mt-4 text-2xl font-bold text-charcoal">{page.gap.title}</h3>
            <ul className="mt-6 space-y-4">
              {page.gap.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <Icon name="target" className="mt-0.5 h-5 w-5 shrink-0 text-harvest-ink" />
                  <span className="leading-relaxed text-charcoal/85">{point}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      {/* Business model */}
      <Section id="model" labelledBy="model-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="model-title" eyebrow={page.model.eyebrow} title={page.model.title} lead={page.model.lead} />
          <TextLink href={localizedPath(lang, "/business-model")}>{page.secondaryCta}</TextLink>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {modelColumns.map((column) => (
            <div key={column.title} className="rounded-2xl border border-line bg-white p-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-charcoal">{column.title}</h3>
                <StatusBadge status={column.status} labels={dict.common} />
              </div>
              <ul className="mt-5 divide-y divide-line">
                {column.streams.map((row) => (
                  <li key={row.stream} className="py-3">
                    <p className="font-semibold text-charcoal">{row.stream}</p>
                    <p className="mt-0.5 text-sm text-charcoal/70">
                      {dict.pages.businessModel.economics.columns.payer}: {row.payer} ·{" "}
                      {dict.pages.businessModel.economics.columns.recognition}: {row.recognition}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <SourceNote>{dict.pages.businessModel.revenueNote}</SourceNote>
      </Section>

      {/* Traction */}
      <Section id="traction" tone="dark" labelledBy="traction-title">
        <SectionHeading
          id="traction-title"
          tone="dark"
          eyebrow={page.traction.eyebrow}
          title={page.traction.title}
          lead={page.traction.lead}
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-7 sm:p-8">
            <CheckList items={page.traction.items} tone="dark" />
          </div>
          <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-7 sm:p-8">
            <h3 className="text-lg font-bold text-white">{page.traction.nextTitle}</h3>
            <ul className="mt-5 space-y-3">
              {page.traction.next.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Icon name="target" className="mt-0.5 h-5 w-5 shrink-0 text-harvest" />
                  <span className="leading-relaxed text-white/85">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* KPI framework */}
      <Section labelledBy="kpi-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="kpi-title" eyebrow={page.kpi.eyebrow} title={page.kpi.title} lead={page.kpi.lead} />
          </div>
          {/* A definition list, not a table: it stacks on phones instead of
              scrolling sideways, and metric → definition is what it is. */}
          <div className="overflow-hidden rounded-2xl border border-line lg:col-span-8">
            <div
              aria-hidden="true"
              className="hidden grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-6 bg-soft px-6 py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-charcoal/70 sm:grid"
            >
              <span>{page.kpi.nameHeader}</span>
              <span>{page.kpi.defHeader}</span>
            </div>
            <dl className="divide-y divide-line">
              {page.kpi.rows.map((row) => (
                <div
                  key={row.name}
                  className="grid gap-1 px-6 py-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6"
                >
                  <dt className="font-semibold text-charcoal">{row.name}</dt>
                  <dd className="text-charcoal/75">{row.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      {/* Strategy: roadmap + playbook */}
      <Section id="strategy" tone="soft" labelledBy="strategy-title">
        <SectionHeading
          id="strategy-title"
          eyebrow={page.roadmap.eyebrow}
          title={page.roadmap.title}
          lead={page.roadmap.lead}
        />
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {page.roadmap.phases.map((phase, index) => {
            const current = index === 0;
            return (
              <li
                key={phase.name}
                className={`relative rounded-2xl p-7 ${
                  current ? "border-2 border-forest bg-white" : "border border-line bg-white"
                }`}
              >
                <StatusBadge
                  status={statusFromKey(phase.statusKey)}
                  labels={dict.common}
                  current={current ? dict.common.currentPhase : undefined}
                />
                <h3 className="mt-5 text-lg font-bold text-charcoal">{phase.name}</h3>
                <p className="mt-2 leading-relaxed text-charcoal/75">{phase.text}</p>
              </li>
            );
          })}
        </ol>
        <SourceNote>{page.roadmap.note}</SourceNote>

        <div className="mt-14 rounded-2xl border border-line bg-white p-7 sm:p-9">
          <h3 className="text-xl font-bold text-charcoal">{page.roadmap.playbookTitle}</h3>
          <ol className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2">
            {page.roadmap.playbook.map((step, index) => (
              <li key={step} className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-forest"
                >
                  {formatCount(index + 1, lang)}
                </span>
                <span className="pt-1 leading-relaxed text-charcoal/85">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Use of funds */}
      <Section labelledBy="funds-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="funds-title" eyebrow={page.funds.eyebrow} title={page.funds.title} lead={page.funds.lead} />
          </div>
          <ul className="divide-y divide-line rounded-2xl border border-line lg:col-span-7">
            {page.funds.areas.map((area, index) => (
              <li key={area.title} className="flex items-center gap-5 px-6 py-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-forest">
                  <Icon name={FUND_ICONS[index] ?? "layers"} />
                </span>
                <span className="font-semibold text-charcoal">{area.title}</span>
                <span className="ml-auto text-right text-sm text-charcoal/70">{area.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Risks */}
      <Section id="risks" tone="soft" labelledBy="risks-title">
        <SectionHeading id="risks-title" eyebrow={page.risks.eyebrow} title={page.risks.title} />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {page.risks.items.map((risk, index) => (
            <FeatureCard key={risk.title} icon={RISK_ICONS[index] ?? "shield"} title={risk.title} text={risk.text} />
          ))}
        </div>
      </Section>

      {/* Governance */}
      <Section id="governance" labelledBy="governance-title">
        <SectionHeading id="governance-title" eyebrow={page.governance.eyebrow} title={page.governance.title} />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {page.governance.principles.map((principle, index) => (
            <FeatureCard
              key={principle.title}
              icon={PRINCIPLE_ICONS[index] ?? "shield"}
              title={principle.title}
              text={principle.text}
            />
          ))}
        </div>
        <div className="mt-14">
          <h3 className="text-xl font-bold text-charcoal">{page.governance.accountabilityTitle}</h3>
          <dl className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {dict.pages.about.governance.areas.map((area) => (
              <div key={area.title} className="bg-white p-6">
                <dt className="font-bold text-charcoal">{area.title}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-charcoal/75">{area.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        {leadership.length > 0 ? (
          <div className="mt-14">
            <h3 className="text-xl font-bold text-charcoal">{dict.pages.about.leadership.title}</h3>
            <div className="mt-6">
              <LeadershipGrid leaders={leadership} lang={lang} />
            </div>
          </div>
        ) : null}
      </Section>

      {/* Process */}
      <Section id="process" tone="soft" labelledBy="process-title">
        <SectionHeading id="process-title" eyebrow={page.process.eyebrow} title={page.process.title} />
        <div className="mt-12">
          <NumberedSteps lang={lang} steps={page.process.steps} columns={5} />
        </div>
      </Section>

      <InvestorEnquiry lang={lang} dict={dict} />
    </>
  );
}
