/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/cloudbankin',
  devIndicators: false,
  reactStrictMode: false,
  images: { 
    unoptimized: true,
  },
  output: 'export',
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};


export default nextConfig;
