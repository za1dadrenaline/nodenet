
import type { NextConfig } from "next";


const nextConfig: NextConfig = {

  async headers() {
  return [{
    source: "/(.*)",
    headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ],
  }];
},

  // Disable the X-Powered-By response header.
  poweredByHeader: false,

  // Enable React strict mode.
  reactStrictMode: true,

  // Keep trailing slash behavior consistent.
  trailingSlash: false,
};

export default nextConfig;
