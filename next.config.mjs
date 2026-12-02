import { buildRedirects } from "./content/redirects.mjs";
import { buildTopicRedirects } from "./content/topics.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Read once, at build time, so pages and middleware.ts can never disagree
  // about whether this deploy is the public release.
  env: {
    VETSSI_INDEXABLE: process.env.VETSSI_INDEXABLE ?? "",
    VETSSI_PREVIEW_OPEN: process.env.VETSSI_PREVIEW_OPEN ?? "",
  },
  async redirects() {
    // Topic links (/t/<slug>) are 307s so their destinations can change later.
    return [...buildRedirects(), ...buildTopicRedirects()];
  },
};

export default nextConfig;
