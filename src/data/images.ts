export interface SiteImage {
  src: string;
  altBn: string;
  altEn: string;
  credit: string;
}

/**
 * Temporary launch photography (Unsplash). Every ID below was verified
 * HTTP 200 on 2026-12-05 (see docs/audit/env-and-image-audit.md).
 * Replace entries with AgroBridge's own field photography post-launch;
 * keep alt text honest — never caption stock imagery as AgroBridge operations.
 */
export const verifiedImageIds: ReadonlySet<string> = new Set([
  "photo-1625246333195-78d9c38ad449",
  "photo-1560493676-04071c5f467b",
  "photo-1586771107445-d3ca888129ff",
  "photo-1416879595882-3373a0480b5b",
  "photo-1508614589041-895b88991e3e",
  "photo-1473188588951-666fce8e7c68",
  "photo-1499529112087-3cb3b73cec95",
  "photo-1592982537447-7440770cbfc9",
  "photo-1536657464919-892534f60d6e",
  "photo-1589923188900-85dae523342b",
]);

function unsplash(id: string, width = 1600): string {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
}

export const images = {
  hero: {
    src: unsplash("photo-1473188588951-666fce8e7c68", 2400),
    altBn: "চাষযোগ্য জমি ও নদীর ওপর আকাশ থেকে তোলা দৃশ্য",
    altEn: "Aerial view over cultivated land and a river",
    credit: "Unsplash",
  },
  farmerTech: {
    src: unsplash("photo-1586771107445-d3ca888129ff"),
    altBn: "মাঠে ট্যাবলেট হাতে কৃষক",
    altEn: "A farmer holding a tablet in a field",
    credit: "Unsplash",
  },
  planting: {
    src: unsplash("photo-1416879595882-3373a0480b5b"),
    altBn: "মাটিতে চারা রোপণ করছেন হাত",
    altEn: "Hands planting a seedling in soil",
    credit: "Unsplash",
  },
  droneSky: {
    src: unsplash("photo-1508614589041-895b88991e3e"),
    altBn: "আকাশে উড়ন্ত ড্রোন",
    altEn: "A drone flying in the sky",
    credit: "Unsplash",
  },
  droneField: {
    src: unsplash("photo-1589923188900-85dae523342b"),
    altBn: "জমির ওপরে ড্রোন",
    altEn: "A drone over farmland",
    credit: "Unsplash",
  },
  tractor: {
    src: unsplash("photo-1625246333195-78d9c38ad449"),
    altBn: "জমিতে যন্ত্রপাতি নিয়ে কাজ",
    altEn: "Machinery working a field",
    credit: "Unsplash",
  },
  cropRows: {
    src: unsplash("photo-1560493676-04071c5f467b"),
    altBn: "সারি সারি ফসলের মাঠ উপর থেকে",
    altEn: "Rows of crops seen from above",
    credit: "Unsplash",
  },
  greenhouse: {
    src: unsplash("photo-1499529112087-3cb3b73cec95"),
    altBn: "গ্রিনহাউসে চারা গাছ",
    altEn: "Seedlings inside a greenhouse",
    credit: "Unsplash",
  },
  riceField: {
    src: unsplash("photo-1592982537447-7440770cbfc9"),
    altBn: "ধানক্ষেতের সবুজ প্রাকৃতিক দৃশ্য",
    altEn: "A green rice-field landscape",
    credit: "Unsplash",
  },
  fieldWork: {
    src: unsplash("photo-1536657464919-892534f60d6e"),
    altBn: "ফসলের মাঠে কাজ চলছে",
    altEn: "Work underway in a crop field",
    credit: "Unsplash",
  },
} as const satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
