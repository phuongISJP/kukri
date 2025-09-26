/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    ENV_TYPE: process.env.ENV_TYPE,
    COUNTRY_CODE: process.env.COUNTRY_CODE,
  },
  experimental: {
  },
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.accesstrade.vn',
      },
      {
        protocol: 'https',
        hostname: '*.accesstrade.co.id',
      },
      {
        protocol: 'https',
        hostname: '*.accesstrade.co.th',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
      {
        protocol: 'http',
        hostname: '*.asean-accesstrade.net',
      },
    ],
  },
};

module.exports = nextConfig;
