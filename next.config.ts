import type { NextConfig } from "next"
import path from "node:path"

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  turbopack: {
    root: path.resolve(".."),
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
}

export default config
