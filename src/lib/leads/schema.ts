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

const optionalText = (max = 120) => z.string().trim().max(max).optional();

const baseFields = {
  name: z.string().trim().min(2).max(80),
  consent: z.literal(true),
  website: z.literal(""),
};

const farmerLead = z.object({
  type: z.literal("farmer"),
  ...baseFields,
  phone: requiredPhone,
  email: z.string().trim().regex(emailPattern).optional(),
  village: optionalText(),
  union: optionalText(),
  upazila: optionalText(),
  mainCrop: optionalText(),
  farmSize: optionalText(60),
  preferredCentre: z.enum(["mollapara", "taherpur"]).optional(),
  message: optionalText(2000),
});

const serviceLead = z.object({
  type: z.literal("service"),
  ...baseFields,
  phone: requiredPhone,
  village: optionalText(),
  upazila: optionalText(),
  preferredCentre: z.enum(["mollapara", "taherpur"]).optional(),
  message: z.string().trim().min(10).max(2000),
});

const investorLead = z.object({
  type: z.literal("investor"),
  ...baseFields,
  email: z.string().trim().regex(emailPattern),
  phone: optionalPhone,
  organisation: optionalText(),
  message: optionalText(2000),
});

const partnerLead = z.object({
  type: z.literal("partner"),
  ...baseFields,
  phone: requiredPhone,
  organisation: z.string().trim().min(2).max(120),
  email: z.string().trim().regex(emailPattern).optional(),
  message: optionalText(2000),
});

const contactLead = z.object({
  type: z.literal("contact"),
  ...baseFields,
  phone: optionalPhone,
  email: z.string().trim().regex(emailPattern).optional(),
  message: z.string().trim().min(10).max(2000),
});

export const leadSchema = z.discriminatedUnion("type", [
  farmerLead,
  serviceLead,
  investorLead,
  partnerLead,
  contactLead,
]);

export type LeadInput = z.infer<typeof leadSchema>;
