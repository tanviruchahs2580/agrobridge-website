import Image from "next/image";
import type { Metadata } from "next";
import { PageHeader, Section, containerClass } from "@/components/ui/ui";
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
    path: "/about",
    title: dict.pages.about.title,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const page = dict.pages.about;
  const bn = lang === "bn";

  return (
    <>
      <PageHeader title={page.title} intro={page.intro} />
      <Section>
        <div className="relative h-64 overflow-hidden rounded-3xl sm:h-80">
          <Image
            src={images.fieldWork.src}
            alt={bn ? images.fieldWork.altBn : images.fieldWork.altEn}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-charcoal/10 p-7 sm:p-8">
            <h2 className="text-xl font-bold text-forest">{page.visionTitle}</h2>
            <p className="mt-3 text-lg leading-relaxed text-charcoal/85">
              {page.vision}
            </p>
          </article>
          <article className="rounded-3xl border border-charcoal/10 p-7 sm:p-8">
            <h2 className="text-xl font-bold text-forest">{page.missionTitle}</h2>
            <p className="mt-3 text-lg leading-relaxed text-charcoal/85">
              {page.mission}
            </p>
          </article>
        </div>

        <h2 className="mt-14 text-2xl font-bold text-charcoal sm:text-3xl">
          {page.philosophyTitle}
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {page.philosophy.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl bg-soft p-6"
            >
              <h3 className="font-bold text-charcoal">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-charcoal/75">{item.text}</p>
            </article>
          ))}
        </div>

        <article className="mt-12 rounded-3xl border border-dashed border-charcoal/25 bg-soft p-7 sm:p-9">
          <h2 className="text-xl font-bold text-charcoal">{page.leadership.title}</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-charcoal/80">
            {page.leadership.text}
          </p>
        </article>

        <div className={`${containerClass} px-0 pt-14`}>
          <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
            {page.positioningTitle}
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-charcoal/80">
            {page.positioning}
          </p>

          <div className="mt-10 rounded-3xl bg-soft p-7 sm:p-9">
            <h2 className="text-xl font-bold text-charcoal">{page.maturityTitle}</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-charcoal/80">
              {page.maturity}
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
