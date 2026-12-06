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
    path: "/investors/request-information",
    title: dict.pages.investors.requestInfo.title,
  });
}

export default async function InvestorRequestPage({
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
        title={dict.pages.investors.requestInfo.title}
        intro={dict.pages.investors.requestInfo.intro}
      />
      <Section>
        <div className={`${containerClass} max-w-3xl px-0`}>
          <LeadForm
            labels={dict.forms}
            common={dict.common}
            defaultType="investor" lockType="investor" phoneDisplay={siteConfig.phoneDisplay}
            centreOptions={centreOptions}
          />
        </div>
      </Section>
    </>
  );
}
