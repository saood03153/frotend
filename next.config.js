const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fixes Windows "path with spaces" ENOENT error during build trace collection
  outputFileTracingRoot: path.join(__dirname, '../../'),
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
      { protocol: 'http', hostname: '**' },
    ],
  },
};

module.exports = nextConfig;
