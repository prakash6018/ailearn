import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  // Turbopack is the default in Next.js 16. Empty config silences the
  // webpack-only warning while TF.js dynamic imports work fine under Turbopack.
  turbopack: {},
};

export default nextConfig;
