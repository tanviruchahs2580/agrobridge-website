import type { Metadata } from "next";
import { InvestorEnquiry } from "@/components/sections/InvestorEnquiry";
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
    path: "/investors/request-information",
    title: dict.pages.investors.requestInfo.title,
    description: dict.pages.investors.requestInfo.intro,
  });
}

export default async function InvestorRequestPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  return (
    <>
      <PageHeader
        eyebrow={dict.nav.investorRelations}
        title={dict.pages.investors.requestInfo.title}
        intro={dict.pages.investors.requestInfo.intro}
      />
      <InvestorEnquiry lang={lang} dict={dict} />
    </>
  );
}
