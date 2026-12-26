/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
      },
    ],
  },
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/kennisbank/apk-keuring-lichtenvoorde',
        destination: '/diensten/apk-keuring',
        permanent: true,
      },
      {
        source: '/diensten/airco-service',
        destination: '/diensten/remmen-wielophanging',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
