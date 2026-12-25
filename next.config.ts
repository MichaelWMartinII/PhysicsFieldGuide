import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds a fully static site into out/ for Cloudflare Pages.
// Without it, the build targets `next start` (the current laptop deployment).
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = staticExport
  ? {
      output: "export",
      // The finished site goes here, but Next still uses .next as its workspace and replaces
      // the build that `next start` serves. Run a normal build again before starting the server.
      distDir: ".next-export",
      images: { unoptimized: true },
      trailingSlash: true,
    }
  : {};

export default nextConfig;
