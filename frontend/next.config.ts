import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Das Studio-Paket aus dem Workspace liegt als TypeScript vor und wird mitkompiliert.
  transpilePackages: ["@onboarding-hub/studio"],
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
};

export default nextConfig;
