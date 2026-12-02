# VetSSI.com: Phase A audit and clinical content mapping

Prepared 1 December 2026 for the Clinical Implementation Framework brief.
Nothing on the website has been changed. This report records what exists, where
it lives, and how the six posters and the planned sequential instructions map
onto it.

---

## 1. What exists today

The repository holds three generations of the site. This is the most important
finding of the audit, because each generation treats the protocol library
differently.

| Generation | Branch | Status | Clinical content |
|---|---|---|---|
| **V1** | `main` | **Live on vetssi.com** | **47 protocols** at `/protocols/<slug>`, plus contamination pathways, roles, videos, resources and SSI Definitions |
| V2 | `v2` | Superseded preview | 12 protocols / 142 practices. Archived on this branch in `content/protocols/`. It has no routes. |
| VetSSI.org preview | `vetssi-org-preview` (this branch) | Private review preview (`vetssi-website-v3` on Netlify) | 5 procedure sheets + Surgical Safety Checklist, all **draft 0.1, pending clinical approval**, plus the SSI Definitions framework |

**The conflict.** The previous brief (`VetSSI_implementation/implementation.md`)
removed the 47 V1 protocols from public view. On this branch every
`/protocols/<slug>` URL currently 301-redirects to a procedure sheet section
(`content/redirects.mjs`). The new brief requires the opposite: the protocol
library is the shared educational foundation, and its URLs must be preserved.
If this branch were released as it stands, all 47 live protocol URLs would stop
resolving to their own pages.

### Technical baseline (this branch)

- Next.js 14 App Router, TypeScript strict, Tailwind 3, lucide-react. All pages are statically generated. There is no CMS, database or registration.
- Clinical text lives in markdown (`content/sheets/*.md`) and is parsed at build time by `lib/sheets.ts`. The parser fails the build on unknown syntax, a 7/7/7 checklist violation, a broken deep link, or an approval status that disagrees with its approval record.
- Approval is tracked per sheet and per revision. The draft banner disappears per sheet only when approval is recorded.
- Hosting is Netlify. `middleware.ts` adds a basic-auth gate. Every deploy is noindexed unless `VETSSI_INDEXABLE=true`. Open preview mode is `VETSSI_PREVIEW_OPEN=true`.
- `SITE_URL = https://vetssi.com` (`lib/site.ts`). `DOMAIN_MIGRATION.md` still describes vetssi.org as the planned canonical domain.
- Redirects are built and validated at build time (`content/redirects.mjs`): no loops, no chains, destinations must be live routes.
- There is no test runner. Verification has used throwaway Puppeteer scripts (see `MIGRATION.md §8`).

### Routes on this branch

`/`, `/checklist`, `/procedures`, `/procedures/<slug>` (5), `/ssi-definitions`,
`/ssi-definitions/core`, `/ssi-definitions/core/<slug>` (7),
`/ssi-definitions/wound-classification`, `/ssi-definitions/surveillance`,
`/about`, `/contributors`, `/review` (preview only), plus sitemap, robots and OG images.

### Download functionality

| Resource | Today | Gap against the brief |
|---|---|---|
| Surgical Safety Checklist | Browser print / save-as-PDF. Prints on one page with blank patient fields. No registration. | There is no direct file download. |
| Procedure sheets | Browser print / save-as-PDF | None for this phase |
| V1 "Downloadable tools" (`main`: preop checklist, antibiotic quick reference, audit template) | Listed with file sizes but **no files exist**. The buttons lead nowhere. | Do not carry these forward. |
| Posters | Not on the site | Everything still needs to be built |

---

## 2. Inventory: existing clinical protocols (V1, live on vetssi.com)

All 47 are in `data/protocols.ts` on `main`. The URL pattern is
`https://vetssi.com/protocols/<slug>`. Each protocol has a clinical objective,
critical control points, a numbered **step list** (5–9 steps), pitfalls,
expert insight and evidence citations. Two protocols (marked AUD) have separate
staff and surgeon step lists. Seventeen (marked MID) also carry a structured
checklist or decision block.

| # | Slug (identifier) | Title | Phase | Categories (pathways) | Steps |
|---|---|---|---|---|---|
| 1 | patient-risk-stratification | Patient Risk Stratification | Preoperative | patient | 7 |
| 2 | preoperative-skin-preparation | Preoperative Skin Preparation | Preoperative | patient | 7 |
| 3 | clipping-timing-technique | Clipping Timing & Technique | Preoperative | patient | 7 |
| 4 | surgical-site-antisepsis | Surgical Site Antisepsis | Preoperative | patient, field isolation | 7 |
| 5 | antimicrobial-prophylaxis | Antimicrobial Prophylaxis | Preoperative | intraop adjuncts | 7 |
| 6 | surgical-team-preparation | Surgical Team Preparation | Preoperative | surgical team | 6 |
| 7 | hand-hygiene | Hand Hygiene | Preoperative | surgical team | 6 · AUD |
| 8 | or-attire-standards | OR Attire Standards | Preoperative | team, OR environment | 6 |
| 9 | anesthesia-vascular-access-control | Anesthesia & Vascular Access Control | Preoperative | intraop adjuncts | 6 |
| 10 | iv-catheter-placement | IV Catheter Placement | Preoperative | intraop adjuncts | 6 |
| 11 | medication-handling | Medication Handling | Preoperative | intraop adjuncts | 6 |
| 12 | or-environment-setup | OR Environment & Room Setup | Preoperative | OR environment | 6 |
| 13 | or-behavior-rules | OR Behavior Rules | Intraoperative | team, OR environment | 6 |
| 14 | or-traffic-control | OR Traffic Control | Intraoperative | OR environment | 6 |
| 15 | draping-technique | Draping Technique | Intraoperative | field isolation | 7 |
| 16 | sterile-field-maintenance | Sterile Field Maintenance | Intraoperative | field isolation, team | 7 |
| 17 | glove-change-protocol | Glove Change Protocol | Intraoperative | team, instruments/implants | 6 |
| 18 | instrument-sterility | Instrument Sterility | Intraoperative | instruments/implants | 7 |
| 19 | implant-handling | Implant Handling Protocol | Intraoperative | instruments/implants, team | 7 |
| 20 | contamination-event-response | Contamination Event Response | Intraoperative | team, field, instruments | 6 |
| 21 | closure-technique | Closure Technique | Intraoperative | surgical technique | 6 |
| 22 | wound-management | Wound Management & Dressing | Postoperative | postoperative care | 9 |
| 23 | incision-monitoring | Incision Monitoring | Postoperative | postoperative care | 7 |
| 24 | patient-self-trauma-prevention | Patient Self-Trauma Prevention | Postoperative | postoperative care | 6 |
| 25 | owner-discharge-instructions | Owner Discharge Instructions | Postoperative | postoperative care | 6 |
| 26 | postoperative-antibiotic-decisions | Postoperative Antibiotic Decisions | Postoperative | postop care, adjuncts | 7 |
| 27 | case-risk-stratification | Case Risk Stratification | Pre-case planning | patient, team | 6 · MID |
| 28 | preoperative-patient-screening | Preoperative Patient Screening | Pre-case planning | patient, team | 7 · MID |
| 29 | procedure-specific-planning | Procedure-Specific Planning | Pre-case planning | instruments, team, adjuncts | 8 · MID |
| 30 | antimicrobial-prophylaxis-plan | Antimicrobial Prophylaxis Plan | Pre-case planning | adjuncts, team | 7 · MID |
| 31 | sterility-readiness-check | Sterility Readiness Check | Pre-case planning | instruments, team | 7 · MID |
| 32 | patient-admission-hygiene | Patient Admission & Holding Area Hygiene | Preoperative | patient, OR environment | 5 · MID |
| 33 | transfer-after-clipping | Transfer After Clipping | Preoperative | patient, OR environment | 7 · MID |
| 34 | gloves-outside-sterile-field | Gloves Outside the Sterile Field | Preoperative | team, patient | 7 · AUD |
| 35 | infusion-line-preparation | Infusion Line Preparation | Preoperative | patient, team | 5 · MID |
| 36 | or-ventilation-environment | OR Ventilation & Environmental Control | Preoperative | OR environment | 7 |
| 37 | contamination-sensitive-phases | Contamination-Sensitive Phases | Preoperative | OR environment, team | 7 · MID |
| 38 | patient-positioning-isolation | Patient Positioning & Limb Isolation | Preoperative | patient, team | 6 · MID |
| 39 | incisional-drape-policy | Incisional Drape Policy | Preoperative | team, patient | 7 · MID |
| 40 | sterile-instrument-setup | Sterile Instrument Setup | Preoperative | instruments, team | 6 · MID |
| 41 | recovery-room-hygiene | Recovery Room Contamination Prevention | Postoperative | patient, OR environment | 7 · MID |
| 42 | cage-ward-hygiene | Cage & Ward Hygiene | Postoperative | patient, OR environment | 7 · MID |
| 43 | follow-up-schedule | Postoperative Follow-Up Schedule | Postoperative | patient | 7 · MID |
| 44 | protocol-deviations-escalation | Protocol Deviations & Escalation Pathway | Postoperative | team, patient | 7 · MID |
| 45 | compliance-metrics | Compliance Metrics | Postoperative | surgical team | 7 · MID |
| 46 | ssi-surveillance | SSI Surveillance | Postoperative | patient, team | 7 · MID |
| 47 | case-review-triggers | Case Review Triggers | Postoperative | surgical team | 7 · MID |

On `main`, `/protocols` is a filterable index by phase, pathway and role.
`/videos` lists 7 titles with no video files.

## 3. Inventory: checklists and sequential instructions

### Checklist (patient-specific sphere)

| Resource | Location | Status |
|---|---|---|
| Veterinary Surgical Safety Checklist: Sign In / Time Out / Sign Out, 7/7/7 items, printable patient fields | `content/sheets/06-checklist.md` → `/checklist` | **Draft 0.1, pending clinical approval.** It has one open reviewer question (the >7 mL/kg blood-loss threshold). The Sign Out lavage item was added on 1 December. |

The brief calls this "the approved surgical safety checklist". The repository
records no approval. The checklist will stay as it is and keep its draft label
until approval is recorded.

### Existing sequential (step-ordered) instruction content

No resource on any branch is labelled "sequential instructions". The ordered
instruction content that does exist is:

| Clinical activity | Existing instruction | Form | Status |
|---|---|---|---|
| Surgical hand preparation | Sheet 03 §Surgical hand preparation (`/procedures/surgical-team-preparation#surgical-hand-preparation`) | **8 numbered steps** | Direct match |
| Instrument reprocessing | Sheet 01 (`/procedures/instrument-cleaning-sterilization`): Cleaning → Pack preparation → Sterilization → Storage and use | Ordered stages; the bullets within each stage are not numbered | Partial match (shown as interim) |
| Patient skin preparation | Sheet 02 §Clipping + §Skin preparation | Short ordered bullets | Partial match |
| Surgical closure | Sheet 04 §Technique and closure; V1 `closure-technique` (6 steps) | Unordered bullets / protocol steps | Partial match |
| Postoperative wound care | Sheet 05 §Wound protection, §Self-trauma; V1 `wound-management` (9 steps) | Bullets / protocol steps | Partial match |
| Gowning and gloving | Sheet 03 §Gowning and gloving (2 bullets) | Not sequential | Content gap |
| Implant handling | V1 `implant-handling` (7 titled steps) | Protocol steps | Direct match (protocol only) |
| Sterile instrument set-up | V1 `sterile-instrument-setup` (titled steps) | Protocol steps | Direct match (protocol only) |
| Draping and limb isolation | V1 `draping-technique`, `patient-positioning-isolation` (titled steps) | Protocol steps | Direct match (protocol only) |
| IV catheter placement | Sheet 02 §Vascular access; V1 `iv-catheter-placement` (6 steps) | Bullets / protocol steps | Partial match |
| Intraoperative lavage | Sheet 04 §Irrigation | Unordered bullets | Content gap (no sequence) |
| Owner discharge | Sheet 05 §Discharge and follow-up; V1 `owner-discharge-instructions` | Bullets / protocol steps | Partial match |

Two other resources are relevant. Dr. Verwilghen's hand hygiene and surgical
hand preparation posters are **not in the repository**. Their files and
permission to use them are needed. The SSI Definitions, Wound Classification
(with its interactive classifier) and Surveillance framework are preserved and
working on this branch.

---

## 4. Mapping report: posters and clinical activities

How to read this table:

- **Existing instruction** is the newer procedure-sheet section: concise, reviewed with Dr. Vezzoni, draft 0.1.
- **Supporting protocol** is the V1 library page.
- The proposed QR / topic URL is explained in Phase B §4.
- Poster text was transcribed from the six PNG drafts in `/posters`. The transcription needs a clinical check before it goes live as web text.
- **Status** is **Direct** (the existing content covers the poster actions), **Partial** (covers some, or covers them with different emphasis) or **Gap** (no existing content).

### Poster 1: Instrument Processing and Sterilisation

| Sphere | Location | Activity (QR label) | Existing instruction | Supporting protocol | Existing URL | Status | Notes |
|---|---|---|---|---|---|---|---|
| Location | Instrument processing | Clean (*Cleaning Process*) | Sheet 01 §Cleaning | instrument-sterility | /procedures/instrument-cleaning-sterilization#cleaning | Partial | PPE is covered. **Separation of dirty and clean processing areas is not covered anywhere.** |
| Location | Instrument processing | Inspect (*Inspection*) | Sheet 01 §Cleaning (inspection bullet) | instrument-sterility | …#cleaning | Direct | Inspection sits in the Cleaning section, not its own section |
| Location | Instrument processing | Package (*Packaging*) | Sheet 01 §Pack preparation | instrument-sterility | …#pack-preparation | Direct | |
| Location | Instrument processing | Sterilise (*Sterilisation*) | Sheet 01 §Sterilization | instrument-sterility, sterility-readiness-check | …#sterilization | Direct | V1 gives fixed cycle parameters (134 °C / 3 min). The sheet says "validated cycles". See §6. |
| Location | Instrument processing | Store and Maintain (*Traceability*) | Sheet 01 §Storage and use | instrument-sterility | …#storage-and-use | Partial | Storage and expiry are covered. **Documenting cycles and keeping load records (traceability) is not covered.** |

### Poster 2: Surgical Changing Area

| Sphere | Location | Activity (QR label) | Existing instruction | Supporting protocol | Existing URL | Status | Notes |
|---|---|---|---|---|---|---|---|
| Location | Changing area | Surgical Clothing | Sheet 03 §Attire | or-attire-standards | /procedures/surgical-team-preparation#attire | Direct | |
| Location | Changing area | Surgical Cap | Sheet 03 §Attire | or-attire-standards | …#attire | Direct | |
| Location | Changing area | Surgical Mask | Sheet 03 §Attire | or-attire-standards | …#attire | Direct | |
| Location | Changing area | Before Entering the Theatre (no QR) | Sheet 03 §Attire ("check positioning before entry") | none | …#attire | Partial | The **mirror check** comes from the poster only |

### Poster 3: Patient Preparation

| Sphere | Location | Activity (QR label) | Existing instruction | Supporting protocol | Existing URL | Status | Notes |
|---|---|---|---|---|---|---|---|
| Location | Patient preparation | Establish Vascular Access (*IV Access*) | Sheet 02 §Vascular access | iv-catheter-placement; anesthesia-vascular-access-control | /procedures/patient-preparation#vascular-access | Direct | |
| Location | Patient preparation | Clip the Surgical Site (*Clipping*) | Sheet 02 §Clipping | clipping-timing-technique; transfer-after-clipping | …#clipping | Partial | **"Disinfect clippers between patients"** is not explicit (sheet: "clean maintained clippers"). V1 timing differs, see §6. |
| Location | Patient preparation | Prepare the Skin (*Skin Prep*) | Sheet 02 §Skin preparation | preoperative-skin-preparation; surgical-site-antisepsis | …#skin-preparation | Direct | |
| Location | Patient preparation | Antimicrobial Prophylaxis (*Prophylaxis*) | Sheet 02 §Antimicrobial prophylaxis | antimicrobial-prophylaxis; antimicrobial-prophylaxis-plan | …#antimicrobial-prophylaxis | Direct | |
| Location | Patient preparation | Hand Hygiene (no QR) | Sheet 03 §Routine hand hygiene | hand-hygiene (covers *surgical* scrub, not routine) | /procedures/surgical-team-preparation#routine-hand-hygiene | Partial | The sheet lists the five moments but does not name them. **This is where Dr. Verwilghen's posters belong.** |
| Location | Patient preparation | Maintain Normothermia (no QR) | Sheet 02 §Skin preparation ("prevent hypothermia") | none dedicated | /procedures/patient-preparation#skin-preparation | **Gap** | There is no normothermia protocol or instruction |

### Poster 4: Operating Theatre Entrance

| Sphere | Location | Activity (QR label) | Existing instruction | Supporting protocol | Existing URL | Status | Notes |
|---|---|---|---|---|---|---|---|
| Location | Theatre entrance | "Is your presence necessary?" (no QR) | Sheet 04 §OR discipline | or-traffic-control | /procedures/intraoperative-measures#or-discipline | Direct | |
| Location | Theatre entrance | Limit Personnel (*Theatre Access*) | Sheet 04 §OR discipline | or-traffic-control | …#or-discipline | Direct | |
| Location | Theatre entrance | Keep the Theatre Controlled (*Door Control*) | Sheet 04 §OR discipline | or-traffic-control | …#or-discipline | Direct | |
| Location | Theatre entrance | Dedicated Theatre Footwear (*Theatre Footwear*) | none | none | none | **Gap** | **Footwear appears nowhere in V1, V2 or the sheets.** A QR code needs an interim destination, or the panel needs to be held back. |

### Poster 5: Operating Theatre

| Sphere | Location | Activity (QR label) | Existing instruction | Supporting protocol | Existing URL | Status | Notes |
|---|---|---|---|---|---|---|---|
| Location | Operating theatre | Protect the Sterile Field (*Sterile Field*) | Sheet 04 §Sterility and isolation | sterile-field-maintenance; draping-technique; contamination-event-response | /procedures/intraoperative-measures#sterility-and-isolation | Direct | |
| Location | Operating theatre | Handle Instruments and Implants Aseptically (*Implants*) | Sheet 04 §Gloves and implants | implant-handling; glove-change-protocol | …#gloves-and-implants | Direct | |
| Location | Operating theatre | Surgical Technique (*Technique*) | Sheet 04 §Technique and closure | closure-technique | …#technique-and-closure | Direct | |
| Location | Operating theatre | **Intraoperative Lavage** (*Closure Protocol*) | Sheet 04 §Irrigation (lavage) + §Technique and closure; Checklist Sign Out lavage item | closure-technique (**no lavage content**) | …#irrigation | Partial | **No single "approved closure protocol" exists.** The lavage guidance is in sheet 04 §Irrigation. The V1 closure protocol does not mention lavage. A clinical decision on the destination is needed. |
| Location | Operating theatre | Antimicrobial Prophylaxis (*Prophylaxis*) | Sheet 04 §Antimicrobial redosing | antimicrobial-prophylaxis-plan | …#antimicrobial-redosing | Direct | Same printed label as Poster 3, different content. See Phase B §4. |
| Location | Operating theatre | Surgical Team Discipline (no QR) | Sheet 04 §OR discipline | or-behavior-rules; contamination-event-response | …#or-discipline | Direct | |

### Poster 6: Recovery and Hospitalisation (the poster artwork is titled "Postoperative Care")

| Sphere | Location | Activity (QR label) | Existing instruction | Supporting protocol | Existing URL | Status | Notes |
|---|---|---|---|---|---|---|---|
| Location | Recovery / ward | Protect the Surgical Site (*Wound Protection*) | Sheet 05 §Wound protection, §Self-trauma | wound-management; patient-self-trauma-prevention | /procedures/postoperative-measures#wound-protection | Direct | |
| Location | Recovery / ward | Postoperative Monitoring (*Recovery Support*) | Sheet 05 §Recovery | incision-monitoring; recovery-room-hygiene; cage-ward-hygiene | …#recovery | Partial | **The recovery app recommendation has no existing source.** The closest is V1's "callback or photo-share option" in owner-discharge-instructions. It must stay platform-neutral. |
| Location | Recovery / ward | Discharge Preparation (*Owner Instructions*) | Sheet 05 §Discharge and follow-up | owner-discharge-instructions | …#discharge-and-follow-up | Direct | |
| Location | Recovery / ward | Active Surveillance After Discharge (no QR) | Sheet 05 §Discharge and follow-up | ssi-surveillance; follow-up-schedule | /ssi-definitions/surveillance | Direct | The poster gives no day counts. The timeframes stay in the Surveillance framework, as the brief requires. |

### Patient-specific and task-specific rows

| Sphere | Location | Activity | Existing instruction | Supporting protocol | Existing URL | Status | Notes |
|---|---|---|---|---|---|---|---|
| Patient | Theatre | Surgical Safety Checklist (Sign In / Time Out / Sign Out) | Checklist | surgical-team-preparation; antimicrobial-prophylaxis; sterility-readiness-check | /checklist | Direct | Draft 0.1. Needs a direct-download file. |
| Task | Scrub area | Surgical hand preparation | Sheet 03 §Surgical hand preparation | hand-hygiene | …#surgical-hand-preparation | Direct | V1 conflicts with the sheet, see §6 |
| Task | Instrument processing | Instrument reprocessing | Sheet 01 | instrument-sterility | /procedures/instrument-cleaning-sterilization | Direct | |
| Task | Patient preparation | Patient skin preparation | Sheet 02 §Clipping, §Skin preparation | preoperative-skin-preparation; surgical-site-antisepsis | …#skin-preparation | Partial | |
| Task | Theatre | Gowning and gloving | Sheet 03 §Gowning and gloving | glove-change-protocol | …#gowning-and-gloving | **Gap** | Two bullets. No ordered sequence exists. |
| Task | Theatre | Sterile set-up and draping | V1 steps | sterile-instrument-setup; draping-technique; patient-positioning-isolation | /protocols/… | Direct (protocol only) | |
| Task | Theatre | Implant handling | V1 steps | implant-handling | /protocols/implant-handling | Direct (protocol only) | |
| Task | Theatre | Surgical closure | Sheet 04 §Technique and closure | closure-technique | …#technique-and-closure | Partial | |
| Task | Theatre | Intraoperative lavage | Sheet 04 §Irrigation | none | …#irrigation | **Gap** | No step sequence. Keep it product-neutral. |
| Task | Recovery / ward | Postoperative wound care | Sheet 05 §Wound protection | wound-management | …#wound-protection | Partial | |
| Task | Recovery / ward | Owner discharge | Sheet 05 §Discharge and follow-up | owner-discharge-instructions | …#discharge-and-follow-up | Partial | |

### Reuse across locations

- Hand hygiene appears on Posters 3 and 6 and supports the checklist. That is one destination for all three.
- Antimicrobial prophylaxis appears on Posters 3 and 5 and in the checklist Time Out and Sign Out stages. Sheet 02 covers administration and sheet 04 covers redosing.
- Sheet 04 §OR discipline serves three Poster 4 activities and one Poster 5 activity.
- Sheet 03 §Attire serves all three Poster 2 activities.
- Instrument sterility serves Poster 1 (process) and Poster 5 (opening packs) through sterility-readiness-check.

---

## 5. Gap summary

| # | Gap | Where it shows | Interim proposal |
|---|---|---|---|
| G1 | Dedicated theatre footwear | P4 · QR *Theatre Footwear* | No destination exists. Point the topic URL at sheet 04 §OR discipline with an "in development" note, or remove the QR code from the panel. Clinical decision needed. |
| G2 | Dirty and clean area separation in instrument processing | P1 · *Cleaning Process* | Point to sheet 01 §Cleaning and record the gap |
| G3 | Sterilisation documentation and load records (traceability) | P1 · *Traceability* | Point to sheet 01 §Storage and use and record the gap |
| G4 | Postoperative recovery apps (platform-neutral) | P6 · *Recovery Support* | Point to sheet 05 §Recovery and record the gap |
| G5 | Normothermia | P3 panel | Point to sheet 02 §Skin preparation and record the gap |
| G6 | One "approved closure protocol" that includes lavage | P5 · *Closure Protocol* | Clinical decision needed (Phase B, decision D2) |
| G7 | Gowning and gloving sequence | Task sphere | Point to sheet 03 and record the gap |
| G8 | Intraoperative lavage sequence | Task sphere | Point to sheet 04 §Irrigation and record the gap |
| G9 | Mirror check, and disinfecting clippers between patients | P2, P3 | Text exists on the posters only. Confirm it as approved poster wording. |
| G10 | Dr. Verwilghen's hand hygiene posters | P3 / hand hygiene | Need the files and permission |
| G11 | Print-quality poster files | All posters | The supplied PNGs are about 1200 px wide. That is fine on screen and too low for A3 or A4 print. The QR codes in them do not work. |

## 6. V1 protocols that differ from the newer sheets and posters

These matter because linking a poster to a V1 protocol presents that protocol
as the supporting depth. The list is not exhaustive. A full comparison is a
task for the clinical reviewer.

| Topic | V1 protocol says | Sheet / poster says |
|---|---|---|
| Surgical hand preparation | `hand-hygiene`: chlorhexidine 4% or alcohol-chlorhexidine for 2–5 min, with a pre-scrub wash each time | Sheet 03: non-medicated soap wash only at the start of the day or when soiled, no brushes, alcohol-based rub meeting EN 12791 for the manufacturer's contact time |
| Clipping timing | `clipping-timing-technique`: "within 1 hour of incision", a size 40 blade, a 10 cm margin | Sheet 02 and Poster 3: "after induction, shortly before surgery" |
| Irrigation | `wound-management`: irrigate "in contaminated or clean-contaminated cases" | Sheet 04: regular irrigation in clean surgery, with antiseptic lavage as an option before closure |
| Sterilisation cycles | `instrument-sterility`: fixed 134 °C / 3 min and 121 °C / 15 min | Sheet 01 and Poster 1: "validated cycles" |
| Closure | `closure-technique`: technique only | Poster 5 and checklist: closure is linked to lavage |

## 7. Spelling and naming inconsistencies

- The posters use British spelling (Sterilisation, Theatre, Haemostasis, Hospitalisation). The site uses American spelling (Sterilization, OR, orthopedic).
- The Poster 6 artwork is titled "Postoperative Care". The brief calls it "Recovery and Hospitalisation".
- The Poster 1 artwork is titled "Instrument Processing and Sterilisation". Sheet 01 is titled "Instrument Cleaning & Sterilization".
- The posters say **VetSSI.com**. `DOMAIN_MIGRATION.md` plans **vetssi.org**. Printed QR codes must use the domain that will be permanent.
