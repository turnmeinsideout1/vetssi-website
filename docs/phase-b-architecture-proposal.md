# VetSSI.com: Phase B architecture proposal

Prepared 1 December 2026. This plan is for approval only. No website changes
will be made until it is approved and decisions D1–D8 (§8) are answered.
The evidence for this plan is in `phase-a-audit-and-mapping.md`.

## 1. Approach

The work builds on the `vetssi-org-preview` branch. That branch already has
the right foundations: per-sheet approval tracking, draft banners, a printable
checklist, a validated redirect map, and a protected preview. The work adds
the three spheres around it and **brings the 47 V1 protocols back at their
original URLs** as the Clinical Protocol Library.

Each piece of content gets one role and one canonical copy:

| Layer | Content | Source of truth |
|---|---|---|
| Patient-specific | Surgical Safety Checklist | `content/sheets/06-checklist.md` (unchanged) |
| Location-specific | Six posters | New `content/posters.ts`: poster text transcribed verbatim, plus image paths |
| Task-specific | Sequential instructions index | New `content/instructions.ts`. This is an index that points to existing sheet sections and protocol step lists. It contains no new clinical text. |
| Shared foundation | Clinical Protocol Library (47) | `data/protocols.ts` restored from `main`, unmodified |
| Concise procedures | 5 procedure sheets | `content/sheets/01–05.md` (unchanged). These are the source for most task instructions. |
| Stable links | Topic registry | New `content/topics.ts`. One entry per QR or topic link. |

## 2. Site map

```
/                              Redesigned homepage (three spheres)
/checklist                     Unchanged, plus a direct PDF download
/posters                       Poster collection (preview, download each, download all)
/posters/<slug>                Six poster pages
/instructions                  Task-specific sequential instructions index
/procedures, /procedures/<slug> Unchanged (5 sheets)
/protocols                     Clinical Protocol Library index (restored)
/protocols/<slug>              47 protocols at their original live URLs (restored)
/t/<topic>                     Stable topic links, used by QR codes and on-site links
/ssi-definitions/**            Unchanged (Definitions, Wound Classification, Surveillance)
/about, /contributors          Unchanged
/review                        Preview only: adds poster and mapping review questions
```

Poster slugs, in workflow order:

1. `instrument-processing`
2. `changing-area`
3. `patient-preparation`
4. `theatre-entrance`
5. `operating-theatre`
6. `recovery`

**Navigation:** Checklist · Posters · Instructions · Protocol Library · SSI
Definitions · About.

**Not restored:** V1 `/roles`, `/contamination-pathways`, `/videos` (no video
files exist) and `/resources` (its download buttons have no files). They keep
their current redirects unless you want them back.

## 3. Pages

### Homepage

The headline and supporting copy follow the brief. Three cards follow the
brief's text and your diagram:

| Card | Primary action | Goes to |
|---|---|---|
| Patient-specific | Download Checklist | Direct PDF, with a secondary link to view `/checklist` |
| Location-specific | Explore Posters | `/posters` |
| Task-specific | Explore Instructions | `/instructions` |

Below the cards sits a secondary band, "Explore the Clinical Protocol Library",
followed by the existing Definitions, Classification and Surveillance block.
There is no protocol list on the homepage. The page reuses the current design
tokens (navy, steel, cream, serif headings) and the `components/v2` primitives.

### Poster collection: `/posters`

- A responsive grid of the six posters in workflow order. Each shows a thumbnail, title, location, and a one-line objective (the poster's own subtitle).
- Each poster has a **Download** button. The page has a **Download all (ZIP)** button.
- Thumbnails open the poster page. Nothing requires registration.
- A persistent banner reads "Clinical review draft — not for clinical use. QR codes shown in the artwork are not functional." The banner disappears per poster only when that poster's approval is recorded, using the same mechanism as the sheets.

### Poster pages: `/posters/<slug>`

Each page shows:

- the location name and clinical objective
- a poster preview at readable size, opening full size on click
- a download button
- each **clinical activity as native HTML**: a heading, the check-marked actions in the poster's exact wording, and its **topic link** (`/t/<topic>`)
- for each activity, links to the relevant instruction and to the supporting protocol
- previous and next poster navigation

The page text is searchable and accessible, and does not depend on the image.
Activities flagged as gaps show "Detailed guidance in development", linking to
the interim destination. In the preview they are labelled as gaps.

### Sequential instructions: `/instructions`

This page indexes the task rows from the mapping (Phase A §3). Each task card
shows:

- the task name
- the location
- where the steps currently live: a sheet section, or protocol steps
- a status label: Available / Interim / In development

**No new instructions are written.** Steps are shown as numbered only where
the source already numbers or orders them. Examples are the 8-step surgical
hand preparation in sheet 03, and the stage order of sheet 01. Each task page
anchor is set up so it can later hold preparation, steps, reminders,
illustrations and video without changing its URL.

### Clinical Protocol Library: `/protocols`, `/protocols/<slug>`

- `data/protocols.ts` and the protocol page from `main` are restored unchanged, rebuilt with the current layout.
- The 47 V1 redirects are removed from `content/redirects.mjs`. The 9 V2-only redirects stay.
- The original titles, metadata, canonical URLs, JSON-LD and OG images are kept, so SEO is preserved.
- Each protocol page gets a "Used in" block listing the posters and instructions that link to it.
- A library-wide notice is added whose wording depends on decision D1.

### Checklist

The checklist content and interaction are untouched. A direct **Download
Checklist (PDF)** link is added. The PDF is rendered from the existing print
view by a script, so it matches the print view exactly. The build fails if the
checklist markdown changes without the PDF being regenerated: a content hash
is stored next to the PDF. The PDF carries the draft banner until approval.

## 4. Stable topic URLs and QR codes

**Mechanism.** `content/topics.ts` maps a short slug to:

- the printed label
- the poster(s) it appears on
- the current destination
- a status: direct, partial or gap

Each `/t/<slug>` is served as a **307 temporary redirect** to the current
destination. 307 rather than 301 matters: browsers cache 301s permanently,
which would stop a printed code from following a later change of destination.

Online activity links use the same `/t/<slug>` URLs, so web links and QR codes
always agree. A build check confirms that every destination route and `#anchor`
exists. It reuses the existing deep-link validation in `lib/sheets.ts`.

Proposed slugs. 23 QR labels across the six posters give 23 topics:

| Poster | Topics |
|---|---|
| 1 | `cleaning`, `inspection`, `packaging`, `sterilisation`, `traceability` |
| 2 | `surgical-clothing`, `surgical-cap`, `surgical-mask` |
| 3 | `iv-access`, `clipping`, `skin-prep`, `prophylaxis` |
| 4 | `theatre-access`, `door-control`, `theatre-footwear` |
| 5 | `sterile-field`, `implants`, `technique`, `closure-protocol`, `prophylaxis-redosing` |
| 6 | `wound-protection`, `recovery-support`, `owner-instructions` |

Example: `vetssi.com/t/skin-prep`. Posters 3 and 5 both print the label
"Prophylaxis" but cover administration and redosing respectively, so they get
separate slugs.

**QR codes.** The QR codes in the prototype images are ignored. As an optional
deliverable, real QR codes can be generated for each topic URL (SVG, one sheet
per poster) for the poster designer. They are generated only after the domain
is confirmed (D3).

## 5. Downloads

| File | Location | How |
|---|---|---|
| Individual posters | `public/downloads/posters/0N-<slug>-DRAFT.png` | Copied from `/posters` and renamed. "DRAFT" stays in the filename until approval. |
| All posters | `public/downloads/vetssi-posters-DRAFT.zip` | Built by a prebuild script. Includes a README that states draft status and that the QR codes do not work. |
| Checklist | `public/downloads/vetssi-surgical-safety-checklist.pdf` | Rendered from the print view (see §3) |

These are plain static files on public URLs, with no registration. The
preview's access gate (basic-auth or open mode) still applies until release.

## 6. Preservation and validation

- Unchanged: `/procedures/**`, `/ssi-definitions/**`, `/about`, `/contributors`, approval tracking, draft banners, print styles, the redirect map (apart from the 47 V1 entries removed), noindex, and the preview gate.
- The sitemap adds `/posters/**`, `/instructions` and `/protocols/**`. It does not add `/t/**`.
- Phase D checks:
  - lint and production build
  - a link crawl
  - every `/t/<slug>` resolving to a live route and anchor
  - all 47 `/protocols/<slug>` returning 200
  - the checklist PDF, each poster download and the ZIP downloading without auth in open-preview mode
  - a 3-width responsive and accessibility sweep
  - draft labels present on every draft resource
  - a grep diff showing no clinical text changed in `content/sheets` or `data/protocols.ts`

  These follow the existing throwaway Puppeteer approach (`MIGRATION.md §8`), unless you want a permanent test setup.

## 7. Dependencies and missing assets

| Item | Needed for | Blocking? |
|---|---|---|
| Print-resolution poster files (PDF or ≥3500 px) | Final print downloads | No for the preview. Yes for release. |
| Dr. Verwilghen's hand hygiene posters, plus permission | Hand hygiene destinations | No. Interim destination is sheet 03. |
| Clinical check of the poster text transcriptions | Native poster content | Yes, before release |
| Approval records for the posters, checklist and sheets | Removing draft labels | Yes, before release |
| Dev dependencies: `puppeteer` (checklist PDF), `fflate` (ZIP), optionally `qrcode` | Downloads, QR sheet | No |

## 8. Decisions needed before Phase C

| # | Decision | Recommendation |
|---|---|---|
| **D1** | Restore the 47 V1 protocols publicly at `/protocols/<slug>`? This reverses the previous brief, which hid them, and §6 of the audit lists where they differ from the newer sheets. | **Restore**, labelled "Legacy protocol — under clinical review". Topic links point first to the newer sheet section, with the protocol linked as "further reading". |
| **D2** | The *Closure Protocol* QR destination | Sheet 04 §Irrigation, the lavage guidance, which the checklist Sign Out item also references. V1 `closure-technique` would be linked as further reading. |
| **D3** | The permanent domain to encode in QR codes: vetssi.com (as on the posters and in `SITE_URL`) or vetssi.org (as in `DOMAIN_MIGRATION.md`)? | vetssi.com, matching the poster artwork |
| **D4** | What to do with the gaps G1–G5 and G7–G8 (footwear, traceability, recovery app, normothermia and others) | Keep the poster wording, link to the interim destination, and show "in development". G1 (footwear) has no related content at all, so confirm whether its QR code should go to OR discipline. |
| **D5** | Poster 6 title | Use the artwork's "Postoperative Care" on the poster, with "Recovery and Hospitalisation" as the location name |
| **D6** | Spelling convention | Keep each source's spelling as supplied (British on the posters, American on the sheets) and standardise later |
| **D7** | The checklist is labelled draft 0.1 in the repository, but the brief calls it approved | Keep the draft label until an approval record is entered |
| **D8** | Restore V1 `/roles`, `/contamination-pathways`, `/videos`, `/resources`? | No. Keep the current redirects. |

### Decisions recorded (1 December 2026)

| # | Decision |
|---|---|
| D1 | Restore all 47 protocols unchanged at their original URLs, labelled "Legacy protocol — under clinical review". Topic links go first to the newer sheet section, with the protocol as further reading. |
| D2 | *Closure Protocol* → sheet 04 §Irrigation for now. A dedicated closure protocol will be added later. Changing the `/t/closure-protocol` destination then needs no reprint. |
| D3 | vetssi.com for QR codes and topic links |
| D4 | Gaps: keep the poster wording, add an interim link to the nearest content, and mark "detailed guidance in development". Footwear → OR discipline. |
| D5 | Poster title "Postoperative Care", location name "Recovery and Hospitalisation" |
| D6 | Keep each source's spelling as supplied. Standardise later. |
| D7 | The checklist keeps its draft label until an approval record is entered |
| D8 | Roles, Contamination Pathways, Videos and Resources stay redirected for now |

## 9. Phase C order of work, after approval

1. Restore the protocol library and update the redirects. Verify that all 47 URLs return 200.
2. Add the topic registry and `/t/` routing. Verify that the build fails on any broken destination.
3. Add the poster data, collection page and six poster pages. Verify against the posters.
4. Add the `/instructions` index.
5. Redesign the homepage and navigation.
6. Add the downloads: checklist PDF, poster files and ZIP.
7. Run the code review and QA passes, then the Phase D validation, then deploy to the preview.
