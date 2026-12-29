import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: { "/*": ["./public/posts/*.md"] },
  trailingSlash: true,
  images: {
    unoptimized: true
  }
};

export default nextConfig;
