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
    path: "/services/seeds",
    title: dict.pages.services.seeds.title,
  });
}

export default async function SeedsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const copy = dict.pages.services.seeds;
  return (
    <ServiceSubPage
      lang={lang}
      dict={dict}
      serviceSlug="seeds"
      title={copy.title}
      intro={copy.intro}
      imageKey="planting"
      points={copy.points}
      howTitle={copy.howTitle}
      howText={copy.howText}
    />
  );
}
