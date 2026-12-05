export interface Centre {
  id: "mollapara" | "taherpur";
  nameBn: string;
  nameEn: string;
  /** Safe display label. For Taherpur this intentionally carries no upazila claim. */
  areaBn: string;
  areaEn: string;
  upazila: { bn: string; en: string } | null;
  /** "pending" until the owner confirms the full postal address. */
  verificationStatus: "verified" | "pending";
  serviceSlugs: string[];
  mapQuery: string;
}

export const centres: Centre[] = [
  {
    id: "mollapara",
    nameBn: "মোল্লাপাড়া সেবা কেন্দ্র",
    nameEn: "Mollapara Service Centre",
    areaBn: "পুঠিয়া, রাজশাহী",
    areaEn: "Puthia, Rajshahi",
    upazila: { bn: "পুঠিয়া", en: "Puthia" },
    verificationStatus: "pending",
    serviceSlugs: [
      "seeds",
      "fertilizers",
      "pesticides",
      "drone-services",
      "tools-machinery",
      "expert-support",
    ],
    mapQuery: "Mollapara Hat, Puthia, Rajshahi, Bangladesh",
  },
  {
    id: "taherpur",
    nameBn: "তাহেরপুর সেবা কেন্দ্র",
    nameEn: "Taherpur Service Centre",
    areaBn: "তাহেরপুর, রাজশাহী",
    areaEn: "Taherpur, Rajshahi",
    // Records conflict on Taherpur's upazila (Bagmara vs Puthia in an older
    // branch-address record). Do not assert one until the owner verifies it.
    upazila: null,
    verificationStatus: "pending",
    serviceSlugs: [
      "seeds",
      "fertilizers",
      "pesticides",
      "drone-services",
      "tools-machinery",
      "expert-support",
    ],
    mapQuery: "Taherpur Bazar, Rajshahi, Bangladesh",
  },
];

export function mapsDirectionsUrl(centre: Centre): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(centre.mapQuery)}`;
}
