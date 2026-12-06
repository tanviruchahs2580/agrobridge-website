/**
 * Organization + WebSite structured data — verified facts only.
 * Postal address / GPS stay out until field-verified; contactPoint, email
 * and legalName appear only when the owner has configured them.
 */
export function buildOrganizationJsonLd({
  siteUrl,
  phoneDisplay,
  email = null,
  legalName = null,
  description,
}: {
  siteUrl: string;
  phoneDisplay: string | null;
  email?: string | null;
  legalName?: string | null;
  description?: string;
}) {
  const base = siteUrl.replace(/\/$/, "");
  const hasContact = Boolean(phoneDisplay || email);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${base}/#organization`,
    name: "AgroBridge",
    ...(legalName ? { legalName } : {}),
    url: base,
    logo: `${base}/icon.svg`,
    slogan: "Integrated Agricultural Services & Technology Platform",
    ...(description ? { description } : {}),
    areaServed: { "@type": "AdministrativeArea", name: "Rajshahi District, Bangladesh" },
    knowsLanguage: ["bn-BD", "en"],
    ...(hasContact
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            ...(phoneDisplay ? { telephone: phoneDisplay } : {}),
            ...(email ? { email } : {}),
            availableLanguage: ["bn-BD", "en"],
          },
        }
      : {}),
  };
}

export function buildWebsiteJsonLd({ siteUrl, lang }: { siteUrl: string; lang: "bn" | "en" }) {
  const base = siteUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${base}/#website`,
    name: "AgroBridge",
    url: lang === "en" ? `${base}/en` : base,
    inLanguage: lang === "bn" ? "bn-BD" : "en",
    publisher: { "@id": `${base}/#organization` },
  };
}
