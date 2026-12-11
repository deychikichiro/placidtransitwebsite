import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets phones on the local Wi-Fi use the dev server (no effect in production)
  allowedDevOrigins: ["192.168.0.150"],
  // Hide the Next.js dev badge (it covers the mobile Call button in preview)
  devIndicators: false,
};

export default nextConfig;
