import { z } from "zod";

/**
 * Normalise a Bangladeshi mobile number to canonical 01XXXXXXXXX form.
 * Accepts local (017…), +880…, and 880… formats, with spaces/dashes.
 * Returns null for anything that is not a valid BD mobile number.
 */
export function normalizeBdPhone(input: string): string | null {
  const cleaned = input.replace(/[\s()-]/g, "");
  let local: string;
  if (cleaned.startsWith("+880")) {
    local = `0${cleaned.slice(4)}`;
  } else if (cleaned.startsWith("880")) {
    local = `0${cleaned.slice(3)}`;
  } else {
    local = cleaned;
  }
  return /^01[3-9]\d{8}$/.test(local) ? local : null;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const requiredPhone = z
  .string()
  .trim()
  .refine((v) => normalizeBdPhone(v) !== null, "invalid-bd-phone")
  .transform((v) => normalizeBdPhone(v) as string);

const optionalPhone = z
  .string()
  .trim()
  .refine((v) => v === "" || normalizeBdPhone(v) !== null, "invalid-bd-phone")
  .transform((v) => (v === "" ? undefined : (normalizeBdPhone(v) as string)))
  .optional();

/** Plain-text only (PRD §10.2/§10.3): no angle brackets or control chars. */
function hasForbiddenPlainText(value: string, multiline: boolean): boolean {
  return (
    /[<>]/.test(value) ||
    /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value) ||
    (!multiline && /[\n\r]/.test(value))
  );
}

const plainName = z
  .string()
  .trim()
  .min(2)
  .max(120)
  .refine((v) => !hasForbiddenPlainText(v, false), "plain-text-only");

const optionalText = (max = 120, multiline = false) =>
  z
    .string()
    .trim()
    .max(max)
    .refine((v) => !hasForbiddenPlainText(v, multiline), "plain-text-only")
    .optional();

const requiredText = (max = 120, multiline = false) =>
  z
    .string()
    .trim()
    .min(2)
    .max(max)
    .refine((v) => !hasForbiddenPlainText(v, multiline), "plain-text-only");

const requiredMessage = z
  .string()
  .trim()
  .min(10)
  .max(2000)
  .refine((v) => !hasForbiddenPlainText(v, true), "plain-text-only");

/** Consent wording version stamped onto every delivered lead (PRD §10.1). */
export const CONSENT_WORDING_VERSION = "website-forms-v2-2026-12-05";

const baseFields = {
  name: plainName,
  consent: z.literal(true),
  website: z.literal(""),
  locale: z.enum(["bn", "en"]).optional(),
  sourcePath: z.string().startsWith("/").max(200).optional(),
};

const farmerLead = z.strictObject({
  type: z.literal("farmer"),
  ...baseFields,
  phone: requiredPhone,
  email: z.string().trim().regex(emailPattern).max(254).optional(),
  // PRD §10.2: village and upazila are required for registration requests.
  village: requiredText(),
  union: optionalText(),
  upazila: requiredText(),
  mainCrop: optionalText(),
  farmSize: optionalText(60),
  preferredCentre: z.enum(["mollapara", "taherpur"]).optional(),
  message: optionalText(1000, true),
});

const serviceLead = z.strictObject({
  type: z.literal("service"),
  ...baseFields,
  phone: requiredPhone,
  village: optionalText(),
  upazila: optionalText(),
  preferredCentre: z.enum(["mollapara", "taherpur"]).optional(),
  message: requiredMessage,
});

const investorLead = z.strictObject({
  type: z.literal("investor"),
  ...baseFields,
  email: z.string().trim().regex(emailPattern).max(254),
  phone: optionalPhone,
  organisation: optionalText(),
  message: optionalText(2000, true),
});

const partnerLead = z.strictObject({
  type: z.literal("partner"),
  ...baseFields,
  phone: requiredPhone,
  organisation: requiredText(),
  email: z.string().trim().regex(emailPattern).max(254).optional(),
  message: optionalText(2000, true),
});

const contactLead = z.strictObject({
  type: z.literal("contact"),
  ...baseFields,
  phone: optionalPhone,
  email: z.string().trim().regex(emailPattern).max(254).optional(),
  message: requiredMessage,
});

export const leadSchema = z.discriminatedUnion("type", [
  farmerLead,
  serviceLead,
  investorLead,
  partnerLead,
  contactLead,
]);

export type LeadInput = z.infer<typeof leadSchema>;
