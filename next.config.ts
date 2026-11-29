import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      { hostname: "clinicainove.github.io" },
      { hostname: "bomjesusgas.github.io" },
      { hostname: "vidracariakibox.github.io" },
      { hostname: "alyaravidracaria.github.io" },
      { hostname: "vidracariamontabox.vercel.app" },
    ],
  },
};

export default nextConfig;
