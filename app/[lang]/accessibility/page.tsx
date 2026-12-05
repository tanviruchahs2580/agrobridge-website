import type { Metadata } from "next";
import { PageHeader, Section, containerClass } from "@/components/ui/ui";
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
    path: "/accessibility",
    title: dict.pages.accessibility.title,
  });
}

export default async function AccessibilityPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { dict } = await loadPage(params);
  const page = dict.pages.accessibility;

  return (
    <>
      <PageHeader title={page.title} intro={page.intro} />
      <Section>
        <div className={`${containerClass} max-w-3xl space-y-10 px-0`}>
          {page.sections.map((section) => (
            <article key={section.title}>
              <h2 className="text-xl font-bold text-charcoal">{section.title}</h2>
              <p className="mt-2.5 leading-relaxed text-charcoal/80">
                {section.text}
              </p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
