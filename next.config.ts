import type { NextConfig } from "next";

const isGhPages = process.env.GITHUB_PAGES === "true";
const basePath = isGhPages ? "/portfolio-site" : "";

const nextConfig: NextConfig = {
  // Server runtime enables /api/contact (Resend). Static export remains available via GITHUB_PAGES=true.
  ...(isGhPages ? { output: "export" as const } : {}),
  trailingSlash: true,
  basePath,
  assetPrefix: isGhPages ? "/portfolio-site/" : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
