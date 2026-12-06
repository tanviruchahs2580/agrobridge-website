import type { Metadata } from "next";
import { LeadForm } from "@/components/forms/LeadForm";
import { FormLayout } from "@/components/sections/FormLayout";
import { Icon } from "@/components/ui/icons";
import { PageHeader, TextLink } from "@/components/ui/ui";
import { siteConfig } from "@/config/site";
import { centres } from "@/data/centres";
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
    path: "/farmers/register",
    title: dict.pages.farmers.registerPage.title,
    description: dict.pages.farmers.registerPage.intro,
  });
}

export default async function FarmerRegisterPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const page = dict.pages.farmers.registerPage;
  const bn = lang === "bn";
  const centreOptions = centres.map((c) => ({ id: c.id, label: bn ? c.nameBn : c.nameEn }));

  return (
    <>
      <PageHeader eyebrow={dict.pages.farmers.eyebrow} title={page.title} intro={page.intro} />
      <FormLayout
        id="register"
        eyebrow={dict.common.registerFarmer}
        title={dict.pages.farmers.registrationTitle}
        lead={dict.pages.farmers.registrationNote}
        aside={
          <div className="space-y-6">
            <p className="flex items-start gap-3 rounded-xl border border-line bg-white p-5 text-[15px] leading-relaxed text-charcoal/80">
              <Icon name="clipboard" className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
              {page.notice}
            </p>
            <TextLink href={localizedPath(lang, "/farmers/how-it-works")}>
              {dict.pages.farmers.howItWorksPage.title}
            </TextLink>
          </div>
        }
      >
        <LeadForm
          labels={dict.forms}
          common={dict.common}
          defaultType="farmer"
          lockType="farmer"
          phoneDisplay={siteConfig.phoneDisplay}
          centreOptions={centreOptions}
        />
      </FormLayout>
    </>
  );
}
