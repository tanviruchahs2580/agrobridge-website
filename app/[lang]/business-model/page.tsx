import type { Metadata } from "next";
import {
  PageHeader,
  Section,
  StatusBadge,
  statusFromKey,
} from "@/components/ui/ui";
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
    title: dict.pages.businessModel.title,
  });
}

function FlowArrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="mx-auto h-6 w-6 text-forest"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 4v16m0 0l-5-5m5 5l5-5" />
    </svg>
  );
}

export default async function BusinessModelPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { dict } = await loadPage(params);
  const page = dict.pages.businessModel;
  const cols = page.economics.columns;
  const layers = [
    page.diagram.physical,
    page.diagram.digital,
    page.diagram.servicesLayer,
    page.diagram.supply,
  ];

  return (
    <>
      <PageHeader title={page.title} intro={page.intro} />
      <Section>
        <div className="mx-auto max-w-4xl">
          <p className="rounded-2xl border border-charcoal/15 bg-white px-6 py-4 text-center font-bold text-charcoal">
            {page.diagram.demand}
          </p>
          <FlowArrow />
          <div className="grid gap-4 sm:grid-cols-2">
            {layers.map((layer) => (
              <p
                key={layer}
                className="rounded-2xl bg-soft px-5 py-4 leading-relaxed text-charcoal/85"
              >
                {layer}
              </p>
            ))}
          </div>
          <FlowArrow />
          <p className="rounded-2xl bg-forest px-6 py-4 text-center font-bold text-white">
            {page.diagram.outcome}
          </p>
        </div>

        <h2 className="mt-16 text-2xl font-bold text-charcoal sm:text-3xl">
          {page.economics.title}
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-charcoal/75">
          {page.revenueNote}
        </p>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-charcoal/10">
          <table className="w-full min-w-[880px] text-left">
            <thead>
              <tr className="bg-soft text-sm text-charcoal/60">
                <th scope="col" className="px-5 py-3.5 font-semibold">{cols.stream}</th>
                <th scope="col" className="px-5 py-3.5 font-semibold">{cols.payer}</th>
                <th scope="col" className="px-5 py-3.5 font-semibold">{cols.sold}</th>
                <th scope="col" className="px-5 py-3.5 font-semibold">{cols.recognition}</th>
                <th scope="col" className="px-5 py-3.5 font-semibold">{cols.costs}</th>
                <th scope="col" className="px-5 py-3.5 font-semibold">{cols.status}</th>
                <th scope="col" className="px-5 py-3.5 font-semibold">{cols.owner}</th>
              </tr>
            </thead>
            <tbody>
              {page.economics.rows.map((row) => (
                <tr key={row.stream} className="border-t border-charcoal/10">
                  <td className="px-5 py-4 font-medium text-charcoal">{row.stream}</td>
                  <td className="px-5 py-4 text-charcoal/75">{row.payer}</td>
                  <td className="px-5 py-4 text-charcoal/75">{row.sold}</td>
                  <td className="px-5 py-4 text-charcoal/75">{row.recognition}</td>
                  <td className="px-5 py-4 text-charcoal/75">{row.costs}</td>
                  <td className="px-5 py-4">
                    <StatusBadge
                      status={statusFromKey(
                        row.statusKey as "available" | "pilot" | "comingSoon",
                      )}
                      labels={dict.common}
                    />
                  </td>
                  <td className="px-5 py-4 text-charcoal/75">{row.owner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 rounded-3xl bg-soft p-7 sm:p-9">
          <h2 className="text-xl font-bold text-charcoal">
            {page.unitEconomicsTitle}
          </h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-charcoal/80">
            {page.unitEconomics}
          </p>
        </div>
      </Section>
    </>
  );
}
