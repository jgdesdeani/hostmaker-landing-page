import type { NextConfig } from "next";

// Landing estática: `next build` deja la web completa en /out, lista para
// cualquier hosting de archivos (Vercel, Netlify, GitHub Pages…).
const nextConfig: NextConfig = {
  output: "export",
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
