import type { MetadataRoute } from "next";
import { SITE_URL, isPublicRelease } from "@/lib/site";

/**
 * Every deploy other than the authorised public release is a private review
 * preview of draft clinical content: it disallows crawling entirely (and is
 * also password-protected by middleware.ts — robots alone is not access
 * control).
 *
 * Set VETSSI_INDEXABLE=true only on the deploy that serves the canonical
 * domain, and only after release is authorised.
 */
export default function robots(): MetadataRoute.Robots {
  if (!isPublicRelease) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
