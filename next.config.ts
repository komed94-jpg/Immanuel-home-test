import type { NextConfig } from "next";

const deployedAt = process.env.NEXT_PUBLIC_DEPLOYED_AT || new Date().toISOString();

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: [{source: "/videos/prodigal-son-0644e5e829e4.mp4", destination: "https://immanueldigital.com/assets/films/prodigal-son-0644e5e829e4.mp4"}]
    };
  },
  env: {
    NEXT_PUBLIC_DEPLOYED_AT: deployedAt,
  },
};

export default nextConfig;
