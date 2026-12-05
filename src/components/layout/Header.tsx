"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/bn";
import { localizedPath, type Locale } from "@/i18n/locales";
import { LanguageSwitch } from "./LanguageSwitch";

interface HeaderProps {
  lang: Locale;
  nav: Dictionary["nav"];
  langLabels: Dictionary["lang"];
  registerLabel: string;
}

function LogoMark() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-9 w-9 shrink-0"
      role="img"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="9" fill="#166534" />
      <path
        d="M6 26c5-9 9-13 14-13s9 4 14 13"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M20 13c0-3 1.5-5 4-6"
        fill="none"
        stroke="#a3b18a"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="20" cy="26" r="2.2" fill="#ffffff" />
    </svg>
  );
}

export function Header({ lang, nav, langLabels, registerLabel }: HeaderProps) {
  const pathname = usePathname() ?? `/${lang}`;
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu whenever the route changes (render-time adjustment).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  const primaryLinks: Array<{ path: string; label: string }> = [
    { path: "/services", label: nav.services },
    { path: "/business-model", label: nav.businessModel },
    { path: "/farmers", label: nav.farmers },
    { path: "/locations", label: nav.locations },
    { path: "/technology/agrobridge-app", label: nav.technology },
    { path: "/investors", label: nav.investors },
    { path: "/contact", label: nav.contact },
  ];

  const allLinks: Array<{ path: string; label: string }> = [
    { path: "/", label: nav.home },
    { path: "/about", label: nav.about },
    { path: "/business-model", label: nav.businessModel },
    { path: "/services", label: nav.services },
    { path: "/farmers", label: nav.farmers },
    { path: "/locations", label: nav.locations },
    { path: "/technology/agrobridge-app", label: nav.technology },
    { path: "/impact", label: nav.impact },
    { path: "/investors", label: nav.investors },
    { path: "/partners", label: nav.partners },
    { path: "/resources", label: nav.resources },
    { path: "/news", label: nav.news },
    { path: "/quality-compliance", label: nav.quality },
    { path: "/contact", label: nav.contact },
  ];

  const isActive = (path: string) => {
    const target = localizedPath(lang, path);
    if (path === "/") return pathname === target;
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
        <Link
          href={localizedPath(lang, "/")}
          className="flex items-center gap-2.5"
          aria-label="AgroBridge"
        >
          <LogoMark />
          <span className="text-lg font-bold tracking-tight text-charcoal">
            Agro<span className="text-forest">Bridge</span>
          </span>
        </Link>

        <nav aria-label={nav.primaryAriaLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryLinks.map((link) => (
              <li key={link.path}>
                <Link
                  href={localizedPath(lang, link.path)}
                  aria-current={isActive(link.path) ? "page" : undefined}
                  className={`rounded-full px-3 py-2 text-[15px] font-medium transition-colors ${
                    isActive(link.path)
                      ? "text-forest"
                      : "text-charcoal/80 hover:text-forest"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <LanguageSwitch lang={lang} labels={langLabels} />
          </div>
          <Link
            href={localizedPath(lang, "/farmers")}
            className="hidden min-h-11 items-center rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-forest-dark sm:inline-flex"
          >
            {registerLabel}
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? nav.menuClose : nav.menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-charcoal hover:bg-soft lg:hidden"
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
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-charcoal/10 bg-white lg:hidden">
          <nav aria-label={nav.primaryAriaLabel} className="mx-auto max-w-6xl px-5 py-4">
            <ul className="grid gap-1 sm:grid-cols-2">
              {allLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    href={localizedPath(lang, link.path)}
                    aria-current={isActive(link.path) ? "page" : undefined}
                    className={`flex min-h-12 items-center rounded-lg px-3 text-base font-medium ${
                      isActive(link.path)
                        ? "bg-soft text-forest"
                        : "text-charcoal hover:bg-soft"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-charcoal/10 pt-4 md:hidden">
              <LanguageSwitch lang={lang} labels={langLabels} />
            </div>
            <Link
              href={localizedPath(lang, "/farmers")}
              className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-forest px-5 py-2.5 font-semibold text-white sm:hidden"
            >
              {registerLabel}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
