# VetSSI

VetSSI — **Putting SSI Prevention into Practice.** A noncommercial
educational resource organised as two practical tools:

- **Patient-specific:** the Surgical Safety Checklist.
- **Location-specific:** six clinical posters, each with its clinical
  activities (including Additional Clinical Activities not on the printed
  poster) and a View Protocol link per activity.

They sit on a shared foundation: the Clinical Protocol Library (22 revised
protocols, with the 47 legacy protocols archived),
five procedure sheets adapted from procedures developed at Clinica Vezzoni,
and the SSI Definitions, Wound Classification and Surveillance framework.
The plan and the decisions behind it are in
[docs/phase-a-audit-and-mapping.md](docs/phase-a-audit-and-mapping.md) and
[docs/phase-b-architecture-proposal.md](docs/phase-b-architecture-proposal.md),
then simplified (the standalone Sequential Instructions section was retired):
[docs/simplification-step1-mapping.md](docs/simplification-step1-mapping.md)
and [docs/simplification-clinical-review.md](docs/simplification-clinical-review.md).
The revised protocols and their mapping are described in
[docs/VetSSI-Protocols-V2-Implementation-Report.md](docs/VetSSI-Protocols-V2-Implementation-Report.md).

> **Branch `vetssi-org-preview` is a private review preview.** The protocols,
> sheets, checklist and posters are drafts pending clinical approval. Do not publish, push to a public remote, or
> change DNS without authorisation. See [DOMAIN_MIGRATION.md](DOMAIN_MIGRATION.md).

## Running it

```bash
npm install
npm run dev     # http://localhost:3000 (builds the poster ZIP first)
npm run build   # production build (builds the poster ZIP first)
npm run lint
npm run checklist-pdf -- http://localhost:3000   # re-render the checklist PDF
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
content/topics.mjs      Stable topic links /t/<slug> (activity links), 307s
content/posters.ts      Six posters: verbatim poster text, additional
                        (online-only) activities, release metadata
content/instructions.ts Internal record: where each former sequential
                        instruction's text lives and which activity reaches it
content/downloads.ts    Static download paths
lib/catalog.ts          Build-time validation of every topic/poster/instruction
                        link, and "used in" helpers
next.config.mjs         Redirects, topic links, checklist-PDF freshness check
docs/VetSSI-Protocols-V2/ The 22 revised protocols (authoritative source,
                        parsed at build time; internal notes below each
                        file's `---` rule are never published)
content/protocol-library.mjs  Protocol registry, legacy map and legacy redirects
lib/clinical-protocols.ts     Strict build-time parser for the revised protocols
data/protocols.ts       The 47 legacy (V1) protocols, archived unchanged
data/pathways.ts, data/roles.ts   Labels and filters for the legacy archive
data/                   SSI Definitions framework (preserved)
public/downloads/       Poster PNGs, checklist PDF (+ hash manifest); the poster
                        ZIP is generated and git-ignored
scripts/                build-poster-zip.mjs, render-checklist-pdf.mjs
content/ARCHIVED.md     What else is in content/ and why it is unpublished
```

Routes: `/`, `/checklist`, `/posters`, `/posters/<slug>` (6),
`/protocols`, `/protocols/<slug>` (22 revised protocols),
`/protocols/legacy`, `/protocols/legacy/<slug>` (47, archived; the old
`/protocols/<legacy-slug>` URLs redirect), `/t/<slug>` (topic redirects), `/procedures`, `/procedures/<slug>` (5),
`/ssi-definitions/**` (preserved), `/about`, `/contributors`, and `/review`
(preview only). `/instructions` redirects to `/posters`.

### Topic links and QR codes

Each poster's QR code encodes its poster page, `https://vetssi.org/posters/<slug>`
(code files in `docs/poster-qr-codes/`). The page lists the poster's
activities and links each to its protocol.

Every printed poster activity has a topic link, e.g. `vetssi.org/t/skin-prep`,
served as a 307 redirect to the current destination in `content/topics.mjs`:
the revised protocol for the activity (a `#stage-N` anchor where one protocol
covers several activities). The activity's View Protocol link uses the same URL.
A gap topic (no protocol yet; none at present) keeps an interim destination
and its card shows "Protocol in development". Earlier artwork printed one QR
code per activity with these URLs, so they stay live. To change where an
activity leads (for example when a closure protocol is written), change the
topic's `href`. The build fails if any destination route, `#anchor` or
protocol slug does not exist.

### Downloads

The poster ZIP is rebuilt by `predev` and `prebuild`. The checklist PDF is
rendered from the `/checklist` print view by headless Chrome or Edge and
committed together with `public/downloads/checklist-pdf.json`, which records a
hash of the checklist source and its release metadata. A production build
fails (in `next.config.mjs`) if the checklist changed since the PDF was
rendered: run `npm run checklist-pdf` against `npm run dev` and commit the
result.

### Editing a sheet

Edit the markdown in `content/sheets/`. Supported syntax: `# Title`, a
`Status | Detail` line, `## Section`, `- bullet`, `1. step`, plain paragraphs,
and a final `Reference: …` line. The checklist adds `Printable fields: …`,
`## STAGE — timing` and `- [ ] item`. Anything else fails the build, as does a
checklist that is not 7/8/6 items.

### Approval

Posters carry their own release metadata in `content/posters.ts`. Their draft
banners follow the same rules as the sheets.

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
