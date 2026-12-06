import type { Metadata } from "next";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { type IconName } from "@/components/ui/icons";
import {
  CheckList,
  FeatureCard,
  PageHeader,
  Section,
  SectionHeading,
  SourceNote,
  StatGrid,
} from "@/components/ui/ui";
import { snapshotMetrics } from "@/data/metrics";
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
    path: "/impact",
    title: dict.nav.impact,
    description: dict.pages.impact.intro,
  });
}

const AREA_ICONS: IconName[] = ["pin", "shield", "drone", "users"];

export default async function ImpactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const page = dict.pages.impact;
  const metrics = snapshotMetrics;

  return (
    <>
      <PageHeader eyebrow={page.eyebrow} title={page.title} intro={page.intro} />

      {/* Snapshot: verified operating facts only */}
      <Section labelledBy="today-title">
        <SectionHeading id="today-title" title={page.todayTitle} />
        <div className="mt-10">
          <StatGrid
            items={[
              { value: formatCount(metrics.serviceCentres, lang), label: dict.snapshot.serviceCentres },
              { value: formatCount(metrics.registeredFarmers, lang), label: dict.snapshot.registeredFarmers },
              { value: formatCount(metrics.serviceCategories, lang), label: dict.snapshot.serviceCategories },
              {
                value: dict.snapshot.operatingDistrictValue,
                label: dict.snapshot.operatingDistrict,
                hint: dict.snapshot.operatingDistrictHint,
              },
            ]}
          />
        </div>
        <SourceNote>{dict.snapshot.note.replace("{date}", formatDisplayDate(metrics.lastUpdated, lang))}</SourceNote>
      </Section>

      {/* Impact areas */}
      <Section tone="soft" labelledBy="areas-title">
        <SectionHeading id="areas-title" eyebrow={page.areas.eyebrow} title={page.areas.title} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {page.areas.items.map((item, index) => (
            <FeatureCard key={item.title} icon={AREA_ICONS[index] ?? "leaf"} title={item.title} text={item.text} />
          ))}
        </div>
      </Section>

      {/* Metric definitions */}
      <Section labelledBy="kpis-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="kpis-title" eyebrow={page.kpis.eyebrow} title={page.kpis.title} lead={page.kpis.lead} />
          </div>
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:col-span-8">
            {page.kpis.items.map((item) => (
              <div key={item.name} className="bg-white p-6">
                <dt className="font-bold text-charcoal">{item.name}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-charcoal/75">{item.def}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* GMV vs revenue vs profit */}
      <Section tone="dark" labelledBy="gmv-title">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading id="gmv-title" tone="dark" title={page.gmvTitle} lead={page.gmvText} />
          {/* Illustrative proportions only — not data. Labels come from the
              title ("GMV ≠ Revenue ≠ Gross Profit"), split on "≠". */}
          <div aria-hidden="true" className="space-y-3">
            {page.gmvTitle.split("≠").map((label, index) => (
              <div
                key={label}
                className={`flex h-14 items-center rounded-xl px-5 font-semibold ${
                  index === 0
                    ? "w-full bg-white/15 text-white"
                    : index === 1
                      ? "w-3/4 bg-sage/40 text-white"
                      : "w-2/5 min-w-[9rem] bg-harvest text-brand-900"
                }`}
              >
                {label.trim()}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Methodology */}
      <Section tone="soft" id="methodology" labelledBy="methodology-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="methodology-title" eyebrow={page.methodology.eyebrow} title={page.methodology.title} />
          </div>
          <div className="rounded-2xl border border-line bg-white p-7 sm:p-9 lg:col-span-7">
            <CheckList items={page.methodology.points} />
          </div>
        </div>
      </Section>

      <ClosingCta lang={lang} dict={dict} />
    </>
  );
}
