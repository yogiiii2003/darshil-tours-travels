import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Builds a fully static site into /out — host it anywhere (Netlify, Vercel, Hostinger, GitHub Pages…)
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
