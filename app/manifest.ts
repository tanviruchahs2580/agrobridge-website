import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AgroBridge",
    short_name: "AgroBridge",
    description:
      "Integrated Agricultural Services & Technology Platform — সমন্বিত কৃষিসেবা ও প্রযুক্তি প্ল্যাটফর্ম।",
    lang: "bn",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0e5a3c",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
