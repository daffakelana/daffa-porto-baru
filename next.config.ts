import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: { bodySizeLimit: "9mb" },
  },
  outputFileTracingIncludes: {
    "/*": ["./data/portfolio.sqlite"],
    "/media/*": ["./media/**/*"],
  },
};

export default nextConfig;
