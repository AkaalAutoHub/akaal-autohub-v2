import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Photos are pre-sized (see lib/image-loader.ts): Workers can't resize at runtime.
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: [640, 960, 1280, 1920, 2560],
    imageSizes: [320],
  },
  // The trucks/semis/RVs page was removed at the owner's request (2026-11-16).
  async redirects() {
    return [{ source: "/fleet", destination: "/services", permanent: true }];
  },
};

export default nextConfig;
