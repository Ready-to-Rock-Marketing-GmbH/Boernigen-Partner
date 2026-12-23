import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { inlineCss: true },
  // Eigener Projektordner: sonst sucht Turbopack das Projekt im Landingpage-Ordner darüber
  turbopack: { root: __dirname },
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      // Alte WordPress-Adressen
      { source: "/testiti", destination: "/", permanent: true },
      { source: "/allgemein/hallo-welt", destination: "/steuerwissen", permanent: true },
      { source: "/allgemein/:path*", destination: "/steuerwissen", permanent: true },
      { source: "/feed", destination: "/steuerwissen", permanent: true },
      { source: "/datenschutz", destination: "/datenschutzerklaerung", permanent: true },
      { source: "/ueber-uns", destination: "/kanzlei", permanent: true },
      { source: "/blog", destination: "/steuerwissen", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
