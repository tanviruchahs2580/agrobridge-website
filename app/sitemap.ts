import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { resourceArticles } from "@/data/content";
import { locales } from "@/i18n/locales";

const STATIC_PATHS: Array<{ path: string; priority: number }> = [
  { path: "", priority: 1 },
  { path: "/about", priority: 0.8 },
  { path: "/business-model", priority: 0.8 },
  { path: "/services", priority: 0.9 },
  { path: "/services/drone", priority: 0.8 },
  { path: "/services/agri-inputs", priority: 0.8 },
  { path: "/services/machinery-tools", priority: 0.8 },
  { path: "/farmers", priority: 0.9 },
  { path: "/locations", priority: 0.8 },
  { path: "/technology/agrobridge-app", priority: 0.7 },
  { path: "/impact", priority: 0.7 },
  { path: "/investors", priority: 0.8 },
  { path: "/partners", priority: 0.7 },
  { path: "/resources", priority: 0.7 },
  { path: "/news", priority: 0.6 },
  { path: "/contact", priority: 0.7 },
  { path: "/quality-compliance", priority: 0.4 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    ...STATIC_PATHS,
    ...resourceArticles.map((a) => ({
      path: `/resources/${a.slug}`,
      priority: 0.6,
    })),
  ];

  return paths.flatMap(({ path, priority }) =>
    locales.map((lang) => ({
      url: `${siteConfig.siteUrl}/${lang}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${siteConfig.siteUrl}/${l}${path}`]),
        ),
      },
    })),
  );
}
