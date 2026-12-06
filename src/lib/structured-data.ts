/**
 * Organization structured data (PRD §16.1) — verified facts only.
 * Postal address / GPS stay out until F-03/F-04 are field-verified;
 * contactPoint appears only when an official phone is configured (F-02).
 */
export function buildOrganizationJsonLd({
  siteUrl,
  phoneDisplay,
}: {
  siteUrl: string;
  phoneDisplay: string | null;
}) {
  const base = siteUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AgroBridge",
    url: base,
    logo: `${base}/icon.svg`,
    slogan: "Integrated Agricultural Services & Technology Platform",
    areaServed: "Puthia, Rajshahi, Bangladesh",
    ...(phoneDisplay
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            telephone: phoneDisplay,
            availableLanguage: ["bn-BD", "en"],
          },
        }
      : {}),
  };
}
