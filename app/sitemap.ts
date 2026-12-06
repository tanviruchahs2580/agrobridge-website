import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { newsItems, resourceArticles } from "@/data/content";
import { locales } from "@/i18n/locales";

const STATIC_PATHS: Array<{ path: string; priority: number }> = [
  { path: "", priority: 1 },
  { path: "/about", priority: 0.8 },
  { path: "/business-model", priority: 0.8 },
  { path: "/services", priority: 0.9 },
  { path: "/services/agricultural-inputs", priority: 0.8 },
  { path: "/services/seeds", priority: 0.7 },
  { path: "/services/fertilizers", priority: 0.7 },
  { path: "/services/crop-protection", priority: 0.7 },
  { path: "/services/drone", priority: 0.8 },
  { path: "/services/machinery-tools", priority: 0.8 },
  { path: "/farmers", priority: 0.9 },
  { path: "/farmers/register", priority: 0.8 },
  { path: "/farmers/how-it-works", priority: 0.6 },
  { path: "/locations/mollapara", priority: 0.6 },
  { path: "/locations/taherpur", priority: 0.6 },
  { path: "/about/our-story", priority: 0.5 },
  { path: "/investors/request-information", priority: 0.5 },
  { path: "/partners/suppliers", priority: 0.6 },
  { path: "/partners/institutions", priority: 0.6 },
  { path: "/locations", priority: 0.8 },
  { path: "/technology/agrobridge-app", priority: 0.7 },
  { path: "/impact", priority: 0.7 },
  { path: "/investors", priority: 0.8 },
  { path: "/partners", priority: 0.7 },
  { path: "/resources", priority: 0.7 },
  { path: "/contact", priority: 0.7 },
  { path: "/quality-compliance", priority: 0.4 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
  { path: "/accessibility", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    ...STATIC_PATHS,
    ...resourceArticles.map((a) => ({
      path: `/resources/${a.slug}`,
      priority: 0.6,
    })),
    // The newsroom is listed only once it has content (empty = noindex).
    ...(newsItems.length > 0 ? [{ path: "/news", priority: 0.6 }] : []),
    ...newsItems.map((n) => ({
      path: `/news/${n.slug}`,
      priority: 0.5,
    })),
  ];

  const urlFor = (lang: string, path: string) =>
    lang === "en"
      ? `${siteConfig.siteUrl}/en${path}`
      : `${siteConfig.siteUrl}${path === "" ? "/" : path}`;

  return paths.flatMap(({ path, priority }) =>
    locales.map((lang) => ({
      url: urlFor(lang, path),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: {
          "bn-BD": urlFor("bn", path),
          en: urlFor("en", path),
        },
      },
    })),
  );
}
