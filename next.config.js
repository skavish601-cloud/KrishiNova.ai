/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Add Supabase Storage hostname here once the project's storage domain is finalized
    remotePatterns: [],
  },
}

module.exports = nextConfig
