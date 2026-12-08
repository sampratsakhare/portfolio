import type { NextConfig } from "next";

/**
 * Static export so the site can be hosted anywhere (GitHub Pages, Vercel, Netlify).
 * For a GitHub Pages *project* site (username.github.io/repo-name), set
 * NEXT_PUBLIC_BASE_PATH=/repo-name at build time. The included workflow does this.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
