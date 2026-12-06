import type { Metadata } from "next";
import { LeadForm } from "@/components/forms/LeadForm";
import { ServiceCard } from "@/components/services/ServiceCard";
import { PageHeader, Section, containerClass } from "@/components/ui/ui";
import { centres } from "@/data/centres";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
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
  const bn = lang === "bn";
  const inputServices = services.filter((s) =>
    ["seeds", "fertilizers", "pesticides"].includes(s.slug),
  );
  const centreOptions = centres.map((c) => ({
    id: c.id,
    label: bn ? c.nameBn : c.nameEn,
  }));

  return (
    <>
      <PageHeader
        title={dict.pages.services.agriculturalInputs.title}
        intro={dict.pages.services.agriculturalInputs.intro}
      />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {inputServices.map((service) => (
            <ServiceCard key={service.slug} service={service} lang={lang} dict={dict} />
          ))}
        </div>
      </Section>

      <section id="request" className="scroll-mt-24 border-t border-charcoal/10">
        <div className={`${containerClass} max-w-3xl py-14 sm:py-20`}>
          <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
            {dict.common.requestService}
          </h2>
          <div className="mt-8">
            <LeadForm
              labels={dict.forms}
              common={dict.common}
              defaultType="service" lockType="service" phoneDisplay={siteConfig.phoneDisplay}
              centreOptions={centreOptions}
            />
          </div>
        </div>
      </section>
    </>
  );
}
