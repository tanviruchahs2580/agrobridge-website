import { PageHeader, Section } from "@/components/ui/ui";

/**
 * Long-form policy layout (privacy, terms, accessibility): numbered,
 * anchor-linked sections with an "On this page" index on wide screens.
 */
export function LegalPage({
  title,
  intro,
  eyebrow,
  tocLabel,
  sections,
}: {
  title: string;
  intro: string;
  eyebrow?: string;
  tocLabel: string;
  sections: Array<{ title: string; text: string }>;
}) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} intro={intro} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <nav aria-label={tocLabel} className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-28 rounded-2xl border border-line bg-soft p-6">
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-harvest-ink">{tocLabel}</p>
              <ol className="mt-4 space-y-2.5">
                {sections.map((section, index) => (
                  <li key={section.title}>
                    <a href={`#section-${index + 1}`} className="text-[15px] font-medium text-charcoal/80 hover:text-forest">
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
          <div className="space-y-12 lg:col-span-8">
            {sections.map((section, index) => (
              <section key={section.title} id={`section-${index + 1}`}>
                <h2 className="text-2xl font-bold text-charcoal">{section.title}</h2>
                <p className="mt-4 max-w-[68ch] text-lg leading-[1.8] text-charcoal/80">{section.text}</p>
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
