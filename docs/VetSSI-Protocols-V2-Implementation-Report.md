# VetSSI Clinical Protocol Library V2: implementation report

2 December 2026. Branch `vetssi-org-preview`. Preview deployment: https://vetssi-website-v3.netlify.app.

For the VetSSI project team and the clinical reviewers (Dr Aldo Vezzoni and contributors). The 22 revised protocols are implemented as drafts for clinical review. None is marked as clinically approved.

## 1. Summary

- The 22 revised protocols in `docs/VetSSI-Protocols-V2/` are now the Clinical Protocol Library, at `/protocols/<slug>`.
- **Source.** The Markdown files remain the single authoritative source. The site parses them at build time and does not keep a second copy of the text.
- **Wording.** Wording, sequence, terminology and references are rendered as supplied. Nothing was rewritten, supplemented or reconciled.
- **Structure.** Every protocol has the seven agreed sections and a metadata header. The header shows hospital location, perioperative phase, responsible personnel and associated clinical activities.
- **Draft status.** A draft notice on every page shows the file's own status line, version and date.
- **Supporting Evidence** is expandable.
- **Internal notes.** The handoff notes at the end of each file (below the `---` rule) are never parsed into the site. They stay in the repository for clinical review. The build fails if internal-looking text (for example "CR-" numbers or "handoff") appears in the public part of a file.
- **Activity links.** All 32 clinical activities now lead to a revised protocol, and to the relevant stage where activities share a protocol.
  - The two former gaps now have protocols: Maintain Normothermia and Use Dedicated Theatre Footwear.
  - No card shows "Protocol in development" any more.
- **QR routes.** All 28 stable `/t/` topic routes keep their URLs. Printed QR codes need no change.
- **Hand hygiene.** Dr Denis Verwilghen's resources (https://veterinaryhandhygiene.org/#protocols) are shown as the instructional resource on Routine Hand Hygiene (07) and Surgical Hand Preparation (10).
- **Legacy protocols.** The 47 legacy protocols are archived unchanged at `/protocols/legacy/<slug>`.
  - Each old URL redirects to its replacement, or to its archived page where no revised protocol covers the topic yet (10 protocols).
  - The archive is linked from the library page and from each revised protocol's sidebar ("Legacy protocols replaced").
- **Recovery point.** The previous implementation is tagged `pre-protocols-v2` (commit `7de6224`).
- **Checklist.** It already has the lavage item in Time Out: "Adjunctive antiseptic lavage prepared for use before wound closure." Sign Out has no lavage item, so no change was needed.

## 2. How it is implemented

| Part | Implementation |
|---|---|
| Content source | `docs/VetSSI-Protocols-V2/01–22-*.md` |
| Registry | `content/protocol-library.mjs`. Lists the protocols' slugs, the external resources, the legacy anchor aliases, and the 47-entry legacy map used to build the redirects. |
| Parser | `lib/clinical-protocols.ts`. A strict build-time parser, like the procedure-sheet parser. It requires: the title line; the seven metadata fields in order; the seven sections in order; stages numbered from 1; and the internal-notes heading after the rule. Anything unexpected fails the build. |
| Protocol page | `app/protocols/[slug]/page.tsx`, built on the existing protocol template and design system. No new colours, illustrations or icon conventions. |
| Library index | `app/protocols/page.tsx`. The 22 protocols are grouped under the six poster locations, with a link to the legacy archive. |
| Legacy archive | `app/protocols/legacy/` (moved, not deleted; filters retained). Pages are `noindex` and carry an archive notice naming the replacement or the closest revised protocol. |
| Anchors | `#stage-N` for each stage; section ids: `clinical-objective`, `why-this-matters`, `critical-control-points`, `steps`, `key-pitfalls`, `what-actually-matters`, `supporting-evidence`. Old links to `instrument-sterility#step-1` … `#step-7` keep their fragment through the redirect and land on the matching stage of Protocol 01. |
| Validation | `lib/catalog.ts` fails the build if any of these is wrong: a topic, poster or legacy destination; an anchor; a protocol with no clinical activity; or a legacy map entry that does not match the 47 archived protocols. |

## 3. Mapping of the 32 clinical activities

Printed activities link through their stable `/t/` route (a 307 redirect). The route is identical to the poster QR destination. Additional Clinical Activities link directly. Their check-marked key points are the Critical Control Points of the linked revised protocol, read from the same source.

| # | Poster | Activity | Placement | Route | Revised protocol (section) | Destination | Previous destination |
|---|---|---|---|---|---|---|---|
| 1 | 1. Instrument Processing and Sterilisation | Clean | Printed | `/t/cleaning` (QR) | 01 Instrument Processing and Sterilisation — Stage 1 — Clean | `/protocols/instrument-processing-and-sterilisation#stage-1` | Instrument Sterility #step-1 |
| 2 | 1. Instrument Processing and Sterilisation | Inspect | Printed | `/t/inspection` (QR) | 01 Instrument Processing and Sterilisation — Stage 2 — Inspect | `/protocols/instrument-processing-and-sterilisation#stage-2` | Instrument Sterility #step-2 |
| 3 | 1. Instrument Processing and Sterilisation | Package | Printed | `/t/packaging` (QR) | 01 Instrument Processing and Sterilisation — Stage 3 — Package | `/protocols/instrument-processing-and-sterilisation#stage-3` | Instrument Sterility #step-3 |
| 4 | 1. Instrument Processing and Sterilisation | Sterilise | Printed | `/t/sterilisation` (QR) | 01 Instrument Processing and Sterilisation — Stage 4 — Sterilise | `/protocols/instrument-processing-and-sterilisation#stage-4` | Instrument Sterility #step-4 |
| 5 | 1. Instrument Processing and Sterilisation | Store and Maintain | Printed | `/t/traceability` (QR) | 01 Instrument Processing and Sterilisation — Stage 5 — Store and Maintain | `/protocols/instrument-processing-and-sterilisation#stage-5` | Instrument Sterility #step-6 |
| 6 | 2. Surgical Changing Area | Surgical Clothing | Printed | `/t/surgical-clothing` (QR) | 02 Surgical Attire — Stage 1 — Surgical Clothing | `/protocols/surgical-attire#stage-1` | OR Attire Standards |
| 7 | 2. Surgical Changing Area | Surgical Cap | Printed | `/t/surgical-cap` (QR) | 02 Surgical Attire — Stage 2 — Surgical Cap | `/protocols/surgical-attire#stage-2` | OR Attire Standards |
| 8 | 2. Surgical Changing Area | Surgical Mask | Printed | `/t/surgical-mask` (QR) | 02 Surgical Attire — Stage 3 — Surgical Mask | `/protocols/surgical-attire#stage-3` | OR Attire Standards |
| 9 | 2. Surgical Changing Area | Before Entering the Theatre | Printed | `/t/theatre-entry-check` | 02 Surgical Attire — Stage 4 — Before Entering the Theatre | `/protocols/surgical-attire#stage-4` | OR Attire Standards |
| 10 | 3. Patient Preparation | Establish Vascular Access | Printed | `/t/iv-access` (QR) | 03 Aseptic Vascular Access and Medication Handling | `/protocols/aseptic-vascular-access-and-medication-handling` | IV Catheter Placement |
| 11 | 3. Patient Preparation | Clip the Surgical Site | Printed | `/t/clipping` (QR) | 04 Surgical Site Clipping | `/protocols/surgical-site-clipping` | Clipping Timing & Technique |
| 12 | 3. Patient Preparation | Prepare the Skin | Printed | `/t/skin-prep` (QR) | 05 Surgical Site Preparation | `/protocols/surgical-site-preparation` | Preoperative Skin Preparation |
| 13 | 3. Patient Preparation | Administer Antimicrobial Prophylaxis | Printed | `/t/prophylaxis` (QR) | 06 Perioperative Antimicrobial Prophylaxis — Stage 2 — Administer and confirm | `/protocols/perioperative-antimicrobial-prophylaxis#stage-2` | Antimicrobial Prophylaxis |
| 14 | 3. Patient Preparation | Hand Hygiene | Printed | `/t/hand-hygiene` | 07 Routine Hand Hygiene | `/protocols/routine-hand-hygiene` | veterinaryhandhygiene.org (external) |
| 15 | 3. Patient Preparation | Maintain Normothermia | Printed | `/t/normothermia` | 08 Perioperative Normothermia | `/protocols/perioperative-normothermia` | None: Patient Preparation sheet (interim); card showed "Protocol in development" |
| 16 | 4. Operating Theatre Entrance | Limit Personnel | Printed | `/t/theatre-access` (QR) | 09 Operating Theatre Access and Environmental Discipline | `/protocols/operating-theatre-access-and-environmental-discipline` | OR Traffic Control |
| 17 | 4. Operating Theatre Entrance | Keep the Theatre Controlled | Printed | `/t/door-control` (QR) | 09 Operating Theatre Access and Environmental Discipline — Stage 2 — During surgery | `/protocols/operating-theatre-access-and-environmental-discipline#stage-2` | OR Traffic Control |
| 18 | 4. Operating Theatre Entrance | Use Dedicated Theatre Footwear | Printed | `/t/theatre-footwear` (QR) | 09 Operating Theatre Access and Environmental Discipline — Stage 1 — Before surgery | `/protocols/operating-theatre-access-and-environmental-discipline#stage-1` | None: Intraoperative Measures sheet (interim); card showed "Protocol in development" |
| 19 | 4. Operating Theatre Entrance | Surgical Hand Preparation | Additional | (direct link) | 10 Surgical Hand Preparation | `/protocols/surgical-hand-preparation` | veterinaryhandhygiene.org (external); key points from legacy Hand Hygiene |
| 20 | 5. Operating Theatre | Protect the Sterile Field | Printed | `/t/sterile-field` (QR) | 11 Sterile Field Maintenance | `/protocols/sterile-field-maintenance` | Sterile Field Maintenance (legacy) |
| 21 | 5. Operating Theatre | Handle Instruments and Implants Aseptically | Printed | `/t/implants` (QR) | 12 Aseptic Instrument and Implant Handling | `/protocols/aseptic-instrument-and-implant-handling` | Implant Handling Protocol |
| 22 | 5. Operating Theatre | Surgical Technique | Printed | `/t/technique` (QR) | 13 Atraumatic Surgical Technique | `/protocols/atraumatic-surgical-technique` | Closure Technique |
| 23 | 5. Operating Theatre | Intraoperative Lavage | Printed | `/t/closure-protocol` (QR) | 14 Surgical Closure | `/protocols/surgical-closure` | Closure Technique |
| 24 | 5. Operating Theatre | Antimicrobial Prophylaxis | Printed | `/t/prophylaxis-redosing` (QR) | 06 Perioperative Antimicrobial Prophylaxis — Stage 3 — Maintain coverage | `/protocols/perioperative-antimicrobial-prophylaxis#stage-3` | Antimicrobial Prophylaxis Plan |
| 25 | 5. Operating Theatre | Surgical Team Discipline | Printed | `/t/team-discipline` | 15 Surgical Team Discipline | `/protocols/surgical-team-discipline` | OR Behavior Rules |
| 26 | 5. Operating Theatre | Gowning and Gloving | Additional | (direct link) | 16 Sterile Gowning and Gloving | `/protocols/sterile-gowning-and-gloving` | Glove Change Protocol, with note "in development" |
| 27 | 5. Operating Theatre | Opening Packs and Sterile Instrument Set-up | Additional | (direct link) | 17 Sterile Instrument Set-up | `/protocols/sterile-instrument-set-up` | Sterile Instrument Setup |
| 28 | 5. Operating Theatre | Draping | Additional | (direct link) | 18 Surgical Draping | `/protocols/surgical-draping` | Draping Technique |
| 29 | 6. Postoperative Care | Protect the Surgical Site | Printed | `/t/wound-protection` (QR) | 19 Postoperative Wound Protection | `/protocols/postoperative-wound-protection` | Wound Management & Dressing |
| 30 | 6. Postoperative Care | Postoperative Monitoring | Printed | `/t/recovery-support` (QR) | 20 Postoperative Recovery and Monitoring | `/protocols/postoperative-recovery-and-monitoring` | Incision Monitoring |
| 31 | 6. Postoperative Care | Discharge Preparation | Printed | `/t/owner-instructions` (QR) | 21 Owner Education and Discharge | `/protocols/owner-education-and-discharge` | Owner Discharge Instructions |
| 32 | 6. Postoperative Care | Continue Active Surveillance After Discharge | Printed | `/t/active-surveillance` | 22 SSI Surveillance | `/protocols/ssi-surveillance` | SSI Surveillance (legacy) |

Shared protocols:

- **Instrument Processing and Sterilisation:** 5 activities, one per stage.
- **Surgical Attire:** 4 activities, one per stage.
- **Perioperative Antimicrobial Prophylaxis:** 2 activities. Patient Preparation opens at Stage 2; Operating Theatre opens at Stage 3.
- **Operating Theatre Access and Environmental Discipline:** 3 activities.
  - Limit Personnel opens at the top (critical control points).
  - Keep the Theatre Controlled opens at Stage 2.
  - Use Dedicated Theatre Footwear opens at Stage 1, which holds the footwear step.

## 4. Mapping of the 47 legacy protocols

| Status | Count | Old URL |
|---|---|---|
| Superseded | 21 | Redirects to the revised protocol (or its stage) |
| Partially superseded | 16 | Redirects to the revised protocol. Its unique content is listed in §8 and stays readable in the archive. |
| Retained | 10 | Redirects to its archived page. No revised protocol covers the topic yet. |

- **Redirect type.** All redirects are temporary (307) while the revised protocols are under review, so a mapping can still change without browsers caching it.
- **Reused URLs.** Two legacy URLs are now served directly by the revised protocol of the same name: `sterile-field-maintenance` and `ssi-surveillance`.
- **Hand Hygiene.** The legacy protocol redirects to Surgical Hand Preparation (10), because its default and Surgeon tabs are surgical hand antisepsis. Its "All staff" tab corresponds to Routine Hand Hygiene (07).

| # | Legacy protocol | Slug | Status | Old URL now leads to | Archived at |
|---|---|---|---|---|---|
| 1 | Patient Risk Stratification | `patient-risk-stratification` | retained | Legacy archive: Patient Risk Stratification (closest revised: 06 Perioperative Antimicrobial Prophylaxis) | `/protocols/legacy/patient-risk-stratification` |
| 2 | Preoperative Skin Preparation | `preoperative-skin-preparation` | superseded | 05 Surgical Site Preparation | `/protocols/legacy/preoperative-skin-preparation` |
| 3 | Clipping Timing & Technique | `clipping-timing-technique` | superseded | 04 Surgical Site Clipping | `/protocols/legacy/clipping-timing-technique` |
| 4 | Surgical Site Antisepsis | `surgical-site-antisepsis` | partially superseded | 05 Surgical Site Preparation — Stage 2 — Apply antiseptic | `/protocols/legacy/surgical-site-antisepsis` |
| 5 | Antimicrobial Prophylaxis | `antimicrobial-prophylaxis` | superseded | 06 Perioperative Antimicrobial Prophylaxis | `/protocols/legacy/antimicrobial-prophylaxis` |
| 6 | Surgical Team Preparation | `surgical-team-preparation` | superseded | 15 Surgical Team Discipline — Stage 1 — Brief | `/protocols/legacy/surgical-team-preparation` |
| 7 | Hand Hygiene | `hand-hygiene` | superseded | 10 Surgical Hand Preparation | `/protocols/legacy/hand-hygiene` |
| 8 | OR Attire Standards | `or-attire-standards` | superseded | 02 Surgical Attire | `/protocols/legacy/or-attire-standards` |
| 9 | Anesthesia & Vascular Access Control | `anesthesia-vascular-access-control` | superseded | 03 Aseptic Vascular Access and Medication Handling — Stage 3 — Maintain access and administer medication | `/protocols/legacy/anesthesia-vascular-access-control` |
| 10 | IV Catheter Placement | `iv-catheter-placement` | superseded | 03 Aseptic Vascular Access and Medication Handling — Stage 2 — Place and secure catheter | `/protocols/legacy/iv-catheter-placement` |
| 11 | Medication Handling | `medication-handling` | partially superseded | 03 Aseptic Vascular Access and Medication Handling — Stage 3 — Maintain access and administer medication | `/protocols/legacy/medication-handling` |
| 12 | OR Environment & Room Setup | `or-environment-setup` | retained | Legacy archive: OR Environment & Room Setup (closest revised: 09 Operating Theatre Access and Environmental Discipline) | `/protocols/legacy/or-environment-setup` |
| 13 | OR Behavior Rules | `or-behavior-rules` | superseded | 15 Surgical Team Discipline — Stage 2 — Coordinate | `/protocols/legacy/or-behavior-rules` |
| 14 | OR Traffic Control | `or-traffic-control` | superseded | 09 Operating Theatre Access and Environmental Discipline — Stage 2 — During surgery | `/protocols/legacy/or-traffic-control` |
| 15 | Draping Technique | `draping-technique` | superseded | 18 Surgical Draping — Stage 2 — Apply | `/protocols/legacy/draping-technique` |
| 16 | Sterile Field Maintenance | `sterile-field-maintenance` | superseded | Served directly by 11 Sterile Field Maintenance | `/protocols/legacy/sterile-field-maintenance` |
| 17 | Glove Change Protocol | `glove-change-protocol` | superseded | 16 Sterile Gowning and Gloving — Stage 3 — Maintain barriers | `/protocols/legacy/glove-change-protocol` |
| 18 | Instrument Sterility | `instrument-sterility` | superseded | 01 Instrument Processing and Sterilisation | `/protocols/legacy/instrument-sterility` |
| 19 | Implant Handling Protocol | `implant-handling` | superseded | 12 Aseptic Instrument and Implant Handling — Stage 2 — Handle and implant | `/protocols/legacy/implant-handling` |
| 20 | Contamination Event Response | `contamination-event-response` | partially superseded | 11 Sterile Field Maintenance — Stage 3 — Respond to breach | `/protocols/legacy/contamination-event-response` |
| 21 | Closure Technique | `closure-technique` | superseded | 14 Surgical Closure — Stage 4 — Close and protect | `/protocols/legacy/closure-technique` |
| 22 | Wound Management & Dressing | `wound-management` | partially superseded | 19 Postoperative Wound Protection — Stage 1 — At closure | `/protocols/legacy/wound-management` |
| 23 | Incision Monitoring | `incision-monitoring` | partially superseded | 20 Postoperative Recovery and Monitoring — Stage 3 — Monitor after discharge | `/protocols/legacy/incision-monitoring` |
| 24 | Patient Self-Trauma Prevention | `patient-self-trauma-prevention` | superseded | 19 Postoperative Wound Protection — Stage 1 — At closure | `/protocols/legacy/patient-self-trauma-prevention` |
| 25 | Owner Discharge Instructions | `owner-discharge-instructions` | superseded | 21 Owner Education and Discharge | `/protocols/legacy/owner-discharge-instructions` |
| 26 | Postoperative Antibiotic Decisions | `postoperative-antibiotic-decisions` | retained | Legacy archive: Postoperative Antibiotic Decisions (closest revised: 06 Perioperative Antimicrobial Prophylaxis) | `/protocols/legacy/postoperative-antibiotic-decisions` |
| 27 | Case Risk Stratification | `case-risk-stratification` | retained | Legacy archive: Case Risk Stratification | `/protocols/legacy/case-risk-stratification` |
| 28 | Preoperative Patient Screening | `preoperative-patient-screening` | retained | Legacy archive: Preoperative Patient Screening (closest revised: 06 Perioperative Antimicrobial Prophylaxis) | `/protocols/legacy/preoperative-patient-screening` |
| 29 | Procedure-Specific Planning | `procedure-specific-planning` | partially superseded | 15 Surgical Team Discipline — Stage 1 — Brief | `/protocols/legacy/procedure-specific-planning` |
| 30 | Antimicrobial Prophylaxis Plan | `antimicrobial-prophylaxis-plan` | superseded | 06 Perioperative Antimicrobial Prophylaxis — Stage 1 — Plan | `/protocols/legacy/antimicrobial-prophylaxis-plan` |
| 31 | Sterility Readiness Check | `sterility-readiness-check` | partially superseded | 17 Sterile Instrument Set-up — Stage 1 — Verify and open | `/protocols/legacy/sterility-readiness-check` |
| 32 | Patient Admission & Holding Area Hygiene | `patient-admission-hygiene` | retained | Legacy archive: Patient Admission & Holding Area Hygiene (closest revised: 04 Surgical Site Clipping) | `/protocols/legacy/patient-admission-hygiene` |
| 33 | Transfer After Clipping | `transfer-after-clipping` | partially superseded | 05 Surgical Site Preparation — Stage 3 — Final preparation | `/protocols/legacy/transfer-after-clipping` |
| 34 | Gloves Outside the Sterile Field | `gloves-outside-sterile-field` | partially superseded | 07 Routine Hand Hygiene — Stage 3 — Use gloves appropriately | `/protocols/legacy/gloves-outside-sterile-field` |
| 35 | Infusion Line Preparation | `infusion-line-preparation` | superseded | 03 Aseptic Vascular Access and Medication Handling — Stage 3 — Maintain access and administer medication | `/protocols/legacy/infusion-line-preparation` |
| 36 | OR Ventilation & Environmental Control | `or-ventilation-environment` | retained | Legacy archive: OR Ventilation & Environmental Control (closest revised: 09 Operating Theatre Access and Environmental Discipline) | `/protocols/legacy/or-ventilation-environment` |
| 37 | Contamination-Sensitive Phases | `contamination-sensitive-phases` | partially superseded | 15 Surgical Team Discipline — Stage 2 — Coordinate | `/protocols/legacy/contamination-sensitive-phases` |
| 38 | Patient Positioning & Limb Isolation | `patient-positioning-isolation` | partially superseded | 18 Surgical Draping — Stage 2 — Apply | `/protocols/legacy/patient-positioning-isolation` |
| 39 | Incisional Drape Policy | `incisional-drape-policy` | partially superseded | 18 Surgical Draping — Stage 3 — Maintain | `/protocols/legacy/incisional-drape-policy` |
| 40 | Sterile Instrument Setup | `sterile-instrument-setup` | superseded | 17 Sterile Instrument Set-up | `/protocols/legacy/sterile-instrument-setup` |
| 41 | Recovery Room Contamination Prevention | `recovery-room-hygiene` | partially superseded | 20 Postoperative Recovery and Monitoring — Stage 1 — In hospital | `/protocols/legacy/recovery-room-hygiene` |
| 42 | Cage & Ward Hygiene | `cage-ward-hygiene` | retained | Legacy archive: Cage & Ward Hygiene (closest revised: 20 Postoperative Recovery and Monitoring) | `/protocols/legacy/cage-ward-hygiene` |
| 43 | Postoperative Follow-Up Schedule | `follow-up-schedule` | partially superseded | 20 Postoperative Recovery and Monitoring — Stage 2 — Plan recovery | `/protocols/legacy/follow-up-schedule` |
| 44 | Protocol Deviations & Escalation Pathway | `protocol-deviations-escalation` | partially superseded | 11 Sterile Field Maintenance — Stage 3 — Respond to breach | `/protocols/legacy/protocol-deviations-escalation` |
| 45 | Compliance Metrics | `compliance-metrics` | retained | Legacy archive: Compliance Metrics (closest revised: 22 SSI Surveillance) | `/protocols/legacy/compliance-metrics` |
| 46 | SSI Surveillance | `ssi-surveillance` | partially superseded | Served directly by 22 SSI Surveillance | `/protocols/legacy/ssi-surveillance` |
| 47 | Case Review Triggers | `case-review-triggers` | retained | Legacy archive: Case Review Triggers (closest revised: 22 SSI Surveillance) | `/protocols/legacy/case-review-triggers` |

## 5. Files changed

**New**

- `content/protocol-library.mjs`: registry, legacy map and legacy redirects.
- `lib/clinical-protocols.ts`: parser.
- `app/protocols/[slug]/page.tsx`: revised protocol page. It replaces the legacy page at this path.
- `app/protocols/page.tsx`: library index. It replaces the legacy index at this path.
- `components/protocols/ProtocolBlocks.tsx`: renders paragraphs, lists, tables and inline links.
- `components/protocols/ClinicalReviewNotice.tsx`: draft status notice.
- `docs/VetSSI-Protocols-V2/` (README and 22 protocols, as supplied).
- `docs/VetSSI-Protocols-V2-Implementation-Report.md` (this report).
- `docs/VetSSI-Clinical-Activity-Inventory.md`: the pre-implementation inventory, committed as the baseline. It describes the destinations before this change.

**Moved (git history kept)**

- `app/protocols/[slug]/page.tsx` → `app/protocols/legacy/[slug]/page.tsx`. Adapted as an archive page: archive breadcrumb, notice and `noindex`; the "Used in" and procedure-sheet boxes are removed.
- `app/protocols/[slug]/opengraph-image.tsx` → `app/protocols/legacy/[slug]/opengraph-image.tsx`. Unchanged. Revised protocol pages use the site's default social image.
- `app/protocols/page.tsx` and `ProtocolsClient.tsx` → `app/protocols/legacy/`. Retitled "Legacy protocol archive", set to `noindex`.

**Modified**

- `content/topics.mjs`: destinations of the 28 topics, coverage status and internal notes. Slugs and QR flags are unchanged.
- `content/posters.ts`: the 4 Additional Clinical Activities now link to protocols 10, 16, 17 and 18. The "in development" note is removed, along with the external-link override. Printed poster text is unchanged.
- `content/redirects.mjs`: adds the legacy redirects and recognises the new live paths.
- `lib/catalog.ts`: validates against the revised protocols; adds `protocolPosters`; drops the external-link card path.
- `components/posters/PosterParts.tsx`: removes the external-link variant of the card.
- `components/protocols/LegacyProtocolNotice.tsx`: archive notice naming the replacement.
- `components/protocols/LinkedProtocolList.tsx` and `ProtocolCard.tsx`: legacy cards and related lists link within the archive.
- `app/sitemap.ts`: lists the 22 revised protocols and leaves out the archive.
- `app/page.tsx`: protocol count and the scope/status sentence.
- `app/review/page.tsx`: adds a legacy-protocol mapping table; former-instruction links go to the archive.
- `components/v2/PreviewBanner.tsx`: "checklist, posters, protocols and procedure sheets".
- `components/v2/SiteFooter.tsx`: the draft disclaimer now includes the clinical protocols.
- `components/CollapsibleSection.tsx`: content always in the page and in print, collapsed on screen; optional heading wrapper.
- `components/protocols/CalloutBox.tsx`: optional heading level for its title.
- `README.md`: describes the revised library, the archive and the new routes.

**Not changed**

- Poster artwork and printed poster text.
- The checklist and its PDF.
- Procedure sheets.
- SSI Definitions and the Surveillance framework.
- `data/protocols.ts` (the legacy text).

## 6. Clinical inconsistencies requiring review

Recorded, not resolved. CR numbers refer to `docs/simplification-clinical-review.md`.

### 6.1 Poster activities and the revised protocols

| Activity | Poster says | Revised protocol says |
|---|---|---|
| Inspect (P1) | "Remove and replace damaged instruments." | 01: "Remove damaged or defective instruments from service." Replacement is not stated. |
| Package (P1) | "Use validated packaging materials." "Ensure proper assembly and labelling (e.g., date, load, indicator)." | 01: "Select packaging materials compatible with the instruments and sterilisation method." "Label each pack with the information required for identification and traceability." (CR-2) |
| Limit Personnel (P4) | "Minimize traffic in and out of theatre." | 09 has no explicit equivalent. The closest are "Coordinate requests for equipment to minimise repeated trips" and "Avoid unnecessary movement near exposed sterile fields". |
| Location label (P6) | Poster location "Recovery and Hospitalisation" | 19–22 give "Location: Postoperative Care", which is the poster title. |

**Additional Clinical Activities: key points have changed.** The four cards now show the revised protocols' Critical Control Points instead of the legacy ones. This follows the existing rule that the key points come from the linked protocol. For reviewers, the previous points differed as follows:

- **Gowning and Gloving.** The card previously said "Outer glove change immediately before implant handling". Protocol 16 says "Consider planned outer changes … before implant handling according to local policy" (CR-9, CR-15).
- **Draping.** The card previously said "Drapes are not repositioned once placed". Protocol 18 says "Do not reposition placed drapes toward the incision".
- **Surgical Hand Preparation.** The card previously took its points from the legacy Hand Hygiene protocol (chlorhexidine scrub). Protocol 10 uses an alcohol-based rub (CR-6).

### 6.2 Surgical Safety Checklist

1. **Lavage item: in place.** "Adjunctive antiseptic lavage prepared for use before wound closure." is in Time Out, directly after the prophylaxis item. Sign Out has no lavage item. Counts are 7 / 8 / 6.
2. **Lavage is conditional in Protocol 14 but not on the checklist.**
   - 14, Stage 3: "Where the approved closure plan includes adjunctive antiseptic lavage…".
   - Checklist: the item is unconditional (CR-17).
3. **Closure plan.** 14 lists "Confirm the closure and adjunctive lavage plan at Time Out" as a critical control point, and 15 reviews the "closure plan". No checklist item names a closure plan, and none mentions saline.
4. **Team roles.** 15 says "Confirm team roles … at Sign In and Time Out". The checklist confirms roles only at Time Out.
5. **Initial counts.** 17 says "Perform initial counts … according to checklist". The checklist has only final counts, at Sign Out.
6. **Timing of final counts.**
   - 14: "before completing closure".
   - Checklist and 15: at Sign Out ("before leaving OR").
7. **Equipment problems and debrief.** 15 asks the team to report equipment malfunction and record breaches, and 11 says "communicate at debrief". The checklist has no equivalent item.

### 6.3 Procedure sheets

Differences not already captured by CR-1 to CR-17:

| Sheet | Sheet says | Revised protocol says |
|---|---|---|
| 01 | "Use enzymatic cleaning solution" | 01: "compatible detergents and validated manual or mechanical cleaning methods" |
| 02 | Identify and address existing infections; assess patient risk factors | Not covered by any revised protocol (see §8) |
| 02 | "apply a final alcohol-based antiseptic before draping" | 05: "Apply final antiseptic in theatre according to local protocol" |
| 03 | Mask: "lower tie behind neck and upper tie at top of head" | 02: "secure the ties or ear loops" |
| 03 | "wear cover gown when leaving surgical area" | 02: "Follow hospital policy regarding the use of surgical clothing outside designated surgical areas" |
| 03 | "avoid brushes" | 10: CCP "avoid brushes"; Stage 1 "avoid abrasive brushes" |
| 04 | Clean the OR after each procedure and at the end of the day | 09 covers between-case cleaning only |
| 05 | Collar "usually a few days after skin suture removal" | 19: "until surgeon confirms self-trauma risk has resolved" |
| 05 | "Hospitalize only as long as clinically necessary" | Not in 20 |
| 05 | Discontinue prophylaxis at closure; avoid routine extended prophylaxis | 06 adds "Do not routinely extend prophylaxis beyond 24 hours" |

Already open as CR items:

- CR-1: sterilisation cycles.
- CR-2: labelling.
- CR-4: clipping timing.
- CR-5: skin preparation.
- CR-6: hand preparation.
- CR-8: prophylaxis.
- CR-9: double gloving.
- CR-10: incise drapes.
- CR-11: dressing timing.
- CR-17: conditional lavage.

### 6.4 SSI Definitions and Surveillance

1. **Recheck timepoints.**
   - The site's timeline fixes "Day 10–14 First recheck" and "Week 4 Second recheck".
   - 20 and 22 give no timepoints.
2. **Classification terms.**
   - 22 says "superficial, deep and organ/space or implant-associated SSI".
   - The site uses "Organ / Bone / Space SSI" and reports implant-associated infection separately, with co-reporting allowed.
   - 22 does not state the deepest-layer rule.
3. **Timing terms.** 22 says "record later attributable cases separately with timing". The site uses the consensus terms "SSI Date of Event" and "SSI Appearance Interval".
4. **Denominator and rates.** 22 requires a denominator and procedure-specific rates. The site's surveillance framework has no denominator or rate content. This is a gap, not a conflict.
5. **Clinical signs.** 20 assesses swelling, erythema, discharge, pain and integrity. The site's sign set also includes pyrexia, heat and loss of function.
6. **Consistent points:**
   - The 30-day active period with later infections still recorded.
   - Positive culture alone is not SSI.
   - Unreachable patients are not to be counted as infection-free.
   - Active surveillance is preferred over passive.

### 6.5 Within the revised collection

1. **Double gloving, within 16.** The CCP says "Use double gloves for orthopaedic implant surgery according to approved policy". Stage 2 says "Apply second sterile glove pair" with no condition.
2. **Planned glove changes, within 16.** The CCP says "Plan outer glove changes at defined stages". Stage 3 and 12 Stage 2 say "Consider planned outer changes…".
3. **Counts: 14, 15 and 17.** These protocols give different timings for counts (see §6.2, items 5 and 6).
4. **Prophylaxis stop point, within 06.** Stage 4 says to stop at closure in uncomplicated clean surgery, and also not to extend routinely beyond 24 hours.
5. **Implant area: 12 and 17.** 12 says "separate sterile implant area when required"; 17 says "separate implant table where implants are used".

### 6.6 Product neutrality and commercial interest

- **Protocol 14, Simini Protect Lavage.** Supporting Evidence cites Forzisi et al. 2025, "Use of Simini Protect Lavage as an Adjuvant…". The authors include L. Vezzoni and A. Vezzoni. Protocol 14's own review notes ask for commercial-interest disclosure in clinical review and publication governance. The citation is published as supplied.
- **Protocol 14, Betadine.** The Calkins et al. title contains "betadine", a brand name, as published.
- Protocols 01 and 02 cite Clinica Vezzoni procedures as sources. This is an institution, not a product.

## 7. References requiring verification

Every protocol states that its references were "not independently verified" (01: "bibliographic details pending verification"). None was altered. Items needing attention:

1. **"Published online" with no volume or pages:**
   - 06, Allerton et al. (ENOVAT): "Published online December 23, 2025".
   - 14, Saba et al.: "Published online April 24, 2026".
   - 18, AST Standards for Surgical Drapes: "revised 2012. Published online 2012."
2. **Missing volume or article number:**
   - 06, Pelligand et al.: "Vet J. 2024:106136".
   - 04 and 05, Nye and Thieman Mankin: "Front Vet Sci. 2024;11." (no article number).
3. **No DOI:**
   - Brown et al. 1997 (04).
   - Mangram et al. 1999 (11, 13, 19).
   - Neagu et al. 2016 (13).
   - CDC 2008 (01).
4. **URLs that are not DOIs:**
   - 07, WHO 2009: an `http://` (not `https://`) NCBI Bookshelf URL, with an access date.
   - 02: the NICE NG125 URL.
   - 01 and 17: the CDC Sterilizing Practices URL.
   - 17, Rutala and Weber 2008: `https://stacks.cdc.gov` is a bare domain, and the year is duplicated ("2008. 2008.").
   - 18: the AST PDF, and Vasseur "Limb Draping for Surgery" with no year.
   - 19, 20 and 21: the Weese chapter has a ScienceDirect book URL; "In: Sykes JE." has no "ed." and no publisher.
5. **Same source, different formats.**
   - The CDC 2008 guideline is "CDC, 2008" in 01 and "Rutala WA, Weber DJ … 2008" in 17.
   - 01 also cites "Rutala and Weber, 2021", a different paper that is easily confused with the 2008 guideline.
6. **Format inconsistency.**
   - 01 and 02 use short author–year tables. 02 lists "AORN — Guideline for Surgical Attire" without a year, and cites the unpublished Mosaic manuscript and the Clinica Vezzoni sheet as sources.
   - 03–22 use full Vancouver-style lists.
7. **Manuscript references in public text.**
   - Every Supporting Evidence section cites "Mosaic manuscript (R2), §x".
   - Step text also refers to it: 10 "as described in R2", 19 "R2 describes the first 48 hours as important", 06 "manuscript identifies cefazolin 22–25 mg/kg IV".
   - These should be reconciled with the final manuscript title and section numbers before publication.
8. **SSI consensus citation.** Verwilghen et al., AJVR 2026, is cited in 20, 21 and 22 as "2026;87(3):ajvr.25.03.0099". The site's SSI Definitions source omits volume and issue.

## 8. Important clinical content not covered by the revised collection

The legacy protocols listed here stay readable in the archive (retained or partially superseded). This is the content with no revised-protocol equivalent, for future consideration. Nearest revised protocol in brackets.

- **Patient-specific risk assessment** (none; 06 Stage 1 only takes patient history):
  - Patient Risk Stratification: obesity (BCS ≥ 8/9), endocrinopathies, immunosuppression, ASA class, deferral discussion for ASA III+.
  - Case Risk Stratification: 8 patient and 4 procedural risk factors, Standard / Elevated / High tiers with linked actions.
  - Preoperative Patient Screening: day-of-surgery screening; a proceed / modify / defer table; prior MRSP history.
  - Patient Admission & Holding Area Hygiene: pre-operative bathing when soiled.
- **Hospital-level infection prevention practices:**
  - Medication Handling: multi-dose vial dating on first access, vial-stopper disinfection, visual inspection [03].
  - Transfer After Clipping: no corridor holds, sterile cover for transit over 60 s, disinfected gurney [04/05].
  - Recovery Room Contamination Prevention: incision uppermost, clean gloves for incision checks [20].
  - Cage & Ward Hygiene [20].
- **Environmental cleaning** (09 says only to confirm cleaning status):
  - OR Environment & Room Setup: surface disinfection with label contact time.
  - Patient Admission & Holding Area Hygiene: holding-area cleaning log.
  - Cage & Ward Hygiene: cage disinfection between patients; bedding changed every 4–6 h.
  - OR Ventilation & Environmental Control: 20–30 min settling time after cleaning.
- **Equipment maintenance** [09]:
  - OR Environment & Room Setup: positive-pressure check; door seals; no case with malfunctioning HVAC.
  - OR Ventilation & Environmental Control: ≥15 air changes per hour; HEPA; verification after HVAC maintenance; ventilation alarms.
  - Protocol Deviations & Escalation: response to a ventilation alarm.
- **Sterilisation governance** [01/17]:
  - Sterility Readiness Check: immediate-use steam sterilisation for emergencies only, with the reason documented; repeated use treated as a systemic problem; a pass/fail readiness check before the patient enters the OR.
  - Case Review Triggers: unplanned immediate-use sterilisation triggers a review.
  - Protocol Deviations & Escalation: quarantine of questionable implant packaging.
- **Quality improvement** [22, 15] (22 covers outcome feedback only):
  - Compliance Metrics: five process indicators, targets (≥ 95 %), monthly review, root-cause review.
  - Case Review Triggers: mandatory and trend triggers; notify within 24 h, review within 30 days.
  - Protocol Deviations & Escalation: deviation log.
  - OR Traffic Control: door-opening counts as a quality metric.
  - Postoperative Follow-Up Schedule: owner contacted within 24 h of a missed recheck.
- **Antimicrobial stewardship** [06, 20] (06 only says to distinguish treatment from prophylaxis):
  - Postoperative Antibiotic Decisions: culture before therapy, narrowest spectrum, defined duration, reassessment at 48–72 h.
  - Incision Monitoring: culture rather than empirical antibiotics for suspected SSI.
  - Preoperative Patient Screening and Antimicrobial Prophylaxis Plan: prophylaxis adjusted for MRSP history.
- **Contamination event management** [11, 12, 16, 18]:
  - Incisional Drape Policy: drape-lift pathway ("never re-adhere a lifted drape over an open wound").
  - Protocol Deviations & Escalation: event-specific responses (glove contaminated during implant handling, implant touched by non-sterile staff, wrong antibiotic).
  - Contamination-Sensitive Phases: phase-specific responses.
- **Other:**
  - Wound Management & Dressing: bandaging technique (padded layers, 2-finger rule, padding of bony prominences, labelling, change schedule) [19].
  - Patient Positioning & Limb Isolation: limb suspension and tie-out, padding of pressure points, positioning record [18].
  - Contamination-Sensitive Phases: four named high-risk phases with verbal call-outs [15].
  - Procedure-Specific Planning: planning the day before, imaging availability, flag for expected duration over 90 min [12/13/14].
  - Surgical Site Antisepsis: dilute aqueous chlorhexidine for mucosa and ears; warning against concentrated chlorhexidine near the eye; documenting the agent [05].
  - Postoperative Follow-Up Schedule: implant and imaging rechecks; appointments booked before discharge [20/21].

### Numeric parameters in legacy protocols that the revised protocols omit or change

| Legacy protocol | Legacy says | Revised protocol says |
|---|---|---|
| Instrument Sterility | 134 °C for 3 min (pre-vacuum) or 121 °C for 15 min (gravity) | 01: validated cycle; no universal parameters (CR-1) |
| Preoperative Skin Preparation | CHG ≥ 30 s or PVI 2 min; ≥ 3 scrub–rinse cycles | 05: product-specific concentration, sequence and contact time (CR-5) |
| Clipping Timing & Technique | Within 1 h of incision; blades #40/#10; margin ≥ 10 cm | 04: after induction, shortly before surgery; manufacturer instructions; sufficient area (CR-4) |
| Antimicrobial Prophylaxis / Plan | Cefazolin 22 mg/kg; redose every 90–120 min (plan: every 90 min if over 2 h); stop within 24 h | 06: 22–25 mg/kg (dogs); consider redosing every 2 h; stop at closure in uncomplicated clean surgery (CR-8) |
| Hand Hygiene | Chlorhexidine 4 % or alcohol–CHG for 2–5 min; routine rub for 20–30 s | 10 and 07: validated formulation and contact time (CR-6) |
| Anesthesia & Vascular Access Control | 70 % isopropyl alcohol for 15 s on ports | 03: disinfect and allow drying |
| OR Environment / Ventilation | 18–24 °C; 40–60 % RH; ≥ 15 air changes per hour | Not specified |
| Sterile Field Maintenance | ≥ 30 cm between sterile and non-sterile personnel | 11: no distance |
| Incisional Drape Policy | Press edges for 30 s; inspect every 20–30 min | 18: monitor for lift (CR-10) |
| Wound Management & Dressing | Bandage changes at 24–48 h, then every 2–3 days | 19: surgeon plan; "first 48 hours" (CR-11) |
| Follow-Up Schedule / Incision Monitoring | Rechecks at 3–5 d and 10–14 d; 30-day implant check | 20: procedure-specific schedule |
| SSI Surveillance | 30 d (non-implant), 90 d or 1 year (implant); CDC NHSN criteria | 22: 30 days including implants; later infections recorded; veterinary consensus definitions |

Related policy changes:

- **Glove change before implant handling.** Legacy calls it "non-negotiable". The revised protocols say "consider … according to hospital policy" (CR-9, CR-15).
- **Implant touching a non-sterile surface.** Legacy says "discard". 12 says "replace … or follow validated reprocessing instructions".
- **Incise drapes.** Legacy favours antimicrobial-impregnated drapes for high-risk cases. 18 says they should not be used routinely for SSI prevention (CR-10).
- **High-risk tier.** Legacy says "Antiseptic lavage indicated" for the High tier. 14 makes adjunctive lavage a clinical choice (CR-7).

## 9. QR and redirect validation

Run against the production build (`next build`, then `next start`), with fresh scripts and a separate QA pass. Every check passed.

| Check | Result |
|---|---|
| 28 stable topic routes (`/t/<slug>`, of which 23 are QR codes) | All return 307 to the configured destination. Every destination returns 200, and every `#stage-N` anchor exists on its page. Topic slugs are unchanged, so printed QR codes need no change. |
| 32 clinical activities (28 printed, 4 additional) | Each has exactly one View Protocol link, and each leads to a revised protocol. "Protocol in development" no longer appears anywhere. The 4 additional cards' key points match their protocol's Critical Control Points exactly. |
| 47 legacy URLs (`/protocols/<legacy-slug>`) | 45 return 307 to their mapped destination, which returns 200, with valid anchors. `sterile-field-maintenance` and `ssi-surveillance` return 200 as revised protocols. |
| Legacy fragment compatibility | `/protocols/instrument-sterility` redirects to Protocol 01, which carries the ids `step-1` to `step-7`, each placed at the matching stage. |
| Legacy archive | All 47 `/protocols/legacy/<slug>` pages return 200, with the archive notice and `noindex`. |
| Earlier redirects | `/instructions` still returns 308 to `/posters`. The retired V2-preview protocol slugs and the section redirects are unchanged. |
| Build-time redirect checks | No loops, no chains, no destination that is not a live route, no duplicate source, and no redirect hiding a live page. |

## 10. Build and testing

| Test | Result |
|---|---|
| `next build` (104 static pages), `tsc --noEmit`, `next lint` | Pass, with no warnings |
| Build-time validation (parser, topics, posters, legacy map, anchors, redirects) | Pass. A malformed protocol file, unknown anchor or unmapped legacy protocol fails the build. |
| Fidelity | All 700 public items in the 22 files (paragraphs, bullets, stage headings, CCPs, pitfalls, What Actually Matters, evidence entries and table cells) appear verbatim on the rendered pages. Sections and stages are in source order. |
| Metadata | Title, location, phase, responsible personnel, status, associated activities, version and date match the source on all 22 pages. |
| Draft status | The draft notice is on all 22 protocol pages and on the library index. |
| Internal notes | No handoff-note text, CR numbers, implementation metadata or commit references appear on any of 94 pages checked. The only keyword matches were the words "commit" and "handoff" in original legacy clinical text. |
| Supporting Evidence | Collapsed by default with `aria-expanded="false"`. In headless Chrome it expands on click and shows its references and DOI links. Its content is now in the page HTML and prints even when collapsed. |
| External resources | `https://veterinaryhandhygiene.org/#protocols` appears on protocols 07 and 10. |
| Internal links | 176 unique internal links across 31 pages (home, library, archive, 22 protocols, 6 posters) all resolve, and every fragment exists. |
| Mobile layout | At a 390 px viewport there is no horizontal overflow on any of the 22 protocol pages, the library or the archive (headless Chrome, device emulation). |
| Sitemap and metadata | The sitemap lists the 22 revised protocols and no legacy URLs. Each protocol page has a title, description and canonical URL. The preview build is `noindex` site-wide, as before. |
| Unrelated pages | Home, checklist, posters, procedures (5 sheets), SSI Definitions (with core, wound classification and surveillance), About, Contributors and Review all return 200. The checklist is unchanged. |
| Parser edge cases | DOIs containing parentheses, `http://` links, and rejection of nested or stray markdown were tested. |
| Code review | PASS, with no critical issues. The latent parser issues it raised were fixed: URLs with parentheses, nested markup, `http://` links and stray asterisks. Also fixed: printing of Supporting Evidence, section headings for What Actually Matters and Supporting Evidence, and the redirect-collision checks. |

## 11. Outstanding issues

1. **Hand hygiene destination changed.**
   - On 2 December the Hand Hygiene card and `/t/hand-hygiene` led directly to veterinaryhandhygiene.org. As this brief asks, they now lead to Routine Hand Hygiene (07).
   - That page shows the external resource as its instructional resource, and so does Surgical Hand Preparation (10).
   - Dr Verwilghen's review of both protocols is pending (V2 README).
2. **Additional activity key points.** These now come from the revised protocols' Critical Control Points (§6.1). Confirm that this rule should continue.
3. **Legacy redirects are temporary (307).**
   - Make them permanent once the mapping is approved.
   - Decide what happens to the 10 retained legacy protocols: write new protocols, consolidate them, or keep them as archived references.
4. **Supporting Evidence when printed.** It is now always included in the page and in print, and collapsed on screen. The legacy pages use the same component, so they benefit too.
5. **Normothermia sidebar.** The draft procedure-sheet link for Maintain Normothermia still points to Patient Preparation, skin preparation, the section that mentions preventing hypothermia. No sheet has a normothermia section.
6. **README wording.** The V2 README says "no website changes authorised". This implementation was authorised by the 2 December brief. The README is unchanged because it is a supplied source file.
7. **Clinical approval.** None of the revised protocols is marked approved. Each page shows its draft status until approval is recorded.
8. **vetssi.org is attached to the preview site.** Deployment used the existing preview workflow (Netlify site `vetssi-website-v3`). The Netlify output names `https://vetssi.org` as that site's production URL.
   - On 2 December 2026, vetssi.org resolved to Netlify. Over HTTP it served this preview, with `X-Robots-Tag: noindex, nofollow`. HTTPS failed because no certificate was in place.
   - `DOMAIN_MIGRATION.md` describes vetssi.org as the planned canonical domain, "prepared, NOT activated".
   - No domain or DNS settings were changed in this work.
   - **Confirmed by the owner (2 December 2026):** vetssi.org should be attached to the preview site. An HTTPS certificate is still to be provisioned.

## 12. Addendum: revised poster artwork (2 December 2026)

The six posters were replaced with the revised artwork in `posters/revised/` and are now at revision 0.2. The site's poster text was re-transcribed from the new artwork. Activity headings keep the site's title case. Changes:

| Poster | Change on the artwork | Site mapping |
|---|---|---|
| 1 | "Store and Maintain" split into **Store** and **Maintain**. Store: "Maintain packaging integrity and prevent damage." replaces "Check packaging integrity and expiration before use." Maintain adds "Monitor and maintain equipment according to the manufacturer's recommendations." Sterilise ends "…before release." | Store → new topic `/t/storage`; Maintain → `/t/traceability`. Both lead to Protocol 01, Stage 5. Maintain is *partial*: Protocol 01 does not cover steriliser or equipment maintenance. |
| 2 | New closing statement: "Before entering, ask yourself whether your presence is necessary." | No mapping change |
| 3 | New closing statement: "Patient preparation reduces contamination and the risk of SSI." | No mapping change |
| 4 | "Before entering, ask yourself whether your presence is necessary." is now numbered item 01. New closing statement. | Shown as numbered item 1; activities are numbered from 2 |
| 5 | Surgical Team Discipline is no longer an activity. "Surgical team discipline supports a safe and controlled operating environment." is now the closing statement. | Now an Additional Clinical Activity linked to Protocol 15. `/t/team-discipline` stays live. |
| 6 | New objective and five new activities: **Protect the Surgical Site** (revised checks), **Monitor the Incision**, **Manage Activity**, **Provide Ongoing Care** and **Ensure Follow-up**. Postoperative Monitoring, Discharge Preparation and Continue Active Surveillance After Discharge were removed. New closing statement. | Protect → 19. Monitor the Incision → 20, Stage 3. Manage Activity → new topic `/t/activity-management` → 20, Stage 2 (*partial*: the poster's examples are not in a protocol). Provide Ongoing Care → `/t/owner-instructions` → 21 (*partial*: no revised protocol covers analgesia). Ensure Follow-up → `/t/active-surveillance` → 22, Stage 2. |

**Counts.** There are now 34 activities: 29 printed and 5 additional. All 22 revised protocols are still linked from at least one activity. All existing `/t/` routes are kept.

**For review:**

- **Stale "Associated poster activities".** The supplied protocol files still give the earlier activity names for Protocols 01, 15, 19, 20, 21 and 22. The source files were not edited. The site's "Clinical activities" sidebar lists the current links.
- **Location QR codes, decided by the owner on 2 December 2026.** The revised artwork has one QR code per poster, and each now encodes its poster page: `https://vetssi.org/posters/<slug>`.
  - **On the site:** the codes are placed over the placeholders in the downloadable posters, and each decodes to its page.
  - **For the designer:** print-quality files (SVG and PNG with a quiet zone) are in `docs/poster-qr-codes/`.
  - **Domain:** the site's canonical domain (`SITE_URL`) is now `https://vetssi.org`.
  - **HTTPS:** the codes resolve only once vetssi.org has an HTTPS certificate in Netlify.
- **Poster 6 wording.**
  - Poster 6 no longer mentions hand hygiene around wound care, the recovery app or active surveillance.
  - Its recheck example, "10–14 days", matches the site's surveillance timeline. Protocol 22 does not give a recheck day.
