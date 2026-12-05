import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AgroBridge",
    short_name: "AgroBridge",
    description:
      "Integrated Agricultural Services & Technology Platform — কৃষকের সব প্রয়োজন, এক প্ল্যাটফর্মে।",
    lang: "bn",
    start_url: "/bn",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#166534",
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
