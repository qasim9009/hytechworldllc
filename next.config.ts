import type { NextConfig } from "next";

/** The admin app keeps the photos of testimonials here. See src/lib/supabase.ts. */
const database = process.env.SUPABASE_URL?.trim() ?? "";

const nextConfig: NextConfig = {
  // Hides the round Next.js badge that would cover the phone menu during `npm run dev`.
  devIndicators: false,
  images: {
    qualities: [75, 85],
    // Steps that fit the layouts, so phones never download more than they show.
    imageSizes: [128, 192, 256, 320, 384, 480],
    deviceSizes: [640, 828, 1080, 1280, 1600, 2000, 2880],
    remotePatterns: URL.canParse(database)
      ? [new URL("/storage/v1/object/public/testimonials/**", database)]
      : [],
  },
};

export default nextConfig;
