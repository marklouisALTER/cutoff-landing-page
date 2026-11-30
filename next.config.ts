import type { NextConfig } from "next";

// Static site: `pnpm build` writes plain HTML/CSS/JS to `out/` (any static host works).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // reason: the image optimizer needs a server; screens are pre-sized WebP files in public/.
  images: { unoptimized: true },
};

export default nextConfig;
