export interface SiteImage {
  src: string;
  altBn: string;
  altEn: string;
  credit: string;
}

/**
 * Temporary launch photography (Unsplash). Every ID below was verified
 * HTTP 200 AND visually identified on 2026-12-05 (see
 * docs/audit/env-and-image-audit.md) — alt text describes what the
 * photograph actually shows. Replace with AgroBridge's own field
 * photography post-launch; never caption stock imagery as AgroBridge ops.
 */
export const verifiedImageIds: ReadonlySet<string> = new Set([
  "photo-1625246333195-78d9c38ad449", // young corn plants in rows
  "photo-1560493676-04071c5f467b", // wide crop rows at sunset
  "photo-1530836369250-ef72a3f5cda8", // hand placing seedling in tray
  "photo-1508614589041-895b88991e3e", // white drone close-up
  "photo-1574943320219-553eb213f72d", // tractor ploughing flooded paddy
  "photo-1592982537447-7440770cbfc9", // green and golden field patches
  "photo-1586771107445-d3ca888129ff", // young seedling rows
  "photo-1499529112087-3cb3b73cec95", // golden wheat ears at sunset
]);

function unsplash(id: string, width = 1600): string {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
}

export const images = {
  hero: {
    src: unsplash("photo-1574943320219-553eb213f72d", 2400),
    altBn: "জলমগ্ন ধানক্ষেতে একজন কৃষক জোড়া গরু দিয়ে এবং আরেকজন ট্রাক্টর দিয়ে জমি চাষ করছেন",
    altEn: "In a flooded paddy field, one farmer ploughs with a pair of oxen while another drives a tractor",
    credit: "Unsplash",
  },
  cornRows: {
    src: unsplash("photo-1625246333195-78d9c38ad449"),
    altBn: "সারি সারিতে বেড়ে ওঠা তরুণ ভুট্টা গাছ",
    altEn: "Young corn plants growing in rows",
    credit: "Unsplash",
  },
  farmerTech: {
    src: unsplash("photo-1560493676-04071c5f467b"),
    altBn: "সূর্যাস্তের আলোয় বিস্তৃত ফসলের সারি",
    altEn: "Wide rows of crops at sunset",
    credit: "Unsplash",
  },
  planting: {
    src: unsplash("photo-1530836369250-ef72a3f5cda8"),
    altBn: "বীজের ট্রেতে চারা বসাচ্ছেন হাত",
    altEn: "A hand placing a seedling into a seed tray",
    credit: "Unsplash",
  },
  droneSky: {
    src: unsplash("photo-1508614589041-895b88991e3e"),
    altBn: "আকাশে উড়ন্ত ড্রোন",
    altEn: "A drone flying in the sky",
    credit: "Unsplash",
  },
  droneField: {
    src: unsplash("photo-1508614589041-895b88991e3e"),
    altBn: "আকাশে উড়ন্ত ড্রোন",
    altEn: "A drone flying in the sky",
    credit: "Unsplash",
  },
  tractor: {
    src: unsplash("photo-1574943320219-553eb213f72d"),
    altBn: "পানিভরা ধানক্ষেতে ট্রাক্টরে চাষ করছেন কৃষক",
    altEn: "A farmer ploughing a flooded paddy field with a tractor",
    credit: "Unsplash",
  },
  cropRows: {
    src: unsplash("photo-1592982537447-7440770cbfc9"),
    altBn: "সবুজ ও সোনালি জমির প্যাচ",
    altEn: "Patches of green and golden farmland",
    credit: "Unsplash",
  },
  greenhouse: {
    src: unsplash("photo-1586771107445-d3ca888129ff"),
    altBn: "মাটিতে সারিবদ্ধ তরুণ চারা",
    altEn: "Rows of young seedlings in soil",
    credit: "Unsplash",
  },
  wheatField: {
    src: unsplash("photo-1499529112087-3cb3b73cec95"),
    altBn: "সোনালি গমক্ষেত সূর্যের আলোয়",
    altEn: "A golden wheat field in sunlight",
    credit: "Unsplash",
  },
} as const satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
