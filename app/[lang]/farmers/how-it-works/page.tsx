import type { Metadata } from "next";
import { Icon } from "@/components/ui/icons";
import { ButtonLink, NumberedSteps, PageHeader, Section } from "@/components/ui/ui";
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
    path: "/farmers/how-it-works",
    title: dict.pages.farmers.howItWorksPage.title,
    description: dict.pages.farmers.howItWorksPage.intro,
  });
}

export default async function HowItWorksPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);

  return (
    <>
      <PageHeader
        eyebrow={dict.pages.farmers.eyebrow}
        title={dict.pages.farmers.howItWorksPage.title}
        intro={dict.pages.farmers.howItWorksPage.intro}
      />
      <Section>
        <NumberedSteps lang={lang} steps={dict.howItWorks.steps} headingLevel={2} />
        <p className="mt-8 flex max-w-4xl items-start gap-3 rounded-xl border border-line bg-soft px-5 py-4 leading-relaxed text-charcoal/80">
          <Icon name="clipboard" className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
          {dict.howItWorks.subtitle}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={localizedPath(lang, "/farmers/register")} icon>
            {dict.common.registerFarmer}
          </ButtonLink>
          <ButtonLink href={localizedPath(lang, "/services")} variant="secondary">
            {dict.common.getService}
          </ButtonLink>
          <ButtonLink href={localizedPath(lang, "/locations")} variant="secondary">
            {dict.common.findCentre}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
