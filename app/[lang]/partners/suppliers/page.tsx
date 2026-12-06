import type { Metadata } from "next";
import { PartnerApplication } from "@/components/sections/PartnerApplication";
import { PageHeader } from "@/components/ui/ui";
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
    path: "/partners/suppliers",
    title: dict.pages.partners.suppliers.title,
    description: dict.pages.partners.suppliers.intro,
  });
}

export default async function SuppliersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const copy = dict.pages.partners.suppliers;
  return (
    <>
      <PageHeader eyebrow={dict.pages.partners.eyebrow} title={copy.title} intro={copy.intro} />
      <PartnerApplication lang={lang} dict={dict} title={dict.pages.partners.formTitle} />
    </>
  );
}
