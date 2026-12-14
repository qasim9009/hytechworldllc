import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hides the round Next.js badge that would cover the phone menu during `npm run dev`.
  devIndicators: false,
  images: {
    qualities: [75, 85],
    // Steps that fit the layouts, so phones never download more than they show.
    imageSizes: [128, 192, 256, 320, 384, 480],
    deviceSizes: [640, 828, 1080, 1280, 1600, 2000, 2880],
  },
};

export default nextConfig;
