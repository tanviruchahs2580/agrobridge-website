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
    path: "/accessibility",
    title: dict.pages.accessibility.title,
    description: dict.pages.accessibility.intro,
  });
}

export default async function AccessibilityPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { dict } = await loadPage(params);
  const page = dict.pages.accessibility;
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
