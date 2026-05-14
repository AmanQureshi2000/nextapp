import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',  // This creates optimized production build
  poweredByHeader: false,
  /* config options here */
  reactCompiler: true,
};

export default nextConfig;
