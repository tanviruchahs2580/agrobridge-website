import type { Metadata } from "next";
import { ServiceSubPage } from "@/components/services/ServiceSubPage";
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
    path: "/services/machinery-tools",
    title: dict.pages.services.machinery.title,
  });
}

export default async function MachineryToolsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const copy = dict.pages.services.machinery;
  return (
    <ServiceSubPage
      lang={lang}
      dict={dict}
      serviceSlug="tools-machinery"
      title={copy.title}
      intro={copy.intro}
      imageKey="tractor"
      points={copy.points}
      howTitle={copy.howTitle}
      howText={copy.howText}
    />
  );
}
