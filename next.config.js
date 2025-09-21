// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'miro.medium.com',
      'medium.com',
      'cdn-images-1.medium.com',
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'miro.medium.com',
      },
      {
        protocol: 'https',
        hostname: '*.medium.com',
      },
    ],
  },
}

module.exports = nextConfig