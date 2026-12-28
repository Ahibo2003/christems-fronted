import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/christems-fronted",
  assetPrefix: "/christems-fronted/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;