import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Superseded routes stay reachable and pass link equity to the new pages.
    return [
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/projects/:slug", destination: "/work/:slug", permanent: true },
      { source: "/initiatives", destination: "/products", permanent: true },
      { source: "/ventures", destination: "/products", permanent: true },
      { source: "/awards", destination: "/recognition", permanent: true },
      { source: "/certifications", destination: "/recognition", permanent: true },
      { source: "/tools", destination: "/work", permanent: true },
      { source: "/writing", destination: "/journal", permanent: true },
      { source: "/writing/:slug", destination: "/journal/:slug", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
