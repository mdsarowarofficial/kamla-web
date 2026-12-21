import type { NextConfig } from "next";

// Static export: `npm run build` writes the whole site to ./out, deployable on any static host.
// Security headers for hosts that read it are in public/_headers.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
