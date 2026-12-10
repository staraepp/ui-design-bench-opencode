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
  async rewrites() {
    return [
      { source: "/1", destination: "/iterations/1.html" },
      { source: "/2", destination: "/iterations/2.html" },
      { source: "/3", destination: "/iterations/3.html" },
      { source: "/4", destination: "/iterations/4.html" },
      { source: "/5", destination: "/iterations/5.html" },
      { source: "/iterations", destination: "/iterations/index.html" },
      { source: "/iterations/", destination: "/iterations/index.html" },
    ];
  },
};

export default nextConfig;
