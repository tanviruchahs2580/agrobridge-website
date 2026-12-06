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
  statusLine: string;
  phoneDisplay: string | null;
  phoneHref: string | null;
  emailDisplay: string | null;
  emailHref: string | null;
}

/**
 * AgroBridge mark: a bridge arch with deck + pillars, crowned by a
 * two-leaf sprout — physical network, digital connection, and growth
 * in one glyph. Gradient forest square; sage/white leaf pair.
 */
function LogoMark() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-10 w-10 shrink-0"
      role="img"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="abg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#166534" />
          <stop offset="1" stopColor="#14532D" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#abg)" />
      <path
        d="M9 33 C16 19 32 19 39 33"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path d="M9 33 H39" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d="M15 33 V39 M24 33 V39 M33 33 V39"
        stroke="#DCFCE7"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M24 24 V17" stroke="#A3B18A" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M24 19 C20 19 17.5 16.5 17.5 13 C21 13 23.5 15.5 24 19 Z"
        fill="#A3B18A"
      />
      <path
        d="M24 19 C28 19 30.5 16.5 30.5 13 C27 13 24.5 15.5 24 19 Z"
        fill="#ffffff"
      />
    </svg>
  );
}

export function Header({
  lang,
  nav,
  langLabels,
  registerLabel,
  statusLine,
  phoneDisplay,
  phoneHref,
  emailDisplay,
  emailHref,
}: HeaderProps) {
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

  const tabClass = (active: boolean) =>
    `inline-flex items-center whitespace-nowrap rounded-full border px-3 py-2 text-[15px] font-medium transition-colors ${
      active
        ? "border-forest bg-forest text-white shadow-sm"
        : "border-transparent text-charcoal/80 hover:border-forest/15 hover:bg-brand-100 hover:text-forest-dark"
    }`;

  return (
    <header className="sticky top-0 z-40">
      {/* Utility strip: operating status + official contacts + language.
          Hidden on small screens; language remains available in the menu. */}
      <div className="hidden bg-forest-dark text-white md:block">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between gap-4 px-5 text-xs">
          <p className="min-w-0 truncate font-medium text-white/85">
            {statusLine}
          </p>
          <div className="flex shrink-0 items-center gap-4">
            {phoneHref && phoneDisplay ? (
              <a
                href={phoneHref}
                className="font-semibold text-white/85 transition-colors hover:text-white"
              >
                {phoneDisplay}
              </a>
            ) : null}
            {emailHref && emailDisplay ? (
              <a
                href={emailHref}
                className="hidden font-semibold text-white/85 transition-colors hover:text-white lg:inline"
              >
                {emailDisplay}
              </a>
            ) : null}
            <LanguageSwitch lang={lang} labels={langLabels} tone="dark" />
          </div>
        </div>
      </div>

      {/* Main bar: logo, tab navigation, primary CTA, menu toggle. */}
      <div className="border-b border-line bg-white/97 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-5 lg:h-[72px]">
          <Link
            href={localizedPath(lang, "/")}
            className="flex shrink-0 items-center gap-2.5"
            aria-label="AgroBridge"
          >
            <LogoMark />
            <span className="text-xl font-bold tracking-tight text-charcoal">
              Agro<span className="text-forest">Bridge</span>
            </span>
          </Link>

          <nav
            aria-label={nav.primaryAriaLabel}
            className="hidden flex-1 justify-center xl:block"
          >
            <ul className="flex items-center justify-center gap-1">
              {primaryLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    href={localizedPath(lang, link.path)}
                    aria-current={isActive(link.path) ? "page" : undefined}
                    className={tabClass(isActive(link.path))}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2 xl:ml-0">
            <Link
              href={localizedPath(lang, "/farmers")}
              className="hidden min-h-11 items-center whitespace-nowrap rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-forest-dark sm:inline-flex"
            >
              {registerLabel}
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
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
          <div className="border-t border-line bg-white xl:hidden">
            <nav
              aria-label={nav.primaryAriaLabel}
              className="mx-auto max-w-6xl px-5 py-4"
            >
              <ul className="grid gap-1.5 sm:grid-cols-2">
                {allLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      href={localizedPath(lang, link.path)}
                      aria-current={isActive(link.path) ? "page" : undefined}
                      className={`flex min-h-12 items-center whitespace-nowrap rounded-xl border px-4 text-base font-medium transition-colors ${
                        isActive(link.path)
                          ? "border-forest/25 bg-brand-100 font-semibold text-forest-dark"
                          : "border-transparent text-charcoal hover:bg-soft"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4 md:hidden">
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
      </div>
    </header>
  );
}
