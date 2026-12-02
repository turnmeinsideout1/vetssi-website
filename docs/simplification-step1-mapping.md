# VetSSI simplification: Step 1 audit and mapping report

Branch `vetssi-org-preview`, 2 December 2026. This is a proposal for approval. No site changes have been made.

Clinical discrepancies found during the audit are listed separately in [simplification-clinical-review.md](simplification-clinical-review.md).

## 1. What exists today

| Resource | Where it lives | Count |
|---|---|---|
| Clinical protocols (V1, labelled "Legacy protocol: under clinical review") | `data/protocols.ts`, `/protocols/<slug>` | 47 |
| Procedure sheets (Clinica Vezzoni-aligned drafts) | `content/sheets/01–05`, `/procedures/<slug>` | 5 sheets, 27 sections |
| Poster activities | `content/posters.ts`, `/posters/<slug>` | 28 (6 posters) |
| QR topic routes (`/t/<slug>`, temporary 307 redirects) | `content/topics.mjs` | 28 (23 printed QR, 5 not) |
| Sequential instructions | `content/instructions.ts`, a single page at `/instructions` with one anchor per task | 12 |

**The Sequential Instructions section holds no clinical text of its own.** Each task renders existing text verbatim from one of two sources:

- one or more procedure-sheet sections (9 tasks), or
- the step list of a legacy protocol (3 tasks).

So removing `/instructions` loses no clinical content, provided the procedure sheets and protocols stay live. Both will.

The "unique content" the brief asks about (§8) is therefore **procedure-sheet content that the matching legacy protocol does not contain**. It is listed per activity below and stays at its current `/procedures` URL.

**Protocol page structure.** The page already uses the seven-section format in the brief (§9):

1. Clinical Objective
2. Why This Matters
3. Critical Control Points
4. Step-by-Step Protocol
5. Key Pitfalls
6. What Actually Matters
7. Supporting Evidence (collapsible)

Roles, phase and pathway tags are also shown. No template change is needed.

## 2. Activity mapping

Key to the table columns:

- **Status:** **D** = direct match, **P** = partial match, **G** = gap (no suitable protocol).
- **Instr.:** the existing sequential instruction task, if any.
- **Destination:** where *View Protocol* and the QR route would lead after the change. Today every QR route points to a procedure-sheet section, as decided in D1.

### Poster 1: Instrument Processing and Sterilisation

All five activities link to the one comprehensive protocol, `instrument-sterility`, as the brief §11 allows. Each links to its own step.

| Activity | On poster | Instr. | Destination | Status | Unique sheet content to preserve | Clinical review |
|---|---|---|---|---|---|---|
| Clean | Yes | Instrument reprocessing | `/t/cleaning` → `/protocols/instrument-sterility#step-1` | P | PPE; disassembly; enzymatic solution; brushing hinges and serrations; drying with a lint-free cloth (sheet 01 §Cleaning) | Protocol lacks PPE and dirty/clean separation, both of which are on the poster |
| Inspect | Yes | ″ | `/t/inspection` → `…#step-2` | D | Lubrication per the manufacturer's instructions | — |
| Package | Yes | ″ | `/t/packaging` → `…#step-3` | P | Chemical indicator in each pack; label contents and date | Protocol lacks the labelling that is on the poster |
| Sterilise | Yes | ″ | `/t/sterilisation` → `…#step-4` | P | Manufacturer loading; restrict immediate-use steam sterilisation | Protocol gives fixed cycle parameters; poster and sheet say "validated cycle" (CR-1) |
| Store and Maintain | Yes | ″ | `/t/traceability` → `…#step-6` | P | Enclosed storage within the surgical area; only essential equipment in the operating room | No protocol covers documenting load records (traceability) (CR-2) |

### Poster 2: Surgical Changing Area

| Activity | On poster | Instr. | Destination | Status | Unique sheet content | Clinical review |
|---|---|---|---|---|---|---|
| Surgical Clothing | Yes | — | `/t/surgical-clothing` → `/protocols/or-attire-standards` | D | Tuck scrub top in; cover gown when leaving the surgical area (sheet 03 §Attire) | — |
| Surgical Cap | Yes | — | `/t/surgical-cap` → same | D | Cover ears | Cap wording (CR-3) |
| Surgical Mask | Yes | — | `/t/surgical-mask` → same | D | Mask tie positions | — |
| Before Entering the Theatre | Yes | — | `/t/theatre-entry-check` (no printed QR) → same | D | — | — |

### Poster 3: Patient Preparation

| Activity | On poster | Instr. | Destination | Status | Unique sheet content | Clinical review |
|---|---|---|---|---|---|---|
| Establish Vascular Access | Yes | Aseptic intravenous access | `/t/iv-access` → `/protocols/iv-catheter-placement` | D | Sterile gloves for arterial catheters; do not retain residual fluids (sheet 02 §Vascular access). Infusion asepsis is already covered by `infusion-line-preparation`. | — |
| Clip the Surgical Site | Yes | Patient skin preparation | `/t/clipping` → `/protocols/clipping-timing-technique` | P | Clip after induction; remove loose hair by vacuum | Timing differs: protocol says "within 1 hour", poster says "after induction". Protocol does not say to disinfect clippers between patients, which is on the poster (CR-4). |
| Prepare the Skin | Yes | ″ | `/t/skin-prep` → `/protocols/preoperative-skin-preparation` | P | Neutral soap before antisepsis; product-specific contact time; final alcohol-based antiseptic | Protocol prescribes fixed cycles and contact times; poster says "validated contact time" (CR-5) |
| Administer Antimicrobial Prophylaxis | Yes | — | `/t/prophylaxis` → `/protocols/antimicrobial-prophylaxis` | D | — | Duration and redosing differ (CR-8) |
| Hand Hygiene (Five Moments) | Yes | — | `/t/hand-hygiene` (no printed QR) → `https://veterinaryhandhygiene.org/#protocols` (external, decision 3) | D | Routine hand hygiene paragraph (sheet 03) | Protocol combines routine and surgical hand hygiene (CR-6). Verwilghen resources are not in the codebase (decision 3). |
| Maintain Normothermia | Yes | — | `/t/normothermia` (no printed QR): no protocol | G | "Prevent hypothermia" (sheet 02 §Skin preparation) | Protocol needed |

### Poster 4: Operating Theatre Entrance

| Activity | On poster | Instr. | Destination | Status | Unique sheet content | Clinical review |
|---|---|---|---|---|---|---|
| Limit Personnel | Yes | — | `/t/theatre-access` → `/protocols/or-traffic-control` | D | — | — |
| Keep the Theatre Controlled | Yes | — | `/t/door-control` → same | D | — | — |
| Use Dedicated Theatre Footwear | Yes | — | `/t/theatre-footwear`: no protocol | G | None. No existing content mentions footwear. | Content needed |
| **Additional: Surgical hand preparation** | **No** | Surgical hand preparation | `https://veterinaryhandhygiene.org/#protocols` (external, decision 3). Key points from `/protocols/hand-hygiene`. | P | The full 8-step sequence in sheet 03 §Surgical hand preparation: non-medicated soap, no brushes, sterile towels, EN 12791 rub, manufacturer contact time, air-dry | Protocol says chlorhexidine scrub for 2–5 min; sheet says alcohol rub (CR-6) |

### Poster 5: Operating Theatre

| Activity | On poster | Instr. | Destination | Status | Unique sheet content | Clinical review |
|---|---|---|---|---|---|---|
| Protect the Sterile Field | Yes | — | `/t/sterile-field` → `/protocols/sterile-field-maintenance` | D | — | — |
| Handle Instruments and Implants Aseptically | Yes | Implant handling | `/t/implants` → `/protocols/implant-handling` | D | Cover exposed implants and trays | — |
| Surgical Technique | Yes | Surgical closure (part) | `/t/technique` → `/protocols/closure-technique` | D | Preserve vascularity; hydration; stable fixation | — |
| Intraoperative Lavage (QR "Closure Protocol") | Yes | Intraoperative lavage; Surgical closure | `/t/closure-protocol` → `/protocols/closure-technique` (per brief §12) | P | All of sheet 04 §Irrigation: sterile saline; no routine antibiotics; antiseptic lavage as an option; single-use containers. **No protocol covers lavage.** | Closure protocol to be developed (CR-7) |
| Antimicrobial Prophylaxis (redosing) | Yes | — | `/t/prophylaxis-redosing` → `/protocols/antimicrobial-prophylaxis-plan` | D | Redosing every 2 h for cefazolin, per ENOVAT | Protocols say 90 min (CR-8) |
| Surgical Team Discipline | Yes | — | `/t/team-discipline` (no printed QR) → `/protocols/or-behavior-rules` | D | — | — |
| **Additional: Gowning and gloving** | **No** | Gowning and gloving | `/protocols/glove-change-protocol` | G / P | Always double-glove; consider coloured indicator undergloves (sheet 03) | No gowning protocol exists; double-gloving rule differs (CR-9) |
| **Additional: Opening packs and sterile instrument set-up** | **No** | Opening packs and sterile instrument set-up | `/protocols/sterile-instrument-setup` | D | Verbally confirm pack integrity and indicators (sheet 04 §Sterility). Also covered by `sterility-readiness-check`. | — |
| **Additional: Draping** | **No** | Draping | `/protocols/draping-technique` | D | Wide impermeable drapes; distal limb isolation (covered by `patient-positioning-isolation`); incise drapes conditional | Incise-drape wording (CR-10) |
| Surgical closure | Partly. Reached through the "Closure Protocol" QR and the Surgical Technique card. | Surgical closure | `/protocols/closure-technique` | D | Keep deep sutures away from skin | **No separate card is proposed**: it would duplicate the two cards above |

### Poster 6: Postoperative Care

| Activity | On poster | Instr. | Destination | Status | Unique sheet content | Clinical review |
|---|---|---|---|---|---|---|
| Protect the Surgical Site | Yes | Postoperative wound care | `/t/wound-protection` → `/protocols/wound-management` | D | Protection during the first 48 h; collar until the risk resolves (sheet 05). Self-trauma is in `patient-self-trauma-prevention`. | Dressing timing (CR-11) |
| Postoperative Monitoring | Yes | — | `/t/recovery-support` → `/protocols/incision-monitoring` | P | Hospitalise only as long as necessary | Recovery app (poster) is not covered by any protocol |
| Discharge Preparation | Yes | Owner discharge | `/t/owner-instructions` → `/protocols/owner-discharge-instructions` | D | Include the patient in the clinic's SSI surveillance | — |
| Continue Active Surveillance After Discharge | Yes | — | `/t/active-surveillance` (no printed QR) → `/protocols/ssi-surveillance` | D | — | The SSI Definitions surveillance page stays linked from that protocol and from the site navigation |

### All twelve sequential instructions after the change

| # | Instruction | Reached from |
|---|---|---|
| 1 | Instrument reprocessing | Poster 1 activities (5 cards) |
| 2 | Surgical hand preparation | Poster 4, Additional |
| 3 | Gowning and gloving | Poster 5, Additional |
| 4 | Aseptic intravenous access | Poster 3, Establish Vascular Access |
| 5 | Patient skin preparation | Poster 3, Clip and Prepare the Skin |
| 6 | Opening packs and set-up | Poster 5, Additional |
| 7 | Draping | Poster 5, Additional |
| 8 | Implant handling | Poster 5, Handle Instruments and Implants |
| 9 | Intraoperative lavage | Poster 5, Intraoperative Lavage |
| 10 | Surgical closure | Poster 5, Surgical Technique and Lavage |
| 11 | Postoperative wound care | Poster 6, Protect the Surgical Site |
| 12 | Owner discharge | Poster 6, Discharge Preparation |

### Mapping corrections to the brief's proposal

- **Surgical hand preparation → Operating Theatre Entrance (Poster 4), not the Changing Area.** The usual workflow is: change, then scrub at the sink by the theatre, then gown and glove inside the theatre. Poster 2 ends at "Before Entering the Theatre", and the scrub follows that step. Needs your confirmation (decision 2).
- **Surgical closure gets no separate card.** It is already reached from two Poster 5 cards.
- All other rows match the brief's proposal.

## 3. Proposed changes (Step 3, after approval)

1. **Navigation.** Change the menu to Checklist, Posters, Protocol Library, SSI Definitions, About. "Procedure sheets" stays in the footer and mobile secondary menu.
2. **Homepage.**
   - Two cards:
     - Surgical Safety Checklist, with *Download Checklist* as the main button and *View Checklist* as a second.
     - Clinical Posters, with *Explore Posters*.
   - A Protocol Library band underneath.
   - The SSI Definitions block stays.
   - The Instructions card and band are removed.
3. **Poster collection page.** Each card gets two buttons, *Download Poster* and *View Activities*. The ZIP download for all six stays.
4. **Activity cards.** Each card shows:
   - the title
   - the check-marked actions
   - one **View Protocol →** link

   That link uses the activity's `/t/<slug>` route where one exists, so the website and the QR code share one destination. Additional activities link to the protocol directly.

   The following are removed from the cards: Learn more, Further reading, destination label, status note and the raw QR URL. They all stay on `/review` for internal use.

   Gap activities show "Protocol in development" in place of the link.
5. **Additional Clinical Activities.** A new section, using the same card component, on Poster 4 (1 card) and Poster 5 (3 cards) only. It is defined in `content/posters.ts` as online-only activities. The artwork does not change.
6. **QR topic routes.** Each `/t/<slug>` route will point to the protocol in the mapping table. The routes stay temporary 307 redirects, so they can be changed again later. Gap topics keep their current interim destinations.
7. **Step anchors.** Add `id="step-N"` to the protocol step list, so the five Poster 1 activities can link to their own step. This is a one-line change in the shared step renderer.
8. **Protocol page sidebar.**
   - "Used in" will list poster activities only.
   - New: a link to the matching procedure-sheet section ("Draft procedure sheet"), so the newer unique content stays one click away and visible to clinical reviewers (decision 1).
9. **Instructions.**
   - `/instructions` will redirect (308) to `/posters`.
   - `content/instructions.ts` stays as the internal mapping record and is shown on `/review`.
   - The public `/instructions` page is removed.
   - The procedure sheets are kept unchanged.
10. **Not changed:**
    - the checklist and its PDF
    - the posters, their artwork and the ZIP
    - protocol text and URLs
    - SSI Definitions
    - draft and legacy notices
    - deployment and DNS settings

## 4. Decisions needed

| # | Decision | Recommendation |
|---|---|---|
| 1 | Activities now lead to the legacy protocols, which in several places contradict the newer poster and sheet wording (see the clinical review report). Accept this, with the legacy notice, until the protocols are revised? | Yes, and add a "Draft procedure sheet" link in the protocol sidebar |
| 2 | Surgical hand preparation location | Poster 4, Operating Theatre Entrance |
| 3 | Dr Verwilghen's hand hygiene and surgical hand preparation resources | Not in the codebase. Please supply the URLs or files and confirm permission. Until then, link to the `hand-hygiene` protocol. |
| 4 | Gap activities (Normothermia, Footwear) | Show "Protocol in development" with no link. QR routes keep their interim destinations. |
| 5 | Add further Additional Activities beyond the 12? Candidates: patient positioning, gloves outside the sterile field, transfer after clipping, recovery room hygiene, cage and ward hygiene. | Not in this phase |
| 6 | Protocols that need new or expanded content (candidates only, not to be written now) | Closure and lavage; gowning and gloving; normothermia; theatre footwear; routine hand hygiene as its own protocol; sterilisation traceability |

### Decisions recorded (2 December 2026)

| # | Decision |
|---|---|
| 1 | **Protocols with a sheet link.** View Protocol and the QR routes go to the legacy protocol, which keeps its notice. The protocol sidebar links to the matching draft procedure-sheet section. |
| 3 | **Hand hygiene links go to Dr Verwilghen's resources.** The Poster 3 Hand Hygiene card, the `/t/hand-hygiene` route and the Poster 4 Surgical Hand Preparation card all link to https://veterinaryhandhygiene.org/#protocols, which covers the 5 Moments and surgical hand asepsis. The legacy `hand-hygiene` protocol stays in the library. VetSSI links to the site's posters and does not host copies of them. |
| 2 | **Poster 4.** Surgical hand preparation is an Additional Clinical Activity on Poster 4 (Operating Theatre Entrance). |
| 4 | **No link for gaps.** Normothermia and Footwear cards show "Protocol in development" with no link. Their QR routes keep their interim destinations. |
| 5 | **Only the four Additional Activities from the old Instructions page.** |
| — | **The clinical review points are deferred.** The items in simplification-clinical-review.md will be worked through once the structure is agreed, when protocol content review begins. Until then each protocol keeps its "under clinical review" notice. |
