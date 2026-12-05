import type { Metadata } from "next";
import {
  PageHeader,
  PrimaryLink,
  Section,
  SecondaryLink,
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
    path: "/farmers/how-it-works",
    title: dict.pages.farmers.howItWorksPage.title,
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
        title={dict.pages.farmers.howItWorksPage.title}
        intro={dict.pages.farmers.howItWorksPage.intro}
      />
      <Section>
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {dict.howItWorks.steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-charcoal/10 p-6"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-base font-bold text-white"
              >
                {index + 1}
              </span>
              <h2 className="mt-4 text-lg font-bold text-charcoal">{step.title}</h2>
              <p className="mt-2 leading-relaxed text-charcoal/75">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl rounded-2xl bg-soft p-6 leading-relaxed text-charcoal/80">
          {dict.howItWorks.subtitle}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <PrimaryLink href={localizedPath(lang, "/farmers/register")}>
            {dict.common.registerFarmer}
          </PrimaryLink>
          <SecondaryLink href={localizedPath(lang, "/locations")}>
            {dict.common.findCentre}
          </SecondaryLink>
        </div>
      </Section>
    </>
  );
}
