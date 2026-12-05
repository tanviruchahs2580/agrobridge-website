function trimOrNull(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

/**
 * Owner-supplied public facts, driven by NEXT_PUBLIC_* env vars.
 * A null value means "not confirmed yet" — the UI conditionally omits
 * the element instead of inventing a phone number, address, or link.
 */
export const siteConfig = {
  siteUrl:
    trimOrNull(process.env.NEXT_PUBLIC_SITE_URL) ??
    "https://agrobridge.com.bd",
  legalName: trimOrNull(process.env.NEXT_PUBLIC_LEGAL_NAME),
  phoneDisplay: trimOrNull(process.env.NEXT_PUBLIC_PHONE_DISPLAY),
  phoneTel: trimOrNull(process.env.NEXT_PUBLIC_PHONE_TEL),
  whatsappNumber: (() => {
    const raw = trimOrNull(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);
    if (!raw) return null;
    const digits = raw.replace(/\D/g, "");
    return digits.length > 0 ? digits : null;
  })(),
  contactEmail: trimOrNull(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  androidAppUrl: trimOrNull(process.env.NEXT_PUBLIC_APP_ANDROID_URL),
} as const;

export const phoneHref: string | null = siteConfig.phoneTel
  ? `tel:${siteConfig.phoneTel}`
  : null;

export const whatsappHref: string | null = siteConfig.whatsappNumber
  ? `https://wa.me/${siteConfig.whatsappNumber}`
  : null;

export const emailHref: string | null = siteConfig.contactEmail
  ? `mailto:${siteConfig.contactEmail}`
  : null;
