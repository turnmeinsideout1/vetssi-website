/**
 * Site-wide constants.
 *
 * SITE_URL is the planned canonical production domain. It is used for
 * canonical tags, Open Graph URLs, JSON-LD and the sitemap. Changing it does
 * not move the site: DNS and redirects are configured at the host, and are
 * deliberately not activated yet (see DOMAIN_MIGRATION.md).
 */
export const SITE_URL = "https://vetssi.com";

/**
 * Indexing and public release are opt-in. Every deploy that is not the
 * authorised public release is treated as a private review preview: it is
 * noindexed, password-protected by middleware.ts, and shows the preview banner.
 */
export const isPublicRelease = process.env.VETSSI_INDEXABLE === "true";
