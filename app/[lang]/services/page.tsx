import type { Metadata } from "next";
import { ServiceCard } from "@/components/services/ServiceCard";
import { PageHeader, Section } from "@/components/ui/ui";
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
    path: "/services",
    title: dict.pages.services.title,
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
      <PageHeader
        title={dict.pages.services.title}
        intro={dict.pages.services.intro}
      />
      <Section>
        <p className="max-w-3xl text-sm leading-relaxed text-charcoal/60">
          {dict.pages.services.statusNote}
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} lang={lang} dict={dict} />
          ))}
        </div>
      </Section>
    </>
  );
}
