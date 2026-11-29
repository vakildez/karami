import type { NextConfig } from "next";

/**
 * STATIC_EXPORT=1  → static build for GitHub Pages (repo: karami)
 *   - output: "export" produces ./out with plain HTML
 *   - basePath "/karami" matches https://<user>.github.io/karami/
 *   - images must be unoptimized (no server runtime on Pages)
 */
const isStaticExport = process.env.STATIC_EXPORT === "1";
const basePath = "/karami";

const nextConfig: NextConfig = {
  output: isStaticExport ? "export" : "standalone",
  ...(isStaticExport ? { basePath, images: { unoptimized: true } } : {}),
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
