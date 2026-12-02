import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 90 is used for the About avatar so the sharpened photo keeps its detail.
    qualities: [75, 90],
  },
};

export default nextConfig;
