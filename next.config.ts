import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@stack9ja/catalog"],
  turbopack: { root: path.resolve(process.cwd(), "..") },
};

export default nextConfig;
