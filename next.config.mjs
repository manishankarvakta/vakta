/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com', 'dbogiobzhfooftgavaac.supabase.co'],
  },
  experimental: {
    serverActions: true,
  },
};

export default nextConfig;
