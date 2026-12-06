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
    path: "/services/drone",
    title: dict.pages.services.drone.title,
  });
}

export default async function DroneServicePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const copy = dict.pages.services.drone;
  return (
    <ServiceSubPage
      lang={lang}
      dict={dict}
      serviceSlug="drone-services"
      title={copy.title}
      intro={copy.intro}
      imageKey="droneSky"
      points={copy.points}
      howTitle={copy.howTitle}
      howText={copy.howText}
    />
  );
}
