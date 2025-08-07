import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */


  typescript: {
    ignoreBuildErrors: true, // Ignore TypeScript errors during build
  },

  reactStrictMode: false,

  // Environment variables that should be exposed to the browser
  env: {
    SERVER_URL: process.env.SERVER_URL,
  },

  experimental: {
    optimizePackageImports: ['@mantine/core', '@mantine/hooks'],
  },
};

export default nextConfig;
