import Link from "next/link";
import type { Metadata } from "next";
import { LeadForm } from "@/components/forms/LeadForm";
import { PageHeader, Section, containerClass } from "@/components/ui/ui";
import { centres } from "@/data/centres";
import { siteConfig } from "@/config/site";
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
  const centreOptions = centres.map((c) => ({
    id: c.id,
    label: bn ? c.nameBn : c.nameEn,
  }));

  return (
    <>
      <PageHeader title={page.title} intro={page.intro} />
      <Section>
        <p className="max-w-3xl rounded-2xl border border-sage bg-sage/15 px-5 py-4 leading-relaxed text-charcoal/85">
          {page.notice}
        </p>
        <div className={`${containerClass} max-w-3xl px-0 pt-10`}>
          <LeadForm
            labels={dict.forms}
            common={dict.common}
            defaultType="farmer" lockType="farmer" phoneDisplay={siteConfig.phoneDisplay}
            centreOptions={centreOptions}
          />
          <Link
            href={localizedPath(lang, "/farmers/how-it-works")}
            className="mt-8 inline-block font-semibold text-forest underline-offset-4 hover:underline"
          >
            {dict.pages.farmers.howItWorksPage.title}
          </Link>
        </div>
      </Section>
    </>
  );
}
