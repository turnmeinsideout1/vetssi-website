import { buildRedirects } from "./content/redirects.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Read once, at build time, so pages and middleware.ts can never disagree
  // about whether this deploy is the public release.
  env: {
    VETSSI_INDEXABLE: process.env.VETSSI_INDEXABLE ?? "",
    VETSSI_PREVIEW_OPEN: process.env.VETSSI_PREVIEW_OPEN ?? "",
  },
  async redirects() {
    return buildRedirects();
  },
};

export default nextConfig;
