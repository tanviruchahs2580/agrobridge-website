import type { Metadata } from "next";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { PhotoCreditsList } from "@/components/services/PhotoCredits";
import { ServiceCard } from "@/components/services/ServiceCard";
import { Icon } from "@/components/ui/icons";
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
    path: "/services",
    title: dict.pages.services.title,
    description: dict.pages.services.intro,
  });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);

  return (
    <>
      <PageHeader eyebrow={dict.pages.services.eyebrow} title={dict.pages.services.title} intro={dict.pages.services.intro}>
        <ButtonLink href={localizedPath(lang, "/locations")} variant="gold" icon>
          {dict.common.findCentre}
        </ButtonLink>
      </PageHeader>
      <Section tone="soft">
        <p className="flex max-w-4xl items-start gap-3 rounded-xl border border-line bg-white px-5 py-4 text-sm leading-relaxed text-charcoal/75">
          <Icon name="document" className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
          {dict.pages.services.statusNote}
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} lang={lang} dict={dict} headingLevel={2} />
          ))}
        </div>
      </Section>
      <ClosingCta lang={lang} dict={dict} />
      <PhotoCreditsList lang={lang} dict={dict} />
    </>
  );
}
