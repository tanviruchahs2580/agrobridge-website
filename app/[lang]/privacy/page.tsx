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
    path: "/privacy",
    title: dict.pages.privacy.title,
    description: dict.pages.privacy.intro,
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { dict } = await loadPage(params);
  const page = dict.pages.privacy;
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
