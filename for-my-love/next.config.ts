import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Serve photos as-is so local uploads, base64 previews, and external URLs all work out of the box.
    unoptimized: true,
  },
};

export default nextConfig;
