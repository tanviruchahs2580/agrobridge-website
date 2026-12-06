import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui/ui";
import { snapshotMetrics } from "@/data/metrics";
import { formatDisplayDate } from "@/lib/format";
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
    title: dict.pages.impact.title,
  });
}

export default async function ImpactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const page = dict.pages.impact;
  const bn = lang === "bn";
  const metrics = snapshotMetrics;

  const reported: Array<{ label: string; value: string }> = [
    { label: page.kpis.registeredFarmers, value: String(metrics.registeredFarmers) },
    { label: page.kpis.serviceCentres, value: String(metrics.serviceCentres) },
    {
      label: page.kpis.coverage,
      value: page.coverageValue,
    },
  ];

  const notReportedLabels = [
    page.kpis.monthlyActiveFarmers,
    page.kpis.transactingFarmers,
    page.kpis.repeatFarmerRate,
    page.kpis.revenue,
    page.kpis.grossProfit,
    page.kpis.ordersFulfilled,
    page.kpis.droneOperations,
  ];

  return (
    <>
      <PageHeader title={page.title} intro={page.intro} />
      <Section>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reported.map((tile) => (
            <div
              key={tile.label}
              className="rounded-2xl border border-forest/25 bg-white p-6"
            >
              <dd
                className={
                  tile.value.length <= 3
                    ? "text-2xl font-bold tabular-nums text-forest sm:text-3xl"
                    : "text-lg font-bold tabular-nums leading-snug text-forest sm:text-xl"
                }
              >
                {tile.value}
              </dd>
              <dt className="mt-2 text-sm font-medium leading-relaxed text-charcoal/70">
                {tile.label}
              </dt>
            </div>
          ))}
          {notReportedLabels.map((label) => (
            <div
              key={label}
              className="rounded-2xl border border-dashed border-charcoal/20 bg-soft p-6"
            >
              <dd className="text-lg font-bold text-charcoal/70">
                {dict.common.notReported}
              </dd>
              <dt className="mt-2 text-sm font-medium leading-relaxed text-charcoal/60">
                {label}
              </dt>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-charcoal/70">
          {dict.common.lastUpdated}: {formatDisplayDate(metrics.lastUpdated, lang)}
        </p>

        <section id="methodology" className="mt-12 scroll-mt-24 rounded-3xl border border-charcoal/10 p-7 sm:p-9">
          <h2 className="text-xl font-bold text-charcoal">{page.methodology.title}</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-charcoal/80">
            {page.methodology.text}
          </p>
        </section>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-forest-dark p-7 text-white sm:p-9">
            <h2 className="text-xl font-bold">{page.gmvTitle}</h2>
            <p className="mt-3 leading-relaxed text-white/85">{page.gmvText}</p>
          </article>
          <article className="rounded-3xl border border-charcoal/10 p-7 sm:p-9">
            <h2 className="text-xl font-bold text-charcoal">{page.casesTitle}</h2>
            <p className="mt-3 leading-relaxed text-charcoal/80">{page.casesText}</p>
            <p className="mt-4 text-sm text-charcoal/70">
              {bn
                ? "নিবন্ধিত কৃষক: ১০০ · কেন্দ্র: ২ · এলাকা: পুঠিয়া-কেন্দ্রিক"
                : "Registered farmers: 100 · Centres: 2 · Area: Puthia-focused"}
            </p>
          </article>
        </div>
      </Section>
    </>
  );
}
