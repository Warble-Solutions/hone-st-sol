import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  allowedDevOrigins: ['digital.localhost', '*.localhost', 'localhost', '127.0.0.1'],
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
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },
    ],
  },
};

export default nextConfig;
