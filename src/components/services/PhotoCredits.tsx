import type { Dictionary } from "@/i18n/dictionaries/bn";
import { servicePhotos, type PhotoCredit } from "@/data/service-photos";
import { services } from "@/data/services";
import type { Locale } from "@/i18n/locales";

const linkClass = "underline decoration-charcoal/30 underline-offset-2 hover:text-forest hover:decoration-forest";

/** "Photo: Author, CC BY-SA 4.0" — author links to the source file page. */
export function PhotoCreditLine({ credit, label }: { credit: PhotoCredit; label: string }) {
  return (
    <>
      {label}:{" "}
      <a href={credit.sourceUrl} className={linkClass}>
        {credit.author}
      </a>
      ,{" "}
      {credit.licenseUrl ? (
        <a href={credit.licenseUrl} rel="license" className={linkClass}>
          {credit.license}
        </a>
      ) : (
        credit.license
      )}
    </>
  );
}

/**
 * Attribution for every service photo, rendered once on /services
 * (#photo-credits). The footer links here, so cards elsewhere on the site
 * stay clean while every licence's attribution requirement is met.
 */
export function PhotoCreditsList({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const bn = lang === "bn";
  const page = dict.pages.services;
  const rows = services.flatMap((service) => {
    const photo = servicePhotos[service.slug];
    return photo ? [{ service, photo }] : [];
  });
  if (rows.length === 0) return null;
  return (
    <section id="photo-credits" aria-labelledby="photo-credits-title" className="border-t border-line bg-white">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">
        <h2 id="photo-credits-title" className="text-sm font-bold text-charcoal">
          {page.photoCreditsTitle}
        </h2>
        <p className="mt-2 max-w-3xl text-xs leading-relaxed text-charcoal/70">{page.photoCreditsNote}</p>
        <ul className="mt-4 grid gap-x-8 gap-y-2 text-xs leading-relaxed text-charcoal/70 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map(({ service, photo }) => (
            <li key={service.slug}>
              <span className="font-semibold text-charcoal/80">{bn ? service.titleBn : service.titleEn}</span>
              {" — "}
              <PhotoCreditLine credit={photo.credit} label={dict.common.photoBy} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
