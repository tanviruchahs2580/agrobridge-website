export interface NewsItem {
  slug: string;
  date: string;
  titleBn: string;
  titleEn: string;
  excerptBn: string;
  excerptEn: string;
}

export const newsItems: NewsItem[] = [
  {
    slug: "website-launched",
    date: "2026-12-05",
    titleBn: "AgroBridge ওয়েবসাইট চালু হয়েছে",
    titleEn: "The AgroBridge website is live",
    excerptBn:
      "আমাদের সেবা, কেন্দ্র, প্রভাব ও বিনিয়োগ তথ্য এখন অনলাইনে — বাংলা ও English-এ।",
    excerptEn:
      "Our services, centres, impact, and investor information are now online — in Bangla and English.",
  },
  {
    slug: "farmer-registration-online",
    date: "2026-12-05",
    titleBn: "কৃষক নিবন্ধন এখন অনলাইনে করা যাবে",
    titleEn: "Farmer registration is now available online",
    excerptBn:
      "কৃষক পেজ থেকে নিবন্ধন আবেদন পাঠানো যাবে; কেন্দ্রে এসেও নিবন্ধন করা যাবে।",
    excerptEn:
      "Submit a registration request from the For Farmers page — or register in person at any centre.",
  },
  {
    slug: "drone-booking-online",
    date: "2026-12-05",
    titleBn: "ড্রোন সেবার আবেদন ওয়েবসাইট থেকে পাঠানো যাবে",
    titleEn: "Drone-service requests can now be sent from the website",
    excerptBn:
      "আবেদনের পর টিম যাচাই করে মূল্য ও সময়সূচি ফোনে নিশ্চিত করবে; প্রতিটি আবেদনে রেফারেন্স নম্বর দেওয়া হবে।",
    excerptEn:
      "After you request, our team verifies and confirms price and schedule by phone; every request receives a reference number.",
  },
];

export function newsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}

export interface ResourceArticle {
  slug: string;
  titleBn: string;
  titleEn: string;
  summaryBn: string;
  summaryEn: string;
  paragraphsBn: string[];
  paragraphsEn: string[];
  updated: string;
}

export const resourceArticles: ResourceArticle[] = [
  {
    slug: "safe-pesticide-use",
    titleBn: "বালাইনাশক নিরাপদ ব্যবহারের নির্দেশনা",
    titleEn: "Safe pesticide use: the basics",
    summaryBn: "লেবেল পড়া, সুরক্ষা সরঞ্জাম এবং সঠিক মাত্রা — নিরাপদ ব্যবহারের মূল ধাপগুলো।",
    summaryEn: "Reading the label, protective equipment, and correct dosing — the essential steps.",
    paragraphsBn: [
      "বালাইনাশক কেনার আগে পণ্যের লেবেল ভালো করে পড়ুন। লেবেলে কোন ফসলে, কী মাত্রায় এবং কী সতর্কতার সঙ্গে ব্যবহার করতে হবে তা দেওয়া থাকে। লেবেলের নির্দেশনা ছাড়া কোনো পণ্য ব্যবহার করবেন না।",
      "ব্যবহারের সময় গ্লাভস, মাস্ক ও উপযুক্ত পোশাক পরুন। শিশু ও পশুপাখিকে স্প্রে করা জমি থেকে দূরে রাখুন এবং স্প্রে শেষে হাত-মুখ ভালোভাবে ধুয়ে নিন।",
      "নির্দিষ্ট ফসলের জন্য অনুমোদিত পণ্যই কিনুন এবং মাত্রা বাড়িয়ে ব্যবহার করবেন না — বেশি মাত্রা ফসলের ক্ষতি করে, পরিবেশ দূষণ করে এবং খরচ বাড়ায়। সন্দেহ থাকলে কৃষিবিশেষজ্ঞের পরামর্শ নিন।",
    ],
    paragraphsEn: [
      "Read the product label carefully before buying any pesticide. The label states which crop it is for, the dose, and the precautions to follow. Never use a product without its label instructions.",
      "Wear gloves, a mask, and suitable clothing while applying. Keep children and animals away from sprayed plots, and wash hands and face thoroughly afterwards.",
      "Buy only products approved for your specific crop, and never exceed the labelled dose — overdosing damages crops, pollutes the environment, and raises costs. When in doubt, ask an agricultural expert.",
    ],
    updated: "2026-12-05",
  },
  {
    slug: "fertilizer-basics",
    titleBn: "সারের সঠিক ব্যবহারের ভিত্তি",
    titleEn: "Fertilizer use: the fundamentals",
    summaryBn: "ফসল ও মাটি অনুযায়ী সার বেছে নেওয়া এবং সময়মতো প্রয়োগের সাধারণ নীতিমালা।",
    summaryEn: "Choosing fertilizer for your crop and soil, and applying it at the right time.",
    paragraphsBn: [
      "সার নির্বাচন ফসল, মাটির অবস্থা এবং মৌসুমের ওপর নির্ভর করে। একই পরিমাণ সার সব জমিতে সমানভাবে প্রযোজ্য নয়; আপনার জমির প্রয়োজন অনুযায়ী পছন্দ করুন।",
      "সার প্রয়োগের সময় গুরুত্বপূর্ণ: গাছের বৃদ্ধির সঠিক পর্যায়ে প্রয়োগ করলে সারের কার্যকারিতা বেশি হয় এবং অপচয় কমে। বৃষ্টির ঠিক আগে বা পানির স্রোতে ভেসে যাওয়ার আশঙ্কা থাকলে প্রয়োগ স্থগিত রাখুন।",
      "লেবেল ও প্যাকেটের নির্দেশনা অনুযায়ী মাত্রা ব্যবহার করুন। অতিরিক্ত সার খরচ বাড়ায় এবং মাটির উপর নেতিবাচক প্রভাব ফেলতে পারে। নির্দিষ্ট পরামর্শের জন্য কেন্দ্রের বিশেষজ্ঞের সঙ্গে কথা বলুন।",
    ],
    paragraphsEn: [
      "Fertilizer choice depends on the crop, soil condition, and season. The same quantity does not suit every plot; match the choice to your land's needs.",
      "Timing matters: applying at the right growth stage improves uptake and reduces waste. Avoid applying just before heavy rain or when runoff is likely.",
      "Follow the dose on the label and packaging. Excess fertilizer raises costs and can harm soil over time. For plot-specific advice, talk to an expert at a centre.",
    ],
    updated: "2026-12-05",
  },
  {
    slug: "preparing-for-drone-service",
    titleBn: "ড্রোন সেবা নেওয়ার আগে প্রস্তুতি",
    titleEn: "Preparing for a drone service visit",
    summaryBn: "আবেদন থেকে সেবা সম্পন্ন পর্যন্ত কী কী তথ্য ও প্রস্তুতি প্রয়োজন।",
    summaryEn: "What information and preparation a drone service needs, from request to completion.",
    paragraphsBn: [
      "ড্রোন সেবার আবেদনে আপনার মোবাইল নম্বর, জমির অবস্থান, ফসলের ধরন এবং আনুমানিক জমির পরিমাণ জানান। এই তথ্য দিয়ে টিম সঠিক মূল্য ও সময়সূচি নির্ধারণ করতে পারে।",
      "সেবার দিন জমিতে পৌঁছানোর পথ পরিষ্কার রাখুন এবং সম্ভব হলে মাঠে উপস্থিত থাকুন। গাছপালা, পশু ও মানুষের নিরাপত্তার জন্য অপারেটরের নির্দেশনা মেনে চলুন।",
      "সেবা সম্পন্ন হওয়ার পর অবস্থা ও আপনার মতামত রেকর্ড করা হয়। কোনো সমস্যা থাকলে কেন্দ্রে জানান — ফলো-আপ করা হয়।",
    ],
    paragraphsEn: [
      "In your drone-service request, provide your mobile number, plot location, crop type, and approximate land area. This lets the team quote accurately and schedule the visit.",
      "On the service day, keep the access path to the field clear and, if possible, be present. Follow the operator's safety instructions for people, animals, and vegetation.",
      "After completion, the job status and your feedback are recorded. Report any issue to the centre — follow-up is part of the service.",
    ],
    updated: "2026-12-05",
  },
];

export function resourceBySlug(slug: string): ResourceArticle | undefined {
  return resourceArticles.find((a) => a.slug === slug);
}
