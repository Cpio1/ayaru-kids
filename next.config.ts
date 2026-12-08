import type { NextConfig } from "next";

/**
 * Static export (GitHub Pages / any static hosting).
 *
 * NEXT_PUBLIC_BASE_PATH:
 *   - ""            → site served from the domain root (custom domain, user.github.io repo)
 *   - "/repo-name"  → project site, served at https://user.github.io/repo-name/
 * The GitHub Actions workflow sets it automatically.
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
