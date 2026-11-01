
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Disable the X-Powered-By response header.
  poweredByHeader: false,

  // Enable React strict mode.
  reactStrictMode: true,

  // Keep trailing slash behavior consistent.
  trailingSlash: false,
};

export default nextConfig;
