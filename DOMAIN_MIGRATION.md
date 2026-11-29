# VetSSI.org domain migration: prepared, NOT activated

Nothing in this document has been applied to DNS or hosting. Every step below
needs explicit authorisation from the domain owner, and the public release of
the clinical content needs clinical approval first.

## Target

| Host | Role |
| --- | --- |
| `https://vetssi.org` | Canonical production domain (apex). **Confirm www preference with the owner.** |
| `https://www.vetssi.org` | 301 → `https://vetssi.org` (path and query preserved) |
| `https://vetssi.com`, `https://www.vetssi.com` | Retained. 301 → `https://vetssi.org` (path and query preserved) |

What the code already does on this branch:

- `lib/site.ts`: `SITE_URL = "https://vetssi.org"`. Canonical tags, Open Graph
  URLs, JSON-LD, sitemap and robots all derive from it. If the owner prefers
  `www`, change that one constant.
- `content/redirects.mjs`: retired V1 routes (vetssi.com today) and V2 preview
  routes map to the closest new resource, so `vetssi.com/protocols/hand-hygiene`
  → `vetssi.org/protocols/hand-hygiene` → `/procedures/surgical-team-preparation#routine-hand-hygiene`.
  That is a deliberate two-hop path across hosts (host redirect, then route
  redirect); avoid adding a third.
- Indexing and access: every deploy without `VETSSI_INDEXABLE=true` is noindexed
  (robots.txt, meta robots, `X-Robots-Tag`) **and** password-protected by
  `middleware.ts` (`PREVIEW_BASIC_AUTH="user:password"`; it fails closed if unset).

## Steps at release (in order, each authorised)

1. Confirm ownership and registrar access for vetssi.org and vetssi.com.
2. Export the current DNS zones for both domains. **Preserve all email records**
   (MX, SPF/TXT, DKIM, DMARC, any verification TXT) exactly.
3. Add vetssi.org (+ www) to the production Netlify site as the primary domain;
   keep vetssi.com (+ www) as domain aliases. Wait for TLS certificates to be
   issued for all four hosts.
4. Add host-level redirects in `netlify.toml` (alias domains → primary, 301,
   `force = true`), e.g.:

   ```toml
   [[redirects]]
     from = "https://vetssi.com/*"
     to = "https://vetssi.org/:splat"
     status = 301
     force = true
   [[redirects]]
     from = "https://www.vetssi.com/*"
     to = "https://vetssi.org/:splat"
     status = 301
     force = true
   [[redirects]]
     from = "https://www.vetssi.org/*"
     to = "https://vetssi.org/:splat"
     status = 301
     force = true
   ```

   Netlify preserves the query string on these by default. Netlify's
   "primary domain" setting can do the same automatically; use one mechanism,
   not both.
5. On the production deploy only: set `VETSSI_INDEXABLE=true`, remove
   `PREVIEW_BASIC_AUTH`. Confirm `/review` returns 404 and the preview banner is gone.
6. Verify: `curl -sI` each host over http and https → single 301 to the
   canonical URL, then 200; no loops, no chains beyond the documented two hops;
   TLS valid on all hosts; `/robots.txt` allows and points to
   `https://vetssi.org/sitemap.xml`; canonical/OG URLs on a sample of pages;
   JSON-LD on a definition page.
7. Search Console: add and verify the vetssi.org property (the verification
   tag in `app/layout.tsx` is for the existing vetssi.com property), submit the
   sitemap, and use the Change of Address tool from vetssi.com.
8. Analytics: the site currently has none. If any is added, configure it for
   the new host and keep it off the checklist page interactions (the checklist
   must not capture data).

## Open questions for the owner

- www or apex for the canonical host?
- Where is vetssi.org registered, and who controls its DNS?
- Which mail provider uses the vetssi.com zone (records to preserve)?
