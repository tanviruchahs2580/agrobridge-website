import type { Metadata } from "next";
import {
  PageHeader,
  PrimaryLink,
  Section,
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
    path: "/about/compliance",
    title: dict.pages.about.aboutCompliance.title,
  });
}

export default async function AboutCompliancePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const compliance = dict.pages.compliance;

  return (
    <>
      <PageHeader
        title={dict.pages.about.aboutCompliance.title}
        intro={dict.pages.about.aboutCompliance.intro}
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {compliance.items.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-charcoal/10 p-7"
            >
              <h2 className="text-lg font-bold text-charcoal">{item.title}</h2>
              <p className="mt-2.5 leading-relaxed text-charcoal/80">{item.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-10">
          <PrimaryLink href={localizedPath(lang, "/quality-compliance")}>
            {compliance.title}
          </PrimaryLink>
        </div>
      </Section>
    </>
  );
}
