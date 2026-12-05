import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries/bn";
import { localizedPath, type Locale } from "@/i18n/locales";
import { centres } from "@/data/centres";
import {
  emailHref,
  phoneHref,
  siteConfig,
  whatsappHref,
} from "@/config/site";

interface FooterProps {
  lang: Locale;
  dict: Dictionary;
}

export function Footer({ lang, dict }: FooterProps) {
  const year = new Date().getFullYear();
  const linkClass =
    "block py-1.5 text-[15px] text-white/75 transition-colors hover:text-white";

  const exploreLinks: Array<[string, string]> = [
    ["/about", dict.nav.about],
    ["/business-model", dict.nav.businessModel],
    ["/locations", dict.nav.locations],
    ["/technology/agrobridge-app", dict.nav.technology],
    ["/impact", dict.nav.impact],
  ];
  const serviceLinks: Array<[string, string]> = [
    ["/services", dict.nav.services],
    ["/services/agricultural-inputs", dict.pages.services.agriculturalInputs.title],
    ["/services/drone", dict.pages.services.drone.title],
    ["/services/machinery-tools", dict.pages.services.machinery.title],
    ["/farmers", dict.nav.farmers],
  ];
  const companyLinks: Array<[string, string]> = [
    ["/investors", dict.nav.investors],
    ["/partners", dict.nav.partners],
    ["/news", dict.nav.news],
    ["/resources", dict.nav.resources],
    ["/quality-compliance", dict.nav.quality],
  ];

  const column = (
    title: string,
    links: Array<[string, string]>,
  ) => (
    <div>
      <h2 className="text-sm font-bold uppercase tracking-wide text-sage">
        {title}
      </h2>
      <ul className="mt-3">
        {links.map(([path, label]) => (
          <li key={path}>
            <Link href={localizedPath(lang, path)} className={linkClass}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-xl font-bold">
              Agro<span className="text-sage">Bridge</span>
            </p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/75">
              {dict.footer.blurb}
            </p>
            <p className="mt-4 text-sm font-medium text-sage">
              {dict.footer.statusLine}
            </p>
          </div>

          {column(dict.footer.exploreTitle, exploreLinks)}
          {column(dict.footer.servicesTitle, serviceLinks)}
          {column(dict.footer.companyTitle, companyLinks)}
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/15 pt-6 text-[15px]">
          <h2 className="w-full text-sm font-bold uppercase tracking-wide text-sage sm:w-auto">
            {dict.footer.contactTitle}
          </h2>
          {centres.map((centre) => (
            <span key={centre.id} className="text-white/75">
              {lang === "bn" ? centre.nameBn : centre.nameEn} ·{" "}
              {lang === "bn" ? centre.areaBn : centre.areaEn}
            </span>
          ))}
          {phoneHref && siteConfig.phoneDisplay ? (
            <a href={phoneHref} className="text-white/75 hover:text-white">
              {dict.common.callUs}: {siteConfig.phoneDisplay}
            </a>
          ) : null}
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="text-white/75 hover:text-white"
            >
              {dict.common.whatsapp}
            </a>
          ) : null}
          {emailHref && siteConfig.contactEmail ? (
            <a href={emailHref} className="text-white/75 hover:text-white">
              {siteConfig.contactEmail}
            </a>
          ) : null}
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-5 text-sm text-white/60">
          <p>{dict.footer.rights.replace("{year}", String(year))}</p>
          <Link href={localizedPath(lang, "/privacy")} className="hover:text-white">
            {dict.pages.privacy.title}
          </Link>
          <Link href={localizedPath(lang, "/terms")} className="hover:text-white">
            {dict.pages.terms.title}
          </Link>
          <Link
            href={localizedPath(lang, "/accessibility")}
            className="hover:text-white"
          >
            {dict.pages.accessibility.title}
          </Link>
          <p className="w-full text-xs text-white/45 sm:w-auto sm:flex-1 sm:text-right">
            {dict.footer.photoCredit}
          </p>
        </div>
      </div>
    </footer>
  );
}
