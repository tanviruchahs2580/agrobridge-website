import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui/ui";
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
    path: "/quality-compliance",
    title: dict.pages.compliance.title,
  });
}

export default async function CompliancePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { dict } = await loadPage(params);
  const page = dict.pages.compliance;

  return (
    <>
      <PageHeader title={page.title} intro={page.intro} />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {page.items.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-charcoal/10 p-7"
            >
              <h2 className="text-lg font-bold text-charcoal">{item.title}</h2>
              <p className="mt-2.5 leading-relaxed text-charcoal/80">{item.text}</p>
            </article>
          ))}
        </div>
        <h2 className="mt-14 text-2xl font-bold text-charcoal">{page.evidence.title}</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-charcoal/75">
          {page.evidence.intro}
        </p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-charcoal/10">
          <table className="w-full min-w-[640px] text-left">
            <tbody>
              {page.evidence.rows.map((row) => (
                <tr key={row.activity} className="border-t border-charcoal/10 first:border-t-0">
                  <td className="px-5 py-4 font-medium text-charcoal">{row.activity}</td>
                  <td className="px-5 py-4 text-charcoal/75">{row.requirement}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${
                        row.status === "published"
                          ? "border-forest/40 bg-forest/10 text-forest"
                          : row.status === "draft"
                            ? "border-charcoal/20 bg-charcoal/5 text-charcoal/75"
                            : "border-warning/40 bg-warning/10 text-warning"
                      }`}
                    >
                      {row.status === "published"
                        ? page.evidence.statusPublished
                        : row.status === "draft"
                          ? page.evidence.statusDraft
                          : page.evidence.statusPending}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-8 max-w-3xl rounded-2xl bg-soft p-6 leading-relaxed text-charcoal/80">
          {page.docsNote}
        </p>
      </Section>
    </>
  );
}
