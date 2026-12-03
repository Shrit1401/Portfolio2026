import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["react-icons", "framer-motion"],
  },
  images: {
    // Serve images as the files themselves. Vercel's image optimizer is metered, and once the
    // team's quota runs out every optimized image 402s. Keep files in public/ web-sized
    // (<= 1920px wide, roughly 100-300 KB) and size remote images at their source (Sanity's
    // urlFor, Substack's w_ param). If this is turned back on, re-add the remotePatterns for
    // cdn.sanity.io, i.ytimg.com, substackcdn.com and substack-post-media.s3.amazonaws.com.
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/research", destination: "/posts", permanent: true },
      // Only the old page routes; /research/<slug>/<file> are article images in public/.
      { source: "/research/tag/:tag", destination: "/posts/tag/:tag", permanent: true },
      { source: "/research/:slug", destination: "/posts/:slug", permanent: true },
      { source: "/archive", destination: "/past", permanent: true },
      { source: "/work", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
