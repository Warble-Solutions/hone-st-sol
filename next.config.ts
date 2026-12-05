import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['digital.localhost', '*.localhost'],
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'honestsol.com',
      },
      {
        protocol: 'https',
        hostname: 'solutions.honestsol.com',
      },
    ],
  },
};

export default nextConfig;
