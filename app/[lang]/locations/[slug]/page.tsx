import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader, Section } from "@/components/ui/ui";
import { centres } from "@/data/centres";
import { localizedPath } from "@/i18n/locales";
import { loadPage, pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return centres.map((centre) => ({ slug: centre.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, dict } = await loadPage(params);
  const { slug } = await params;
  const centre = centres.find((c) => c.id === slug);
  if (!centre) notFound();
  return pageMetadata({
    lang,
    dict,
    path: `/locations/${slug}`,
    title: lang === "bn" ? centre.nameBn : centre.nameEn,
  });
}

export default async function CentreProfilePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const { slug } = await params;
  const centre = centres.find((c) => c.id === slug);
  if (!centre) notFound();
  const bn = lang === "bn";
  const page = dict.pages.locations;

  return (
    <>
      <PageHeader
        title={bn ? centre.nameBn : centre.nameEn}
        intro={bn ? centre.areaBn : centre.areaEn}
      />
      <Section>
        <div className="max-w-3xl">
          {centre.verificationStatus === "pending" ? (
            <p className="rounded-2xl border border-sage bg-sage/15 px-5 py-4 leading-relaxed text-charcoal/85">
              {page.pendingNote}
            </p>
          ) : null}

          <dl className="mt-6 space-y-1.5 text-[15px] text-charcoal/75">
            <div className="flex gap-2">
              <dt className="font-semibold text-charcoal">{page.statusOperating}:</dt>
              <dd>{page.statusOperating}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-charcoal">{dict.common.lastUpdated}:</dt>
              <dd>{page.lastVerifiedPending}</dd>
            </div>
          </dl>

          <p className="mt-8 leading-relaxed text-charcoal/75">
            {page.bothCentresNote}
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/75">
            {page.coverageText}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={localizedPath(lang, "/locations")}
              className="inline-flex min-h-12 items-center px-2 font-semibold text-forest underline-offset-4 hover:underline"
            >
              {page.title}
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
