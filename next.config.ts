import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Old routes keep working; the journey lives in the new places.
  async redirects() {
    return [
      { source: '/journal', destination: '/gallery', permanent: false },
      { source: '/look/:id', destination: '/gallery/:id', permanent: false },
    ];
  },
};

export default nextConfig;
