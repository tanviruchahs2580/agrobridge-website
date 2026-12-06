import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Build-time values inlined into server code. Netlify does not expose
  // netlify.toml variables (or deploy-context URLs) to functions at
  // runtime, so lead-delivery settings are fixed per deploy here.
  env: {
    LEAD_DELIVERY_MODE: process.env.LEAD_DELIVERY_MODE ?? "",
    LEAD_FORMS_ORIGIN:
      (process.env.CONTEXT === "production" ? process.env.URL : process.env.DEPLOY_PRIME_URL) ?? "",
  },
  outputFileTracingRoot: projectRoot,
  // Renamed/merged URLs (e.g. /about/compliance) redirect in proxy.ts
  // ROUTE_ALIASES — not here, because on Netlify the proxy rewrites BN
  // paths before next.config redirects are evaluated.
  // Security baseline. CSP + HSTS are set in proxy.ts; the remaining
  // static headers live here.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo-*",
      },
    ],
  },
};

export default nextConfig;
