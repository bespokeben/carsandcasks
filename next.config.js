/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.whiskybase.com',
      },
      {
        protocol: 'https',
        hostname: '**.bruichladdich.com',
      },
      {
        protocol: 'https',
        hostname: '**.thewhiskyexchange.com',
      },
    ],
  },
};

module.exports = nextConfig;
