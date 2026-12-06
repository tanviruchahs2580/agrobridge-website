import type { Metadata } from "next";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ServiceRequestSection } from "@/components/services/ServiceSubPage";
import { ButtonLink, PageHeader, Section } from "@/components/ui/ui";
import { services } from "@/data/services";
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
    path: "/services/agricultural-inputs",
    title: dict.pages.services.agriculturalInputs.title,
  });
}

export default async function AgriculturalInputsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const inputServices = services.filter((s) => ["seeds", "fertilizers", "pesticides"].includes(s.slug));

  return (
    <>
      <PageHeader
        eyebrow={dict.pages.services.eyebrow}
        title={dict.pages.services.agriculturalInputs.title}
        intro={dict.pages.services.agriculturalInputs.intro}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#request" variant="gold" icon>
            {dict.common.requestService}
          </ButtonLink>
          <ButtonLink href={localizedPath(lang, "/locations")} variant="outlineLight">
            {dict.common.findCentre}
          </ButtonLink>
        </div>
      </PageHeader>
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {inputServices.map((service) => (
            <ServiceCard key={service.slug} service={service} lang={lang} dict={dict} headingLevel={2} />
          ))}
        </div>
      </Section>
      <ServiceRequestSection
        lang={lang}
        dict={dict}
        title={dict.howItWorks.title}
        text={dict.howItWorks.subtitle}
      />
    </>
  );
}
