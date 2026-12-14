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
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "easternscrapbuyers.com" }],
        destination: "https://www.easternscrapbuyers.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;