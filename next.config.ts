import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

// Point to the file we created in step 1
const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "fastly.picsum.photos",
      },
      {
        protocol: "https",
        hostname: "assets.aceternity.com",
      },
      {
        protocol: "https",
        hostname: "api.uifaces.co",
      },
    ],
  },
};

export default withNextIntl(nextConfig);
