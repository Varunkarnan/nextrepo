/** @type {import('next').NextConfig} */

import dynamic from "next/dynamic";


const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.dog.ceo",
      },
    ],
  },
};

module.exports = nextConfig;

