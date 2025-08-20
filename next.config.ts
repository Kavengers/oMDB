import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  env: {
    API_KEY: "c73be825"
  },
  images: {
    remotePatterns:[
      {
        hostname:"m.media-amazon.com"
      },
      {
        hostname:"img.omdbapi.com"
      },
      {
        hostname:"www.prokerala.com"
      }
    ]
  }
};

export default nextConfig;
