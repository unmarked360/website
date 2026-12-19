import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const LATER_ROUTES = [
  "/about",
  "/news",
  "/analysis",
  "/scouting",
  "/culture",
  "/search",
  "/stories/:slug",
  "/author/:slug",
];

const LOCALE_PREFIX = "fr|pt|it|es|de|tr|ru";

const nextConfig: NextConfig = {
  cacheComponents: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async redirects() {
    return [
      ...LATER_ROUTES.map((source) => ({
        source,
        destination: "/",
        permanent: false,
      })),
      ...LATER_ROUTES.map((source) => ({
        source: `/:lang(${LOCALE_PREFIX})${source}`,
        destination: "/:lang",
        permanent: false,
      })),
    ];
  },
};

export default nextConfig;

initOpenNextCloudflareForDev();
