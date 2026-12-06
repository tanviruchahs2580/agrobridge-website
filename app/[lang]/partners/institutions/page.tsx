import type { Metadata } from "next";
import { LeadForm } from "@/components/forms/LeadForm";
import { PageHeader, Section, containerClass } from "@/components/ui/ui";
import { centres } from "@/data/centres";
import { siteConfig } from "@/config/site";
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
    path: "/partners/institutions",
    title: dict.pages.partners.institutions.title,
  });
}

export default async function InstitutionsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const bn = lang === "bn";
  const centreOptions = centres.map((c) => ({
    id: c.id,
    label: bn ? c.nameBn : c.nameEn,
  }));

  return (
    <>
      <PageHeader
        title={dict.pages.partners.institutions.title}
        intro={dict.pages.partners.institutions.intro}
      />
      <Section>
        <div className={`${containerClass} max-w-3xl px-0`}>
          <LeadForm
            labels={dict.forms}
            common={dict.common}
            defaultType="partner" lockType="partner" phoneDisplay={siteConfig.phoneDisplay}
            centreOptions={centreOptions}
          />
        </div>
      </Section>
    </>
  );
}
