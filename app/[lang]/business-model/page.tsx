import type { Metadata } from "next";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Icon, type IconName } from "@/components/ui/icons";
import {
  ButtonLink,
  PageHeader,
  Section,
  SectionHeading,
  SourceNote,
  StatusBadge,
  statusFromKey,
} from "@/components/ui/ui";
import { localizedPath } from "@/i18n/locales";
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
    path: "/business-model",
    title: dict.nav.businessModel,
    description: dict.pages.businessModel.intro,
  });
}

function FlowArrow() {
  return (
    <div aria-hidden="true" className="flex justify-center py-3 text-harvest">
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4v16m0 0l-5-5m5 5l5-5" />
      </svg>
    </div>
  );
}

export default async function BusinessModelPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const page = dict.pages.businessModel;
  const cols = page.economics.columns;
  const layers: Array<{ icon: IconName; text: string }> = [
    { icon: "store", text: page.diagram.physical },
    { icon: "smartphone", text: page.diagram.digital },
    { icon: "drone", text: page.diagram.servicesLayer },
    { icon: "truck", text: page.diagram.supply },
  ];

  return (
    <>
      <PageHeader eyebrow={page.eyebrow} title={page.title} intro={page.intro}>
        <ButtonLink href={localizedPath(lang, "/investors")} variant="gold" icon>
          {dict.nav.investorRelations}
        </ButtonLink>
      </PageHeader>

      {/* Model diagram */}
      {/* Light section with a dark panel: a dark section here would merge
          into the dark page header and read as one oversized hero. */}
      <Section tone="soft" labelledBy="diagram-title">
        <SectionHeading id="diagram-title" title={page.diagramTitle} />
        <figure className="surface-dark mt-10 rounded-3xl bg-brand-900 p-6 sm:p-10 lg:p-12">
          <p className="flex items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-6 py-4 text-center font-semibold text-white">
            <Icon name="users" className="h-5 w-5 text-sage" />
            {page.diagram.demand}
          </p>
          <FlowArrow />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {layers.map((layer) => (
              <div key={layer.text} className="rounded-xl border border-white/12 bg-white/[0.04] p-5">
                <Icon name={layer.icon} className="h-6 w-6 text-harvest" />
                <p className="mt-3 leading-relaxed text-white/85">{layer.text}</p>
              </div>
            ))}
          </div>
          <FlowArrow />
          <p className="rounded-xl bg-harvest px-6 py-4 text-center font-bold text-brand-900">
            {page.diagram.outcome}
          </p>
        </figure>
      </Section>

      {/* Economics by stream */}
      <Section labelledBy="economics-title">
        <SectionHeading
          id="economics-title"
          eyebrow={page.economics.eyebrow}
          title={page.economics.title}
          lead={page.revenueNote}
        />
        {/* Phones: one card per stream (a 7-column table cannot be read at
            360px). From md up: the full comparison table. Only one is ever
            displayed, so assistive tech never reads both. */}
        <ul className="mt-10 space-y-4 md:hidden">
          {page.economics.rows.map((row) => (
            <li key={row.stream} className="rounded-2xl border border-line bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="font-bold text-charcoal">{row.stream}</h3>
                <StatusBadge status={statusFromKey(row.statusKey)} labels={dict.common} />
              </div>
              <dl className="mt-4 grid gap-3 text-[15px]">
                {(
                  [
                    [cols.payer, row.payer],
                    [cols.sold, row.sold],
                    [cols.recognition, row.recognition],
                    [cols.costs, row.costs],
                    [cols.owner, row.owner],
                  ] as const
                ).map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-[13px] font-semibold uppercase tracking-[0.06em] text-charcoal/70">{label}</dt>
                    <dd className="mt-0.5 text-charcoal/80">{value}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
        <div
          className="mt-10 hidden overflow-x-auto rounded-2xl border border-line md:block"
          // Focusable so keyboard users can scroll it at md–lg widths;
          // "group" (not "region") avoids a second landmark with the
          // same name as the enclosing section.
          role="group"
          aria-labelledby="economics-title"
          tabIndex={0}
        >
          <table className="w-full min-w-[880px] text-left text-[15px]">
            <thead className="bg-soft text-[13px] uppercase tracking-[0.06em] text-charcoal/70">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">{cols.stream}</th>
                <th scope="col" className="px-5 py-4 font-semibold">{cols.payer}</th>
                <th scope="col" className="px-5 py-4 font-semibold">{cols.sold}</th>
                <th scope="col" className="px-5 py-4 font-semibold">{cols.recognition}</th>
                <th scope="col" className="px-5 py-4 font-semibold">{cols.costs}</th>
                <th scope="col" className="px-5 py-4 font-semibold">{cols.status}</th>
                <th scope="col" className="px-5 py-4 font-semibold">{cols.owner}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {page.economics.rows.map((row) => (
                <tr key={row.stream}>
                  <th scope="row" className="px-5 py-4 font-semibold text-charcoal">{row.stream}</th>
                  <td className="px-5 py-4 text-charcoal/75">{row.payer}</td>
                  <td className="px-5 py-4 text-charcoal/75">{row.sold}</td>
                  <td className="px-5 py-4 text-charcoal/75">{row.recognition}</td>
                  <td className="px-5 py-4 text-charcoal/75">{row.costs}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={statusFromKey(row.statusKey)} labels={dict.common} />
                  </td>
                  <td className="px-5 py-4 text-charcoal/75">{row.owner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <SourceNote>{dict.pages.services.statusNote}</SourceNote>
      </Section>

      {/* Milestones */}
      <Section tone="soft" labelledBy="milestones-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="milestones-title" eyebrow={page.milestones.eyebrow} title={page.milestones.title} />
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {page.milestones.items.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl border border-line bg-white p-5">
                <Icon name="target" className="mt-0.5 h-5 w-5 shrink-0 text-harvest-ink" />
                <span className="leading-relaxed text-charcoal/85">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <ClosingCta lang={lang} dict={dict} />
    </>
  );
}
