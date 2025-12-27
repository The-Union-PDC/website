import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Enable modern formats (WebP, AVIF) for better compression
    formats: ['image/avif', 'image/webp'],
    // Device sizes for responsive images
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    // Image sizes for different use cases
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Enable image optimization
    minimumCacheTTL: 60,
  },
  // Enable compression
  compress: true,
};

export default nextConfig;
