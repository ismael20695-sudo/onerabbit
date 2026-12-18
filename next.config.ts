
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },

  outputFileTracingIncludes: {
    "/*": ["./app/data/*.json"],
  },
};

export default nextConfig;
