# VetSSI

VetSSI — **Putting SSI Prevention into Practice.** A noncommercial
educational resource: five printable procedure sheets and a surgical safety
checklist, adapted from procedures developed at Clinica Vezzoni, plus the SSI
Definitions, Wound Classification and Surveillance framework.

> **Branch `vetssi-org-preview` is a private review preview.** All six sheets are
> drafts pending clinical approval. Do not publish, push to a public remote, or
> change DNS without authorisation. See [DOMAIN_MIGRATION.md](DOMAIN_MIGRATION.md).

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

Next.js 14 (App Router) · TypeScript (strict) · Tailwind CSS 3 · lucide-react.
No database, no CMS, no authentication. All content is typed data compiled into
the build, so every page is statically generated.

## The architecture (vetssi-org-preview)

```
content/sheets/*.md     Clinical text, exactly as supplied for review (01–06)
content/sheets/clinical-review.md   Reviewer questions (preview-only /review page)
lib/sheets.ts           Strict build-time parser + per-sheet release metadata
lib/site.ts             SITE_URL (vetssi.com) and the public-release flag
middleware.ts           Basic-auth gate for every non-public deploy (fails closed)
content/redirects.mjs   Retired V1/V2 routes -> closest new resource
data/                   SSI Definitions framework (preserved)
content/ARCHIVED.md     What else is in content/ and why it is unpublished
```

Routes: `/`, `/checklist`, `/procedures`, `/procedures/<slug>` (5),
`/ssi-definitions/**` (preserved), `/about`, and `/review` (preview only).

### Editing a sheet

Edit the markdown in `content/sheets/`. Supported syntax: `# Title`, a
`Status | Detail` line, `## Section`, `- bullet`, `1. step`, plain paragraphs,
and a final `Reference: …` line. The checklist adds `Printable fields: …`,
`## STAGE — timing` and `- [ ] item`. Anything else fails the build, as does a
checklist that is not 7/7/6 items.

### Approval

Release metadata is per sheet in `lib/sheets.ts` (`revision`, `revisionDate`,
`status`, `approval`). Only set `status: "approved"` with an `approval` record
after explicit clinical approval of that revision; the build enforces that the
two agree. The draft banners disappear per sheet when approved.

### Preview access

Set `PREVIEW_BASIC_AUTH="user:password"` on the host. Without
`VETSSI_INDEXABLE=true` the site is noindexed and password-protected; a
production build with no credentials configured serves 503.

To run an open (password-free) preview, set `VETSSI_PREVIEW_OPEN=true`
instead. It stays noindexed and keeps the preview banner and `/review`.
The `vetssi-website-v3` Netlify site runs this way.

## Accessibility

Semantic HTML, contiguous heading levels, keyboard-operable controls (practice
accordions are native `<details>`), a visible focus ring on every focusable
element, a skip link, no information conveyed by colour alone, reduced-motion
support, and no text below 11px.

Every sheet has a print / save-as-PDF button; printouts carry the title,
revision, review status, draft banner and attribution. The checklist prints on
one A4 or Letter page with blank patient fields and empty boxes (ticks never
print).

## Testing

There is no test runner in the project. Verification for the V2 rebuild was
done with throwaway Puppeteer scripts against a production build — a link
crawl, a redirect check, a responsive/a11y sweep (31 routes × 3 widths) and 29
interaction tests. Results are recorded in
[MIGRATION.md §8](MIGRATION.md#8-verification-performed). Worth making
permanent if this moves past prototype.
