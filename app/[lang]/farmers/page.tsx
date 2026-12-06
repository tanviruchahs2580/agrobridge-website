import type { Metadata } from "next";
import { LeadForm } from "@/components/forms/LeadForm";
import { FormLayout } from "@/components/sections/FormLayout";
import { Icon, type IconName } from "@/components/ui/icons";
import {
  ButtonLink,
  CheckList,
  FeatureCard,
  NumberedSteps,
  PageHeader,
  Section,
  SectionHeading,
  TextLink,
} from "@/components/ui/ui";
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
    path: "/farmers",
    title: dict.pages.farmers.title,
    description: dict.pages.farmers.intro,
  });
}

const RIGHTS_ICONS: IconName[] = ["document", "clipboard", "message", "shield"];

export default async function FarmersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const page = dict.pages.farmers;
  const bn = lang === "bn";
  const centreOptions = centres.map((c) => ({ id: c.id, label: bn ? c.nameBn : c.nameEn }));

  return (
    <>
      <PageHeader eyebrow={page.eyebrow} title={page.title} intro={page.intro}>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#register" variant="gold" icon>
            {dict.common.registerFarmer}
          </ButtonLink>
          <ButtonLink href={localizedPath(lang, "/services")} variant="outlineLight">
            {dict.common.getService}
          </ButtonLink>
        </div>
      </PageHeader>

      <Section>
        <NumberedSteps lang={lang} steps={page.steps} columns={3} headingLevel={2} />
        <div className="mt-8">
          <TextLink href={localizedPath(lang, "/farmers/how-it-works")}>{page.howItWorksPage.title}</TextLink>
        </div>
      </Section>

      <Section tone="soft" labelledBy="help-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading id="help-title" title={page.helpTitle} />
            <CheckList items={page.helpItems} className="mt-8" />
          </div>
          <div className="self-start rounded-2xl border-l-4 border-harvest bg-white p-7 sm:p-8">
            <Icon name="message" className="h-6 w-6 text-harvest-ink" />
            <h2 className="mt-4 text-xl font-bold text-charcoal">{page.complaintTitle}</h2>
            <p className="mt-3 leading-relaxed text-charcoal/80">{page.complaintText}</p>
            <div className="mt-6">
              <TextLink href={localizedPath(lang, "/contact")}>{dict.common.contactUs}</TextLink>
            </div>
          </div>
        </div>
      </Section>

      <Section labelledBy="rights-title">
        <SectionHeading id="rights-title" eyebrow={page.rights.eyebrow} title={page.rights.title} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {page.rights.items.map((item, index) => (
            <FeatureCard key={item.title} icon={RIGHTS_ICONS[index] ?? "shield"} title={item.title} text={item.text} />
          ))}
        </div>
      </Section>

      <FormLayout id="register" eyebrow={dict.common.registerFarmer} title={page.registrationTitle} lead={page.registrationNote}>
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
