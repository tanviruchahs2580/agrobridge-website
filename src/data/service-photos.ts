import type { StaticImageData } from "next/image";
import seedsImage from "@/assets/services/seeds.jpg";
import cropProtectionImage from "@/assets/services/crop-protection.jpg";
import machineryImage from "@/assets/services/machinery.jpg";
import droneImage from "@/assets/services/drone.jpg";
import fertilizersImage from "@/assets/services/fertilizers.jpg";
import expertSupportImage from "@/assets/services/expert-support.jpg";

/**
 * Service photography (added 2026-12-06).
 *
 * Every photo is a real photograph (no AI generation), chosen for what the
 * service actually involves, preferring Bangladesh and the region. Each one
 * was downloaded from Wikimedia Commons, visually checked, resized to
 * 1600px and stripped of embedded metadata (EXIF/GPS), then self-hosted in
 * src/assets/services. Licences require attribution, which is rendered on
 * /services#photo-credits and under each service-page photo.
 *
 * Photos are illustrative: they show farming practice, not AgroBridge
 * staff, customers or operations. Never caption them as AgroBridge's own.
 */
export interface PhotoCredit {
  author: string;
  /** SPDX-style short name as shown on Commons, e.g. "CC BY-SA 4.0". */
  license: string;
  /** Empty for public domain / CC0 (no licence deed to link). */
  licenseUrl: string;
  /** The file's Commons page (source + full licence terms). */
  sourceUrl: string;
}

export interface ServicePhoto {
  image: StaticImageData;
  altBn: string;
  altEn: string;
  /** CSS object-position, keeps the subject in frame when cropped. */
  position?: string;
  credit: PhotoCredit;
}

/** Keyed by the service slug in src/data/services.ts. */
export const servicePhotos: Partial<Record<string, ServicePhoto>> = {
  seeds: {
    image: seedsImage,
    altBn: "গ্রামীণ বাংলাদেশে বীজতলা থেকে রোপণের জন্য ধানের চারা তুলছেন কৃষকেরা",
    altEn: "Farmers lifting rice seedlings from a seedbed for transplanting in rural Bangladesh",
    position: "35% 60%",
    credit: {
      author: "MdRamjanAliWiki",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Rice_seedling_harvesting_in_rural_Bangladesh.jpg",
    },
  },
  fertilizers: {
    image: fertilizersImage,
    altBn: "সদ্য রোপণ করা জমিজুড়ে ছড়িয়ে দেওয়ার জন্য রাখা জৈব সারের বস্তা",
    altEn: "Bags of organic fertiliser set out across newly planted fields, ready to be spread",
    position: "50% 60%",
    credit: {
      author: "Timothy A. Gonsalves",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Fields_TR_Bazar_NH-181_Nilgiris_Aug25_A7CR_07388-HDR.jpg",
    },
  },
  pesticides: {
    image: cropProtectionImage,
    altBn: "ধানক্ষেতে পিঠে বহনযোগ্য স্প্রেয়ার দিয়ে ফসল সুরক্ষা স্প্রে করছেন একজন কৃষক",
    altEn: "A farmer spraying a paddy crop with a knapsack sprayer",
    position: "60% 65%",
    credit: {
      author: "T. R. Shankar Raman",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Sulawesi_farmer_rice_agrochemical_1.jpg",
    },
  },
  "drone-services": {
    image: droneImage,
    altBn: "ধানক্ষেতের ওপর নিচু হয়ে উড়ে স্প্রে করছে একটি কৃষি ড্রোন",
    altEn: "An agricultural drone flying low over a paddy field while spraying",
    position: "50% 40%",
    credit: {
      author: "Shreesha Sharma",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Agricultural_drone_spraying_on_paddy_field.jpg",
    },
  },
  "tools-machinery": {
    image: machineryImage,
    altBn: "বাংলাদেশে পাওয়ার টিলার দিয়ে জমি চাষ করছেন একজন কৃষক",
    altEn: "A farmer tilling a field with a power tiller in Bangladesh",
    position: "65% 55%",
    credit: {
      author: "Shmunmun",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Agriculture_in_Bangladesh_3.JPG",
    },
  },
  "expert-support": {
    image: expertSupportImage,
    altBn: "ময়মনসিংহে বাংলাদেশ কৃষি বিশ্ববিদ্যালয়ের মাঠে তরুণ ভুট্টার সারি পরিচর্যা করছেন মাঠকর্মীরা",
    altEn: "Field workers tending young maize rows at Bangladesh Agricultural University, Mymensingh",
    position: "55% 45%",
    credit: {
      author: "Md Ridwan Hassan",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Agricultural_workers_in_a_crop_field_at_Bangladesh_Agricultural_University,_Mymensingh.jpg",
    },
  },
  // "digital-platform" has no photo on purpose: a stock phone photo would not
  // show the AgroBridge App, and a mock-up would be fake. The card renders a
  // branded panel until a real app screenshot/photo is supplied.
};
