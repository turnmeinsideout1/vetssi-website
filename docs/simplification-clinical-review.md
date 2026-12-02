# VetSSI simplification: clinical review report

2 December 2026. For clinical reviewers (Dr Vezzoni and contributors).

**Purpose.** The simplification makes the legacy protocols the destination of every poster activity and QR code. This report lists where the protocol a poster links to:

- disagrees with the poster or the newer procedure sheet, or
- leaves out a point the poster makes.

**Status.** Nothing here has been changed. The protocols remain unchanged and labelled "Legacy protocol: under clinical review". The procedure-sheet content stays live at `/procedures`. Each item needs a clinical decision.

**Sources.**

- Posters: `content/posters.ts`, transcribed from the draft artwork.
- Procedure sheets: `content/sheets/`, adapted from the Clinica Vezzoni procedures and the Mosaic R2 manuscript. These carry their own open questions in `content/sheets/clinical-review.md`.
- Protocols: `data/protocols.ts`, the V1 library.

## Conflicts between the linked protocol and the poster or sheet

| ID | Topic | Protocol says | Poster / procedure sheet says | Question for review |
|---|---|---|---|---|
| CR-1 | Sterilisation cycle | `instrument-sterility`: 134 °C for 3 min (pre-vacuum) or 121 °C for 15 min (gravity) | Poster 1: "Use a validated sterilisation cycle". Sheet 01: validated cycles; load per the manufacturer's instructions; reserve immediate-use steam sterilisation for urgent cases | Keep fixed parameters, or defer to validated, manufacturer-specific cycles? |
| CR-4 | Clipping timing | `clipping-timing-technique`: "ideally within 1 hour of incision"; blade sizes; 10 cm margin | Poster 3: "Clip after induction, shortly before surgery"; "Disinfect clippers between patients". Sheet 02: after induction, outside the operating room; vacuum loose hair | Adopt "after induction"? Add clipper disinfection? Keep blade size and margin figures? |
| CR-5 | Skin preparation | `preoperative-skin-preparation`: scrub-solution clean; at least 3 alternating scrub-and-rinse cycles; chlorhexidine 30 s or povidone-iodine 2 min | Poster 3: "Clean to remove visible soil"; "approved antiseptic with the validated contact time". Sheet 02: neutral soap or detergent first, then product-specific technique and contact time | Replace fixed cycles and times with product-specific instructions (as the sheet 02 review already proposes)? |
| CR-6 | Surgical hand preparation | `hand-hygiene` (Surgeon tab): brushless chlorhexidine 4% or a chlorhexidine-alcohol formulation for 2–5 min | Sheet 03: non-medicated soap wash at the start of the day; sterile towels; alcohol rub meeting EN 12791 for the manufacturer's contact time; no brushes; air-dry | Align with the sheet? Should Dr Verwilghen's resources be the reference? Should routine hand hygiene (the Five Moments, Poster 3) and surgical hand preparation become two protocols? |
| CR-8 | Prophylaxis duration and redosing | `antimicrobial-prophylaxis`: redose every 90–120 min for procedures over 90 min; discontinue within 24 h. `antimicrobial-prophylaxis-plan`: interval based on half-life | Sheet 04: cefazolin 22–25 mg/kg, consider redosing every 2 h (ENOVAT). Sheet 05: discontinue at closure for uncomplicated clean surgery | Adopt the ENOVAT interval and "discontinue at closure"? |
| CR-9 | Double gloving | `glove-change-protocol`: two pairs "for procedures involving implants" | Sheet 03: two pairs of sterile gloves (all scrubbed staff); consider coloured indicator undergloves | Double-glove routinely, or only for implants? |
| CR-10 | Incise drapes | `incisional-drape-policy` (pitfall): plain drapes are a mistake "where antimicrobial-impregnated versions are indicated" | Sheet 04: if used, apply to dry skin; do not present routine use as established for SSI prevention | Remove the implied recommendation for impregnated drapes? This also bears on product neutrality. |
| CR-11 | Dressing timing | `wound-management`: change bandages at 24–48 h, then every 2–3 days | Poster 6: "Maintain a clean, dry wound". Sheet 05: protect during the first 48 h; adjust to the wound and patient behaviour | Align the timing? |

## Poster points that the linked protocol does not cover

| ID | Poster activity | Missing from the protocol |
|---|---|---|
| CR-2 | Poster 1: Clean, Package, Store and Maintain | PPE; separating dirty and clean processing areas; pack labelling (date, load, indicator); documenting sterilisation cycles and load records |
| CR-3 | Poster 2: Surgical Clothing, Cap | Tuck the scrub top in; cover the ears (`or-attire-standards` covers hair and beards but not ears) |
| CR-7 | Poster 5: Intraoperative Lavage (QR "Closure Protocol") | No protocol covers irrigation or lavage. `closure-technique` covers layered closure only. `wound-management` step 2 mentions saline irrigation for contaminated cases only. A closure protocol is planned (decision D2). |
| CR-12 | Poster 6: Postoperative Monitoring | "Follow a standardized recovery plan"; "Use a postoperative recovery app… where available". Nothing covers either. Check that the app wording stays product-neutral. |
| CR-13 | Poster 3: Maintain Normothermia | No protocol. Sheet 02 says only "prevent hypothermia". |
| CR-14 | Poster 4: Use Dedicated Theatre Footwear | No content anywhere on the site |
| CR-15 | Additional: Gowning and gloving | No gowning protocol. Sheet 03 has two lines. |

## Checklist changes for review

The checklist (`content/sheets/06-checklist.md`, `/checklist`) is Draft 0.1, pending clinical approval. Two changes affect the lavage item:

| Date | Change | Checks (Sign In / Time Out / Sign Out) |
|---|---|---|
| 1 December 2026 | Added to Sign Out: "Adjunctive antiseptic lavage performed before wound closure." | 7 / 7 / 7 (21) |
| 2 December 2026 | Removed from Sign Out. Added to Time Out, directly after "Antimicrobial prophylaxis indication and administration timing confirmed.": "Adjunctive antiseptic lavage prepared for use before wound closure." | 7 / 8 / 6 (21) |

| ID | Question for review |
|---|---|
| CR-16 | Confirm the wording and placement of the Time Out lavage item. It now confirms that lavage is *prepared*, and nothing in Sign Out confirms that it was *performed*. Is a Sign Out confirmation wanted? |
| CR-17 | The item names adjunctive *antiseptic* lavage. Sheet 04 §Irrigation says antiseptic lavage "may be considered as an adjunct", and Poster 5 says "Use sterile irrigation solutions". Should the item be conditional ("when planned"), so that it does not read as required for every case? It must also stay product-neutral. Relates to CR-7. |

The downloadable checklist PDF was re-rendered from the updated page. Its source hash in `public/downloads/checklist-pdf.json` is checked at build time.

## Candidates for new or expanded protocols

Listed for planning only. None will be written in this phase.

1. Closure and intraoperative lavage (CR-7)
2. Gowning and gloving (CR-15, CR-9)
3. Surgical hand preparation, separate from routine hand hygiene (CR-6)
4. Perioperative normothermia (CR-13)
5. Theatre footwear, possibly as an addition to `or-attire-standards` (CR-14)
6. Sterilisation documentation and traceability, as an addition to `instrument-sterility` (CR-2)
