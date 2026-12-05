import Image from "next/image";
import type { Metadata } from "next";
import { PrimaryLink, PageHeader, Section } from "@/components/ui/ui";
import { siteConfig } from "@/config/site";
import { images } from "@/data/images";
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
    path: "/technology/agrobridge-app",
    title: dict.pages.technology.title,
  });
}

export default async function TechnologyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const page = dict.pages.technology;
  const bn = lang === "bn";

  return (
    <>
      <PageHeader title={page.title} intro={page.intro} />
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative h-72 overflow-hidden rounded-3xl sm:h-96">
            <Image
              src={images.farmerTech.src}
              alt={bn ? images.farmerTech.altBn : images.farmerTech.altEn}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-charcoal">{page.availableTitle}</h2>
            <div className="mt-5 space-y-4">
              {page.availableItems.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-charcoal/10 p-5"
                >
                  <h3 className="font-bold text-charcoal">{item.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-charcoal/75">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 rounded-3xl bg-soft p-7 sm:p-9">
          <h2 className="text-xl font-bold text-charcoal">{page.roadmapTitle}</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-charcoal/80">
            {page.roadmapText}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {page.roadmapItems.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 bg-white px-4 py-2 text-sm font-medium text-charcoal/80"
              >
                {item}
                <span className="text-xs font-semibold text-charcoal/50">
                  {dict.common.comingSoon}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-charcoal/10 p-7">
            <h2 className="text-xl font-bold text-charcoal">
              {page.downloadTitle}
            </h2>
            <p className="mt-3 leading-relaxed text-charcoal/75">
              {page.downloadText}
            </p>
            {siteConfig.androidAppUrl ? (
              <div className="mt-5">
                <PrimaryLink href={siteConfig.androidAppUrl}>
                  {page.downloadCta}
                </PrimaryLink>
              </div>
            ) : null}
          </article>
          <article className="rounded-3xl border border-charcoal/10 p-7">
            <h2 className="text-xl font-bold text-charcoal">
              {page.integrationTitle}
            </h2>
            <p className="mt-3 leading-relaxed text-charcoal/75">
              {page.integrationText}
            </p>
          </article>
        </div>
      </Section>
    </>
  );
}
