import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Partial Prerendering (PPR) now rides on cacheable RSC segments.
   * Enabling cacheComponents keeps the shell static and streams slow
   * data separately.
   */
  cacheComponents: true,
  experimental: {
    /**
     * Server Actions can now opt into larger request bodies without
     * writing custom API handlers.
     */
    serverActions: {
      bodySizeLimit: "4mb",
    },
  },
  /**
   * The compiler now strips console logs in production builds and
   * tree-shakes imported helpers for smaller bundles.
   */
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    /**
     * Avoid root inference when parent directories also contain lockfiles.
     * Keeps Turbopack scoped to this workspace.
     */
    root: "/home/manthan/Documents/nextjs15/demo-next15",
  },
};

export default nextConfig;
