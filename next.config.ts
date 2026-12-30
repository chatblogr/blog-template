import type { NextConfig } from "next";

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").trim().replace(/\/+$/, "");
if (basePath && !/^(\/[A-Za-z0-9_-]+)+$/.test(basePath)) {
  throw new Error("NEXT_PUBLIC_BASE_PATH must be a path such as /blog");
}

const nextConfig: NextConfig = {
  basePath,
  outputFileTracingIncludes: { "/*": ["./public/posts/*.md"] },
  trailingSlash: true,
  images: {
    unoptimized: true
  }
};

export default nextConfig;
