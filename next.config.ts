import type { NextConfig } from "next"

import { basePath } from "./lib/base-path"

// Static export for GitHub Pages, served from a project sub-path
// (https://<user>.github.io/portfolio/). Set NEXT_PUBLIC_BASE_PATH="" for
// local dev/preview so the site still works at the domain root.
const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
}

export default nextConfig
