"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/bn";
import { localizedPath, type Locale } from "@/i18n/locales";
import { Icon } from "@/components/ui/icons";
import { LanguageSwitch } from "./LanguageSwitch";
import { LogoMark, Wordmark } from "./Logo";

interface HeaderProps {
  lang: Locale;
  nav: Dictionary["nav"];
  langLabels: Dictionary["lang"];
  ctaLabel: string;
  regionLabel: string;
  phoneDisplay: string | null;
  phoneHref: string | null;
  emailDisplay: string | null;
  emailHref: string | null;
}

type NavLink = { path: string; label: string };

/**
 * Two-tier corporate header.
 * - Utility bar (md+, scrolls away): region, official contacts when
 *   configured, investor/partner/knowledge links, language switch.
 * - Main bar (sticky): logo, primary navigation (xl+), Contact CTA and
 *   the menu toggle below xl.
 * Contacts render only when configured — never a placeholder.
 */
export function Header({
  lang,
  nav,
  langLabels,
  ctaLabel,
  regionLabel,
  phoneDisplay,
  phoneHref,
  emailDisplay,
  emailHref,
}: HeaderProps) {
  const pathname = usePathname() ?? `/${lang}`;
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu whenever the route changes (render-time adjustment).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  // Escape closes the menu and returns focus to the toggle.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const primaryLinks: NavLink[] = [
    { path: "/about", label: nav.about },
    { path: "/services", label: nav.services },
    { path: "/farmers", label: nav.farmers },
    { path: "/locations", label: nav.locations },
    { path: "/technology/agrobridge-app", label: nav.technology },
    { path: "/impact", label: nav.impact },
    { path: "/investors", label: nav.investors },
  ];

  // Investors already sits in the primary nav; the utility bar carries the
  // due-diligence and stakeholder pages that would otherwise be footer-only.
  const utilityLinks: NavLink[] = [
    { path: "/quality-compliance", label: nav.quality },
    { path: "/partners", label: nav.partners },
    { path: "/resources", label: nav.resources },
  ];

  const menuGroups: NavLink[][] = [
    [
      { path: "/", label: nav.home },
      { path: "/about", label: nav.about },
      { path: "/business-model", label: nav.businessModel },
      { path: "/services", label: nav.services },
      { path: "/farmers", label: nav.farmers },
      { path: "/locations", label: nav.locations },
      { path: "/technology/agrobridge-app", label: nav.technology },
    ],
    [
      { path: "/impact", label: nav.impact },
      { path: "/investors", label: nav.investorRelations },
      { path: "/partners", label: nav.partners },
      { path: "/resources", label: nav.resources },
      { path: "/quality-compliance", label: nav.quality },
      { path: "/contact", label: nav.contact },
    ],
  ];

  const isActive = (path: string) => {
    const target = localizedPath(lang, path);
    if (path === "/") return pathname === target;
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  // One banner landmark holds both bars. On md+ the header sticks at
  // -2.5rem, so the 40px utility bar scrolls away and only the main bar
  // stays pinned (same visible height as before, so anchors and the
  // section nav offsets are unchanged).
  return (
    <header className="sticky top-0 z-40 md:-top-10">
      <div className="surface-dark hidden bg-brand-900 text-white md:block">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between gap-6 px-5 text-[13px] sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-5 text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="pin" className="h-3.5 w-3.5 text-harvest" />
              {regionLabel}
            </span>
            {phoneHref && phoneDisplay ? (
              <a
                href={phoneHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Icon name="phone" className="h-3.5 w-3.5 text-harvest" />
                {phoneDisplay}
              </a>
            ) : null}
            {emailHref && emailDisplay ? (
              <a
                href={emailHref}
                className="hidden items-center gap-1.5 transition-colors hover:text-white lg:inline-flex"
              >
                <Icon name="mail" className="h-3.5 w-3.5 text-harvest" />
                {emailDisplay}
              </a>
            ) : null}
          </div>
          <div className="flex shrink-0 items-center gap-5">
            <nav aria-label={nav.utilityAriaLabel} className="hidden lg:block">
              <ul className="flex items-center gap-5">
                {utilityLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      href={localizedPath(lang, link.path)}
                      aria-current={isActive(link.path) ? "page" : undefined}
                      className="font-medium text-white/80 transition-colors hover:text-white aria-[current=page]:text-harvest"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <LanguageSwitch lang={lang} labels={langLabels} tone="dark" />
          </div>
        </div>
      </div>

      <div className="border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-5 sm:px-6 lg:h-[72px] lg:px-8">
          <Link
            href={localizedPath(lang, "/")}
            className="flex shrink-0 items-center gap-2.5 rounded-lg"
            aria-label="AgroBridge"
          >
            <LogoMark />
            <Wordmark />
          </Link>

          <nav aria-label={nav.primaryAriaLabel} className="ml-auto hidden h-full xl:block">
            <ul className="flex h-full items-stretch">
              {primaryLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <li key={link.path} className="flex">
                    <Link
                      href={localizedPath(lang, link.path)}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex items-center whitespace-nowrap px-3 text-[15px] font-medium transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:rounded-t-full after:transition-colors ${
                        active
                          ? "text-forest after:bg-forest"
                          : "text-charcoal/80 after:bg-transparent hover:text-forest hover:after:bg-forest/25"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2 xl:ml-4">
            <Link
              href={localizedPath(lang, "/contact")}
              className="hidden min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-forest px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-forest-dark sm:inline-flex"
            >
              {ctaLabel}
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? nav.menuClose : nav.menuOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-charcoal transition-colors hover:bg-soft xl:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div
            id="site-menu"
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white xl:hidden"
          >
            <nav aria-label={nav.primaryAriaLabel} className="mx-auto max-w-7xl px-5 py-5 sm:px-6 lg:px-8">
              <div className="grid gap-x-6 sm:grid-cols-2">
                {menuGroups.map((group, index) => (
                  <ul key={index} className="grid gap-1">
                    {group.map((link) => {
                      const active = isActive(link.path);
                      return (
                        <li key={link.path}>
                          <Link
                            href={localizedPath(lang, link.path)}
                            aria-current={active ? "page" : undefined}
                            className={`flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-medium transition-colors ${
                              active
                                ? "bg-brand-100 font-semibold text-forest-dark"
                                : "text-charcoal hover:bg-soft"
                            }`}
                          >
                            {link.label}
                            <Icon name="arrowRight" className="h-4 w-4 text-charcoal/40" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                <LanguageSwitch lang={lang} labels={langLabels} />
                {phoneHref && phoneDisplay ? (
                  <a href={phoneHref} className="inline-flex items-center gap-2 font-semibold text-forest">
                    <Icon name="phone" className="h-4 w-4" />
                    {phoneDisplay}
                  </a>
                ) : null}
              </div>
              <Link
                href={localizedPath(lang, "/contact")}
                className="mt-5 flex min-h-12 items-center justify-center rounded-full bg-forest px-5 py-2.5 font-semibold text-white sm:hidden"
              >
                {ctaLabel}
              </Link>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
