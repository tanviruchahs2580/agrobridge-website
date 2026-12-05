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
        <p className="mt-8 max-w-3xl rounded-2xl bg-soft p-6 leading-relaxed text-charcoal/80">
          {page.docsNote}
        </p>
      </Section>
    </>
  );
}
