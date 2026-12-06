import type { IconName } from "@/components/ui/icons";

export type ServiceStatus =
  | "available"
  | "limited"
  | "pilot"
  | "coming-soon"
  | "unavailable";

export interface Service {
  slug: string;
  pageSlug: string;
  titleBn: string;
  titleEn: string;
  summaryBn: string;
  summaryEn: string;
  detailsBn: string[];
  detailsEn: string[];
  status: ServiceStatus;
  /** Line icon used on service cards (consistent, no stock people). */
  icon: IconName;
}

export const services: Service[] = [
  {
    slug: "seeds",
    pageSlug: "seeds",
    titleBn: "বীজ",
    titleEn: "Seeds",
    summaryBn: "ফসল অনুযায়ী উপযুক্ত বীজ — ব্র্যান্ড ও প্যাক কেন্দ্রভেদে যাচাই করুন।",
    summaryEn: "Crop-appropriate seed — verify brand and pack at your centre.",
    detailsBn: ["বীজের বিভাগ ও ব্র্যান্ড", "ফসল উপযোগিতা অনুযায়ী নির্বাচন", "প্যাকের আকার কেন্দ্রে যাচাইযোগ্য"],
    detailsEn: ["Seed categories and brands", "Selection by crop compatibility", "Pack sizes verifiable at the centre"],
    status: "available",
    icon: "sprout",
  },
  {
    slug: "fertilizers",
    pageSlug: "fertilizers",
    titleBn: "সার",
    titleEn: "Fertilizers",
    summaryBn: "বিভিন্ন ধরনের সার ও ব্যবহারবিধি সম্পর্কে নির্দেশনা।",
    summaryEn: "Fertilizer types with application guidance.",
    detailsBn: ["সারের ধরন ও ব্র্যান্ড", "ব্যবহারবিধি ও মাত্রা নির্দেশনা", "লেবেল অনুযায়ী সঠিক প্রয়োগ"],
    detailsEn: ["Fertilizer types and brands", "Application method and dose guidance", "Correct application per label"],
    status: "available",
    icon: "sack",
  },
  {
    slug: "pesticides",
    pageSlug: "crop-protection",
    titleBn: "বালাইনাশক",
    titleEn: "Crop Protection (Pesticides)",
    summaryBn: "নিবন্ধিত পণ্য, লেবেলের নির্দেশনা ও নিরাপদ ব্যবহারে সহায়তা।",
    summaryEn: "Registered products, label instructions, and safe-use support.",
    detailsBn: ["নিবন্ধিত পণ্যের তথ্য", "লেবেলের নির্দেশনা ও সতর্কতা", "নিরাপদ ব্যবহারের নির্দেশনা", "লাইসেন্স শর্ত অনুযায়ী বিক্রি"],
    detailsEn: ["Registered-product information", "Label instructions and warnings", "Safe-use guidance", "Sale under licence conditions"],
    status: "limited",
    icon: "shield",
  },
  {
    slug: "drone-services",
    pageSlug: "drone",
    titleBn: "ড্রোন সেবা",
    titleEn: "Drone Services",
    summaryBn: "মাঠপর্যায়ে ড্রোনভিত্তিক কৃষিসেবা — আবেদন, যাচাই ও সময়সূচি নিশ্চিতকরণ।",
    summaryEn: "Field-level drone services — request, verification, and scheduling.",
    detailsBn: ["স্প্রে ও ফসলের যত্নে সহায়তা", "আবেদনের পর মূল্য ও সময়সূচি নিশ্চিতকরণ", "সম্পন্ন সেবার রেকর্ড ও ফিডব্যাক"],
    detailsEn: ["Support for spraying and crop care", "Price and schedule confirmed after request", "Job records and feedback after completion"],
    status: "limited",
    icon: "drone",
  },
  {
    slug: "tools-machinery",
    pageSlug: "machinery-tools",
    titleBn: "সরঞ্জাম ও যন্ত্রসেবা",
    titleEn: "Tools & Machinery",
    summaryBn: "কৃষি সরঞ্জাম বিক্রি চালু; যন্ত্র ভাড়া ও সেবা পাইলট পর্যায়ে।",
    summaryEn: "Tool sales operating today; machinery rental and services in pilot.",
    detailsBn: ["কৃষি সরঞ্জাম: পণ্য ও ব্যবহার", "যন্ত্রসেবা: পাইলট, উপলব্ধতা যাচাই সাপেক্ষে", "অপারেটর ও সময়সূচি নিশ্চিতকরণ"],
    detailsEn: ["Agricultural tools: products and usage", "Machinery services: pilot, subject to availability", "Operator and schedule confirmation"],
    status: "pilot",
    icon: "wrench",
  },
  {
    slug: "expert-support",
    pageSlug: "farmers",
    titleBn: "বিশেষজ্ঞ সহায়তা",
    titleEn: "Expert Support",
    summaryBn: "কৃষিবিশেষজ্ঞ ও মাঠ টিমের সহায়তা কেন্দ্র ও App-এর মাধ্যমে।",
    summaryEn: "Support from agricultural experts and field teams via centres and the app.",
    detailsBn: ["ফসল ও জমি সংক্রান্ত পরামর্শ", "কেন্দ্রে এসে অথবা আবেদনের মাধ্যমে", "মাঠপর্যায়ের ফলো-আপ"],
    detailsEn: ["Advice on crops and land", "In person at a centre or via request", "Field-level follow-up"],
    status: "available",
    icon: "expert",
  },
  {
    slug: "digital-platform",
    pageSlug: "technology",
    titleBn: "ডিজিটাল প্ল্যাটফর্ম (App)",
    titleEn: "Digital Platform (App)",
    summaryBn: "AgroBridge App-এর মাধ্যমে সেবা গ্রহণ ও খামারের তথ্যে সংযোগ।",
    summaryEn: "Service access and farm information through the AgroBridge App.",
    detailsBn: ["কৃষক প্রোফাইল ও খামারের তথ্য", "সেবা আবেদন ও ট্র্যাকিং", "কেন্দ্রের সঙ্গে সংযোগ"],
    detailsEn: ["Farmer profile and farm information", "Service requests and tracking", "Connected to centres"],
    status: "available",
    icon: "smartphone",
  },
];

export function serviceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
