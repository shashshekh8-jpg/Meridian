/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { domains: ['localhost'] },
  // CORS handled by the receiving backend server
};
module.exports = nextConfig;
