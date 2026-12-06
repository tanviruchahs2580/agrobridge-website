import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries/bn";
import { localizedPath, type Locale } from "@/i18n/locales";
import { centres } from "@/data/centres";
import { newsItems } from "@/data/content";
import { emailHref, phoneHref, siteConfig, whatsappHref } from "@/config/site";
import { Icon } from "@/components/ui/icons";
import { containerClass } from "@/components/ui/ui";
import { LogoMark, Wordmark } from "./Logo";

interface FooterProps {
  lang: Locale;
  dict: Dictionary;
}

type FooterLink = [path: string, label: string];

export function Footer({ lang, dict }: FooterProps) {
  const bn = lang === "bn";
  const year = new Date().getFullYear();
  const owner = siteConfig.legalName ?? dict.meta.siteName;
  const linkClass =
    "inline-block py-1.5 text-[15px] text-white/75 transition-colors hover:text-white";

  const companyLinks: FooterLink[] = [
    ["/about", dict.nav.about],
    ["/about/our-story", dict.pages.about.ourStory.eyebrow],
    ["/business-model", dict.nav.businessModel],
    ["/impact", dict.nav.impact],
    ["/quality-compliance", dict.nav.quality],
    // An empty newsroom is a blank slide: link it only once it has content.
    ...(newsItems.length > 0 ? ([["/news", dict.nav.news]] as FooterLink[]) : []),
  ];
  const serviceLinks: FooterLink[] = [
    ["/services", dict.pages.services.title],
    ["/services/agricultural-inputs", dict.pages.services.agriculturalInputs.title],
    ["/services/drone", dict.pages.services.drone.title],
    ["/services/machinery-tools", dict.pages.services.machinery.title],
    ["/technology/agrobridge-app", dict.pages.technology.title],
  ];
  const stakeholderLinks: FooterLink[] = [
    ["/farmers", dict.nav.farmers],
    ["/investors", dict.nav.investorRelations],
    ["/partners", dict.nav.partners],
    ["/resources", dict.nav.resources],
    ["/contact", dict.nav.contact],
  ];

  const column = (title: string, links: FooterLink[]) => (
    <div>
      <h2 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-harvest">{title}</h2>
      <ul className="mt-4 space-y-0.5">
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
    <footer className="surface-dark bg-brand-900 text-white">
      <div className={`${containerClass} py-16`}>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href={localizedPath(lang, "/")} className="inline-flex items-center gap-2.5" aria-label="AgroBridge">
              <LogoMark />
              <Wordmark tone="dark" />
            </Link>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/75">{dict.footer.blurb}</p>
            <ul className="mt-6 space-y-2.5 text-[15px] text-white/80">
              <li className="flex items-center gap-2.5">
                <Icon name="pin" className="h-4 w-4 text-harvest" />
                {dict.common.region}
              </li>
              {phoneHref && siteConfig.phoneDisplay ? (
                <li>
                  <a href={phoneHref} className="flex items-center gap-2.5 hover:text-white">
                    <Icon name="phone" className="h-4 w-4 text-harvest" />
                    {siteConfig.phoneDisplay}
                  </a>
                </li>
              ) : null}
              {whatsappHref ? (
                <li>
                  <a href={whatsappHref} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 hover:text-white">
                    <Icon name="message" className="h-4 w-4 text-harvest" />
                    {dict.common.whatsapp}
                  </a>
                </li>
              ) : null}
              {emailHref && siteConfig.contactEmail ? (
                <li>
                  <a href={emailHref} className="flex items-center gap-2.5 break-all hover:text-white">
                    <Icon name="mail" className="h-4 w-4 shrink-0 text-harvest" />
                    {siteConfig.contactEmail}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {column(dict.footer.companyTitle, companyLinks)}
            {column(dict.footer.servicesTitle, serviceLinks)}
            {column(dict.footer.stakeholdersTitle, stakeholderLinks)}
            <div>
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-harvest">
                {dict.footer.centresTitle}
              </h2>
              <ul className="mt-4 space-y-3">
                {centres.map((centre) => (
                  <li key={centre.id}>
                    <Link href={localizedPath(lang, `/locations/${centre.id}`)} className="group block">
                      <span className="block text-[15px] font-medium text-white/90 group-hover:text-white">
                        {bn ? centre.nameBn : centre.nameEn}
                      </span>
                      <span className="block text-sm text-white/65">{bn ? centre.areaBn : centre.areaEn}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div
          className={`${containerClass} flex flex-col gap-3 py-6 text-sm text-white/65 md:flex-row md:items-center md:justify-between`}
        >
          <p>{dict.footer.rights.replace("{year}", String(year)).replace("{name}", owner)}</p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <li>
              <Link href={localizedPath(lang, "/privacy")} className="hover:text-white">
                {dict.pages.privacy.title}
              </Link>
            </li>
            <li>
              <Link href={localizedPath(lang, "/terms")} className="hover:text-white">
                {dict.pages.terms.title}
              </Link>
            </li>
            <li>
              <Link href={localizedPath(lang, "/accessibility")} className="hover:text-white">
                {dict.pages.accessibility.title}
              </Link>
            </li>
            <li className="text-white/60">
              {dict.footer.photoCredit}{" "}
              <Link
                href={`${localizedPath(lang, "/services")}#photo-credits`}
                className="underline underline-offset-2 hover:text-white"
              >
                {dict.footer.photoCreditsLink}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
