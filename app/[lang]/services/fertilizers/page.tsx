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
    path: "/services/fertilizers",
    title: dict.pages.services.fertilizers.title,
  });
}

export default async function FertilizersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const copy = dict.pages.services.fertilizers;
  return (
    <ServiceSubPage
      lang={lang}
      dict={dict}
      serviceSlug="fertilizers"
      title={copy.title}
      intro={copy.intro}
      imageKey="cropRows"
      points={copy.points}
      howTitle={copy.howTitle}
      howText={copy.howText}
    />
  );
}
