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
    path: "/services/crop-protection",
    title: dict.pages.services.cropProtection.title,
  });
}

export default async function CropProtectionPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const copy = dict.pages.services.cropProtection;
  return (
    <ServiceSubPage
      lang={lang}
      dict={dict}
      serviceSlug="pesticides"
      title={copy.title}
      intro={copy.intro}
      imageKey="greenhouse"
      points={copy.points}
      howTitle={copy.howTitle}
      howText={copy.howText}
    />
  );
}
