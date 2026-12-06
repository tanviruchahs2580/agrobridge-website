import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Bengali } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "@/app/globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { emailHref, phoneHref, siteConfig } from "@/config/site";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildOrganizationJsonLd, buildWebsiteJsonLd } from "@/lib/structured-data";
import { isLocale, locales } from "@/i18n/locales";

/* PRD §6.3: Inter for Latin, Noto Sans Bengali for Bangla glyphs. */
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#0e5a3c",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "AgroBridge",
    template: "%s | AgroBridge",
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <html
      lang={lang === "bn" ? "bn-BD" : lang}
      className={`${inter.variable} ${notoSansBengali.variable}`}
    >
      <body className="bg-white font-sans text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              buildOrganizationJsonLd({
                siteUrl: siteConfig.siteUrl,
                phoneDisplay: siteConfig.phoneDisplay,
                email: siteConfig.contactEmail,
                legalName: siteConfig.legalName,
                description: dict.meta.defaultDescription,
              }),
              buildWebsiteJsonLd({ siteUrl: siteConfig.siteUrl, lang }),
            ]).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-forest focus:px-5 focus:py-2.5 focus:font-semibold focus:text-white"
        >
          {dict.skipToContent}
        </a>
        <Header
          lang={lang}
          nav={dict.nav}
          langLabels={dict.lang}
          ctaLabel={dict.common.contactUs}
          regionLabel={dict.common.region}
          phoneDisplay={siteConfig.phoneDisplay}
          phoneHref={phoneHref}
          emailDisplay={siteConfig.contactEmail}
          emailHref={emailHref}
        />
        <main id="main">{children}</main>
        <Footer lang={lang} dict={dict} />
        <div
          aria-hidden="true"
          className="h-[calc(4rem+env(safe-area-inset-bottom))] bg-brand-900 md:hidden"
        />
        <MobileActionBar
          lang={lang}
          navLabel={dict.common.quickActions}
          centreLabel={dict.nav.locations}
          serviceLabel={dict.common.getService}
          callLabel={dict.common.callUs}
          phoneHref={phoneHref}
        />
      </body>
    </html>
  );
}
