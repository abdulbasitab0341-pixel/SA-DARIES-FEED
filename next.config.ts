import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Urdu is the default language.
  async redirects() {
    return [{ source: "/", destination: "/ur", permanent: false }];
  },
};

export default nextConfig;
