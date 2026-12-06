import type { Dictionary } from "@/i18n/dictionaries/bn";
import { LeadForm } from "@/components/forms/LeadForm";
import { CheckList } from "@/components/ui/ui";
import { siteConfig } from "@/config/site";
import { centres } from "@/data/centres";
import type { Locale } from "@/i18n/locales";
import { FormLayout } from "./FormLayout";

/** Partnership application: why partner (left) and the locked form (right). */
export function PartnerApplication({
  lang,
  dict,
  title,
  lead,
}: {
  lang: Locale;
  dict: Dictionary;
  title: string;
  lead?: string;
}) {
  const page = dict.pages.partners;
  const bn = lang === "bn";
  const centreOptions = centres.map((c) => ({ id: c.id, label: bn ? c.nameBn : c.nameEn }));
  return (
    <FormLayout
      id="apply"
      eyebrow={page.eyebrow}
      title={title}
      lead={lead}
      aside={
        <div className="rounded-2xl border border-line bg-white p-6">
          <h3 className="font-bold text-charcoal">{page.whyTitle}</h3>
          <CheckList items={page.why} className="mt-5" />
        </div>
      }
    >
      <LeadForm
        labels={dict.forms}
        common={dict.common}
        defaultType="partner"
        lockType="partner"
        phoneDisplay={siteConfig.phoneDisplay}
        centreOptions={centreOptions}
      />
    </FormLayout>
  );
}
