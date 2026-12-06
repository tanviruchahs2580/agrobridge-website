import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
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
    path: "/terms",
    title: dict.pages.terms.title,
    description: dict.pages.terms.intro,
  });
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { dict } = await loadPage(params);
  const page = dict.pages.terms;
  return (
    <LegalPage
      eyebrow={dict.meta.siteName}
      title={page.title}
      intro={page.intro}
      tocLabel={dict.common.onThisPage}
      sections={page.sections}
    />
  );
}
