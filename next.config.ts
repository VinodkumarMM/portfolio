import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'zeonytechnologies.com',
      },
      {
        protocol: 'https',
        hostname: 'www.zeonytechnologies.com',
      },
    ],
  },
  transpilePackages: ['three'],
};

export default nextConfig;
