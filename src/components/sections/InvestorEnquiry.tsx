import type { Dictionary } from "@/i18n/dictionaries/bn";
import { LeadForm } from "@/components/forms/LeadForm";
import { Icon } from "@/components/ui/icons";
import { siteConfig } from "@/config/site";
import { centres } from "@/data/centres";
import type { Locale } from "@/i18n/locales";
import { FormLayout } from "./FormLayout";

/** Investor enquiry: what happens next (left) and the locked form (right). */
export function InvestorEnquiry({ lang, dict, id = "enquiry" }: { lang: Locale; dict: Dictionary; id?: string }) {
  const page = dict.pages.investors;
  const bn = lang === "bn";
  const centreOptions = centres.map((c) => ({ id: c.id, label: bn ? c.nameBn : c.nameEn }));
  return (
    <FormLayout
      id={id}
      eyebrow={page.enquiry.eyebrow}
      title={page.enquiry.title}
      lead={page.enquiry.lead}
      aside={
        <p className="flex items-start gap-3 rounded-xl border border-line bg-white p-5 text-[15px] leading-relaxed text-charcoal/80">
          <Icon name="lock" className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
          {page.enquiry.confidentiality}
        </p>
      }
    >
      <LeadForm
        labels={dict.forms}
        common={dict.common}
        defaultType="investor"
        lockType="investor"
        phoneDisplay={siteConfig.phoneDisplay}
        centreOptions={centreOptions}
      />
    </FormLayout>
  );
}
