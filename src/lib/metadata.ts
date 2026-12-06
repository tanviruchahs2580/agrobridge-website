import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Dictionary } from "@/i18n/dictionaries/bn";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, type Locale } from "@/i18n/locales";

export async function loadPage(
  params: Promise<{ lang: string }>,
): Promise<{ lang: Locale; dict: Dictionary }> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  return { lang, dict };
}

export function pageMetadata({
  lang,
  dict,
  path,
  title,
  description,
}: {
  lang: Locale;
  dict: Dictionary;
  /** Route suffix without locale, e.g. "/about"; "" for home. */
  path: string;
  title: string;
  description?: string;
}): Metadata {
  const suffix = path === "" ? "" : path;
  const desc = description ?? dict.meta.defaultDescription;
  const canonical = lang === "en" ? `/en${suffix}` : suffix || "/";
  return {
    title,
    description: desc,
    alternates: {
      canonical,
      languages: {
        "bn-BD": suffix || "/",
        en: `/en${suffix}`,
        "x-default": suffix || "/",
      },
    },
    openGraph: {
      title: `${title} | AgroBridge`,
      description: desc,
      siteName: dict.meta.siteName,
      locale: lang === "bn" ? "bn_BD" : "en_US",
      alternateLocale: lang === "bn" ? ["en_US"] : ["bn_BD"],
      type: "website",
      url: canonical,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: dict.meta.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | AgroBridge`,
      description: desc,
      images: ["/opengraph-image"],
    },
  };
}
