# VetSSI Clinical Activity Inventory

Generated 2 December 2026 from the VetSSI codebase (branch `vetssi-org-preview`, commit `7de6224`). It reflects the six poster pages on the preview site, https://vetssi-website-v3.netlify.app.

This is an inventory and mapping exercise only. Nothing on the website, posters, activities, protocols or links was changed.

**Sources.**

- Activity titles and check-marked actions on printed posters: `content/posters.ts`, transcribed verbatim from the draft artwork.
- Additional Clinical Activities: their key points are the Critical Control Points of the related library protocol, shown verbatim from `data/protocols.ts`.
- Links: `content/topics.mjs`.
- Coverage judgements: `docs/simplification-step1-mapping.md` and `docs/simplification-clinical-review.md`. CR-n numbers refer to items in the clinical review report.

**Reading the fields.**

- **View Protocol link:** the link on the card. Printed activities use the stable topic route `/t/<slug>`, which is also the QR destination and redirects (307) to the destination shown. Additional activities link directly.
- **Coverage:** how fully the linked VetSSI library protocol covers the activity's actions.
  - *Complete:* the protocol covers the poster actions. It may still conflict with the poster or procedure-sheet wording; see the notes.
  - *Partial:* the protocol covers some of the actions.
  - *None:* no protocol exists.
- **All library protocols are V1 legacy content** and are labelled "Legacy protocol: under clinical review". All protocols already use the seven-section template:
  1. Clinical Objective
  2. Why This Matters
  3. Critical Control Points
  4. Step-by-Step Protocol
  5. Key Pitfalls
  6. What Actually Matters
  7. Supporting Evidence

## Poster 1: Instrument Processing and Sterilisation

**Hospital location:** Instrument processing area  
**Poster page:** `/posters/instrument-processing`  
**Objective (as printed):** A systematic process to maintain instrument sterility.

Printed closing statement: *Cleaning is an essential prerequisite for effective sterilisation.*

### 1. Clean

- **Location / poster:** Instrument processing area / Instrument Processing and Sterilisation
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Wear appropriate PPE (e.g., gloves, eye protection, gown).
  - Remove organic material promptly.
  - Maintain separation between dirty and clean processing areas.
- **Linked protocol:** Instrument Sterility
- **Destination:** `/t/cleaning` → `/protocols/instrument-sterility#step-1`
- **Supporting protocols / resources:** 
  - Draft procedure sheet: Instrument Cleaning & Sterilization: Cleaning (`/procedures/instrument-cleaning-sterilization#cleaning`)
- **Coverage:** Partial
- **Notes:** PPE and separation of dirty and clean processing areas are not covered by the protocol (CR-2).

### 2. Inspect

- **Location / poster:** Instrument processing area / Instrument Processing and Sterilisation
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Ensure instruments are clean, dry and functional.
  - Remove and replace damaged instruments.
- **Linked protocol:** Instrument Sterility
- **Destination:** `/t/inspection` → `/protocols/instrument-sterility#step-2`
- **Supporting protocols / resources:** 
  - Draft procedure sheet: Instrument Cleaning & Sterilization: Cleaning (`/procedures/instrument-cleaning-sterilization#cleaning`)
- **Coverage:** Complete

### 3. Package

- **Location / poster:** Instrument processing area / Instrument Processing and Sterilisation
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Use validated packaging materials.
  - Ensure proper assembly and labelling (e.g., date, load, indicator).
- **Linked protocol:** Instrument Sterility
- **Destination:** `/t/packaging` → `/protocols/instrument-sterility#step-3`
- **Supporting protocols / resources:** 
  - Draft procedure sheet: Instrument Cleaning & Sterilization: Pack preparation (`/procedures/instrument-cleaning-sterilization#pack-preparation`)
- **Coverage:** Partial
- **Notes:** Pack labelling (date, load, indicator) is not covered by the protocol (CR-2).

### 4. Sterilise

- **Location / poster:** Instrument processing area / Instrument Processing and Sterilisation
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Use a validated sterilisation cycle (e.g., steam/autoclave).
  - Verify cycle parameters and required indicators (e.g., chemical and biologic) before releasing instruments for use.
- **Linked protocol:** Instrument Sterility
- **Destination:** `/t/sterilisation` → `/protocols/instrument-sterility#step-4`
- **Supporting protocols / resources:** 
  - Sterility Readiness Check (`/protocols/sterility-readiness-check`)
  - Draft procedure sheet: Instrument Cleaning & Sterilization: Sterilization (`/procedures/instrument-cleaning-sterilization#sterilization`)
- **Coverage:** Partial
- **Notes:** The protocol gives fixed cycle parameters; poster and sheet say validated cycle (CR-1).

### 5. Store and Maintain

- **Location / poster:** Instrument processing area / Instrument Processing and Sterilisation
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Store in a clean, dry, protected area.
  - Check packaging integrity and expiration before use.
  - Document sterilisation cycles and maintain load records (traceability).
- **Linked protocol:** Instrument Sterility
- **Destination:** `/t/traceability` → `/protocols/instrument-sterility#step-6`
- **Supporting protocols / resources:** 
  - Draft procedure sheet: Instrument Cleaning & Sterilization: Storage and use (`/procedures/instrument-cleaning-sterilization#storage-and-use`)
- **Coverage:** Partial
- **Notes:** Documenting sterilisation cycles and load records is not covered by the protocol (CR-2).

## Poster 2: Surgical Changing Area

**Hospital location:** Surgical changing area  
**Poster page:** `/posters/changing-area`  
**Objective (as printed):** Reduce contamination before entering theatre.

### 6. Surgical Clothing

- **Location / poster:** Surgical changing area / Surgical Changing Area
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Wear clean surgical scrubs.
  - Tuck the scrub top into the trousers.
- **Linked protocol:** OR Attire Standards
- **Destination:** `/t/surgical-clothing` → `/protocols/or-attire-standards`
- **Supporting protocols / resources:** 
  - Draft procedure sheet: Surgical Team Preparation: Attire (`/procedures/surgical-team-preparation#attire`)
- **Coverage:** Partial
- **Notes:** Tucking the scrub top in is not covered by the protocol (CR-3).

### 7. Surgical Cap

- **Location / poster:** Surgical changing area / Surgical Changing Area
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Cover all hair.
  - Cover the ears.
- **Linked protocol:** OR Attire Standards
- **Destination:** `/t/surgical-cap` → `/protocols/or-attire-standards`
- **Supporting protocols / resources:** 
  - Draft procedure sheet: Surgical Team Preparation: Attire (`/procedures/surgical-team-preparation#attire`)
- **Coverage:** Partial
- **Notes:** Covering the ears is not covered by the protocol (CR-3).

### 8. Surgical Mask

- **Location / poster:** Surgical changing area / Surgical Changing Area
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Use a fresh mask for each procedure.
  - Ensure a snug fit over the nose and mouth.
- **Linked protocol:** OR Attire Standards
- **Destination:** `/t/surgical-mask` → `/protocols/or-attire-standards`
- **Supporting protocols / resources:** 
  - Draft procedure sheet: Surgical Team Preparation: Attire (`/procedures/surgical-team-preparation#attire`)
- **Coverage:** Complete

### 9. Before Entering the Theatre

- **Location / poster:** Surgical changing area / Surgical Changing Area
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Check cap and mask fit in a mirror.
- **Linked protocol:** OR Attire Standards
- **Destination:** `/t/theatre-entry-check` → `/protocols/or-attire-standards`
- **Supporting protocols / resources:** 
  - Draft procedure sheet: Surgical Team Preparation: Attire (`/procedures/surgical-team-preparation#attire`)
- **Coverage:** Partial
- **Notes:** The mirror check is poster guidance and is not covered by the protocol.

## Poster 3: Patient Preparation

**Hospital location:** Patient preparation area  
**Poster page:** `/posters/patient-preparation`  
**Objective (as printed):** Prepare the patient. Protect the surgical site.

### 10. Establish Vascular Access

- **Location / poster:** Patient preparation area / Patient Preparation
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Place an intravenous catheter using aseptic technique.
- **Linked protocol:** IV Catheter Placement
- **Destination:** `/t/iv-access` → `/protocols/iv-catheter-placement`
- **Supporting protocols / resources:** 
  - Anesthesia & Vascular Access Control (`/protocols/anesthesia-vascular-access-control`)
  - Infusion Line Preparation (`/protocols/infusion-line-preparation`)
  - Draft procedure sheet: Patient Preparation: Vascular access (`/procedures/patient-preparation#vascular-access`)
- **Coverage:** Complete

### 11. Clip the Surgical Site

- **Location / poster:** Patient preparation area / Patient Preparation
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Clip after induction, shortly before surgery.
  - Avoid skin injury.
  - Disinfect clippers between patients.
- **Linked protocol:** Clipping Timing & Technique
- **Destination:** `/t/clipping` → `/protocols/clipping-timing-technique`
- **Supporting protocols / resources:** 
  - Transfer After Clipping (`/protocols/transfer-after-clipping`)
  - Draft procedure sheet: Patient Preparation: Clipping (`/procedures/patient-preparation#clipping`)
- **Coverage:** Partial
- **Notes:** Timing differs from the poster; disinfecting clippers between patients is not covered (CR-4).

### 12. Prepare the Skin

- **Location / poster:** Patient preparation area / Patient Preparation
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Clean to remove visible soil.
  - Apply an approved antiseptic with the validated contact time.
  - Allow to dry completely.
- **Linked protocol:** Preoperative Skin Preparation
- **Destination:** `/t/skin-prep` → `/protocols/preoperative-skin-preparation`
- **Supporting protocols / resources:** 
  - Surgical Site Antisepsis (`/protocols/surgical-site-antisepsis`)
  - Draft procedure sheet: Patient Preparation: Skin preparation (`/procedures/patient-preparation#skin-preparation`)
- **Coverage:** Partial
- **Notes:** The protocol prescribes fixed cycles and contact times; the poster says validated contact time (CR-5).

### 13. Administer Antimicrobial Prophylaxis

- **Location / poster:** Patient preparation area / Patient Preparation
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - When indicated, give intravenously 30–60 minutes before incision.
- **Linked protocol:** Antimicrobial Prophylaxis
- **Destination:** `/t/prophylaxis` → `/protocols/antimicrobial-prophylaxis`
- **Supporting protocols / resources:** 
  - Antimicrobial Prophylaxis Plan (`/protocols/antimicrobial-prophylaxis-plan`)
  - Draft procedure sheet: Patient Preparation: Antimicrobial prophylaxis (`/procedures/patient-preparation#antimicrobial-prophylaxis`)
- **Coverage:** Complete
- **Notes:** Duration and redosing differ from the procedure sheets (CR-8).

### 14. Hand Hygiene

- **Location / poster:** Patient preparation area / Patient Preparation
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Follow the Five Moments of Hand Hygiene throughout.
- **Linked protocol:** veterinaryhandhygiene.org (external, Dr Denis Verwilghen)
- **Destination:** `/t/hand-hygiene` → `https://veterinaryhandhygiene.org/#protocols`
- **Supporting protocols / resources:** 
  - Hand Hygiene (`/protocols/hand-hygiene`), library protocol, not linked from the card
  - Draft procedure sheet: Surgical Team Preparation: Routine hand hygiene (`/procedures/surgical-team-preparation#routine-hand-hygiene`)
- **Coverage:** Partial
- **Notes:** The card links to the external resource veterinaryhandhygiene.org. The library protocol `hand-hygiene` covers routine hand hygiene only in its 'All staff' tab, combined with surgical hand antisepsis (CR-6). There is no dedicated routine hand hygiene protocol.

### 15. Maintain Normothermia

- **Location / poster:** Patient preparation area / Patient Preparation
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Prevent perioperative hypothermia.
- **Linked protocol:** None (card shows "Protocol in development")
- **Destination:** `/t/normothermia` → `/procedures/patient-preparation#skin-preparation` (interim)
- **Supporting protocols / resources:** 
  - Draft procedure sheet: Patient Preparation: Skin preparation (`/procedures/patient-preparation#skin-preparation`)
- **Coverage:** None
- **Notes:** No protocol (CR-13). The route leads to the sheet section that mentions preventing hypothermia.

## Poster 4: Operating Theatre Entrance

**Hospital location:** Operating theatre entrance  
**Poster page:** `/posters/theatre-entrance`  
**Objective (as printed):** A controlled environment reduces the risk of SSI.

Printed lead statement: *Before entering, ask yourself whether your presence is necessary.*

### 16. Limit Personnel

- **Location / poster:** Operating theatre entrance / Operating Theatre Entrance
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Entry only for essential personnel.
  - Minimize traffic in and out of theatre.
- **Linked protocol:** OR Traffic Control
- **Destination:** `/t/theatre-access` → `/protocols/or-traffic-control`
- **Supporting protocols / resources:** 
  - Draft procedure sheet: Intraoperative Measures: OR discipline (`/procedures/intraoperative-measures#or-discipline`)
- **Coverage:** Complete

### 17. Keep the Theatre Controlled

- **Location / poster:** Operating theatre entrance / Operating Theatre Entrance
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Keep doors closed.
  - Avoid unnecessary door openings.
- **Linked protocol:** OR Traffic Control
- **Destination:** `/t/door-control` → `/protocols/or-traffic-control`
- **Supporting protocols / resources:** 
  - Draft procedure sheet: Intraoperative Measures: OR discipline (`/procedures/intraoperative-measures#or-discipline`)
- **Coverage:** Complete

### 18. Use Dedicated Theatre Footwear

- **Location / poster:** Operating theatre entrance / Operating Theatre Entrance
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Wear clean, dedicated theatre footwear.
  - Keep footwear in the theatre area.
- **Linked protocol:** None (card shows "Protocol in development")
- **Destination:** `/t/theatre-footwear` → `/procedures/intraoperative-measures#or-discipline` (interim)
- **Supporting protocols / resources:** None
- **Coverage:** None
- **Notes:** No content covers theatre footwear (CR-14). The route leads to operating room discipline in the interim.

### 19. Surgical Hand Preparation

- **Location / poster:** Operating theatre entrance / Operating Theatre Entrance
- **Placement:** Additional Clinical Activities
- **Check-marked actions displayed:**
  - Surgical hand antisepsis performed before initial gowning
  - Hand hygiene re-performed at any contamination event
  - Alcohol-based surgical hand rub applied to fully dry hands
- **Linked protocol:** veterinaryhandhygiene.org (external, Dr Denis Verwilghen)
- **Destination:** `https://veterinaryhandhygiene.org/#protocols` (direct link, no QR route)
- **Supporting protocols / resources:** 
  - Hand Hygiene (`/protocols/hand-hygiene`), library protocol, the source of the key points
  - Surgical Team Preparation (`/protocols/surgical-team-preparation`)
  - Draft procedure sheet: Surgical Team Preparation: Surgical hand preparation (`/procedures/surgical-team-preparation#surgical-hand-preparation`)
- **Coverage:** Partial
- **Notes:** The card links to the external resource veterinaryhandhygiene.org. Its key points come from the library protocol `hand-hygiene`, which conflicts with the procedure sheet: chlorhexidine scrub for 2–5 min, against an alcohol rub for the manufacturer's contact time (CR-6). There is no dedicated surgical hand preparation protocol.

## Poster 5: Operating Theatre

**Hospital location:** Operating theatre  
**Poster page:** `/posters/operating-theatre`  
**Objective (as printed):** Key practices to reduce the risk of SSI.

### 20. Protect the Sterile Field

- **Location / poster:** Operating theatre / Operating Theatre
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Maintain separation of sterile and non-sterile personnel.
  - Replace contaminated gloves or instruments.
- **Linked protocol:** Sterile Field Maintenance
- **Destination:** `/t/sterile-field` → `/protocols/sterile-field-maintenance`
- **Supporting protocols / resources:** 
  - Contamination Event Response (`/protocols/contamination-event-response`)
  - Draft procedure sheet: Intraoperative Measures: Sterility and isolation (`/procedures/intraoperative-measures#sterility-and-isolation`)
- **Coverage:** Complete

### 21. Handle Instruments and Implants Aseptically

- **Location / poster:** Operating theatre / Operating Theatre
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Maintain sterility.
  - Minimize unnecessary implant handling.
- **Linked protocol:** Implant Handling Protocol
- **Destination:** `/t/implants` → `/protocols/implant-handling`
- **Supporting protocols / resources:** 
  - Glove Change Protocol (`/protocols/glove-change-protocol`)
  - Draft procedure sheet: Intraoperative Measures: Gloves and implants (`/procedures/intraoperative-measures#gloves-and-implants`)
- **Coverage:** Complete

### 22. Surgical Technique

- **Location / poster:** Operating theatre / Operating Theatre
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Handle tissues gently.
  - Maintain haemostasis.
  - Minimize dead space.
- **Linked protocol:** Closure Technique
- **Destination:** `/t/technique` → `/protocols/closure-technique`
- **Supporting protocols / resources:** 
  - Draft procedure sheet: Intraoperative Measures: Technique and closure (`/procedures/intraoperative-measures#technique-and-closure`)
- **Coverage:** Complete

### 23. Intraoperative Lavage

- **Location / poster:** Operating theatre / Operating Theatre
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Use sterile irrigation solutions.
  - Follow the approved closure protocol.
- **Linked protocol:** Closure Technique
- **Destination:** `/t/closure-protocol` → `/protocols/closure-technique`
- **Supporting protocols / resources:** 
  - Draft procedure sheet: Intraoperative Measures: Irrigation (`/procedures/intraoperative-measures#irrigation`)
- **Coverage:** Partial
- **Notes:** No protocol covers irrigation or lavage (CR-7). Links to the existing closure protocol (brief §12).

### 24. Antimicrobial Prophylaxis

- **Location / poster:** Operating theatre / Operating Theatre
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Confirm pre-incision administration when indicated.
  - Redose according to the approved protocol.
- **Linked protocol:** Antimicrobial Prophylaxis Plan
- **Destination:** `/t/prophylaxis-redosing` → `/protocols/antimicrobial-prophylaxis-plan`
- **Supporting protocols / resources:** 
  - Antimicrobial Prophylaxis (`/protocols/antimicrobial-prophylaxis`)
  - Draft procedure sheet: Intraoperative Measures: Antimicrobial redosing (`/procedures/intraoperative-measures#antimicrobial-redosing`)
- **Coverage:** Complete
- **Notes:** The redosing interval differs from the procedure sheet (CR-8).

### 25. Surgical Team Discipline

- **Location / poster:** Operating theatre / Operating Theatre
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Identify and immediately address any breach of asepsis.
  - Minimize distractions and unnecessary conversation.
  - Maintain efficient, coordinated teamwork.
- **Linked protocol:** OR Behavior Rules
- **Destination:** `/t/team-discipline` → `/protocols/or-behavior-rules`
- **Supporting protocols / resources:** 
  - Contamination Event Response (`/protocols/contamination-event-response`)
  - Draft procedure sheet: Intraoperative Measures: OR discipline (`/procedures/intraoperative-measures#or-discipline`)
- **Coverage:** Complete

### 26. Gowning and Gloving

- **Location / poster:** Operating theatre / Operating Theatre
- **Placement:** Additional Clinical Activities
- **Check-marked actions displayed:**
  - Outer glove change immediately before implant handling
  - Glove change after any suspected contamination
  - Glove change after extended manipulation or visible perforation
- **Linked protocol:** Glove Change Protocol
- **Destination:** `/protocols/glove-change-protocol` (direct link, no QR route)
- **Supporting protocols / resources:** 
  - Draft procedure sheet: Surgical Team Preparation: Gowning and gloving (`/procedures/surgical-team-preparation#gowning-and-gloving`)
- **Coverage:** Partial
- **Notes:** Card note: "A dedicated gowning and gloving protocol is in development." `glove-change-protocol` covers glove changes only. No protocol covers gowning. Double-gloving differs from the procedure sheet (CR-9, CR-15).

### 27. Opening Packs and Sterile Instrument Set-up

- **Location / poster:** Operating theatre / Operating Theatre
- **Placement:** Additional Clinical Activities
- **Check-marked actions displayed:**
  - Open packs at table height with minimal vigorous shaking or aerosol-generating motion
  - Arrange instruments before the surgeon enters — setup should not occur simultaneously with draping
  - Sequence instruments on the mayo stand in planned order of use
  - Maintain a separate implant table if implants are to be used — no commingling with general instruments
  - Do not reach over or across the sterile field — reposition yourself or the table instead
- **Linked protocol:** Sterile Instrument Setup
- **Destination:** `/protocols/sterile-instrument-setup` (direct link, no QR route)
- **Supporting protocols / resources:** 
  - Sterility Readiness Check (`/protocols/sterility-readiness-check`)
  - Draft procedure sheet: Intraoperative Measures: Sterility and isolation (`/procedures/intraoperative-measures#sterility-and-isolation`)
- **Coverage:** Complete

### 28. Draping

- **Location / poster:** Operating theatre / Operating Theatre
- **Placement:** Additional Clinical Activities
- **Check-marked actions displayed:**
  - Prepared skin fully dry before any drape is applied
  - Drapes are not repositioned once placed
  - All non-sterile surfaces are covered, including anesthetic lines
- **Linked protocol:** Draping Technique
- **Destination:** `/protocols/draping-technique` (direct link, no QR route)
- **Supporting protocols / resources:** 
  - Patient Positioning & Limb Isolation (`/protocols/patient-positioning-isolation`)
  - Draft procedure sheet: Intraoperative Measures: Sterility and isolation (`/procedures/intraoperative-measures#sterility-and-isolation`)
- **Coverage:** Complete
- **Notes:** Wording on incise drapes is to be reviewed in `incisional-drape-policy` (CR-10).

## Poster 6: Postoperative Care

**Hospital location:** Recovery and Hospitalisation  
**Poster page:** `/posters/recovery`  
**Objective (as printed):** Support recovery and reduce the risk of SSI.

### 29. Protect the Surgical Site

- **Location / poster:** Recovery and Hospitalisation / Postoperative Care
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Perform hand hygiene before and after wound care.
  - Use an Elizabethan collar or appropriate protection.
  - Maintain a clean, dry wound.
- **Linked protocol:** Wound Management & Dressing
- **Destination:** `/t/wound-protection` → `/protocols/wound-management`
- **Supporting protocols / resources:** 
  - Patient Self-Trauma Prevention (`/protocols/patient-self-trauma-prevention`)
  - Draft procedure sheet: Postoperative Measures: Wound protection (`/procedures/postoperative-measures#wound-protection`)
- **Coverage:** Complete
- **Notes:** Dressing timing differs from the procedure sheet (CR-11).

### 30. Postoperative Monitoring

- **Location / poster:** Recovery and Hospitalisation / Postoperative Care
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Follow a standardized recovery plan.
  - Use a postoperative recovery app to guide owners and facilitate patient updates, where available.
  - Assess the surgical site at each recheck.
- **Linked protocol:** Incision Monitoring
- **Destination:** `/t/recovery-support` → `/protocols/incision-monitoring`
- **Supporting protocols / resources:** 
  - Recovery Room Contamination Prevention (`/protocols/recovery-room-hygiene`)
  - Cage & Ward Hygiene (`/protocols/cage-ward-hygiene`)
  - Draft procedure sheet: Postoperative Measures: Recovery (`/procedures/postoperative-measures#recovery`)
- **Coverage:** Partial
- **Notes:** A standardized recovery plan and recovery apps are not covered by any protocol (CR-12).

### 31. Discharge Preparation

- **Location / poster:** Recovery and Hospitalisation / Postoperative Care
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Provide clear postoperative instructions to the owner (e.g., activity, wound care, E-collar).
  - Explain when to contact the surgical team (e.g., increased swelling, discharge, pain, or other concerns).
- **Linked protocol:** Owner Discharge Instructions
- **Destination:** `/t/owner-instructions` → `/protocols/owner-discharge-instructions`
- **Supporting protocols / resources:** 
  - Postoperative Follow-Up Schedule (`/protocols/follow-up-schedule`)
  - Draft procedure sheet: Postoperative Measures: Discharge and follow-up (`/procedures/postoperative-measures#discharge-and-follow-up`)
- **Coverage:** Complete

### 32. Continue Active Surveillance After Discharge

- **Location / poster:** Recovery and Hospitalisation / Postoperative Care
- **Placement:** Printed poster
- **Check-marked actions displayed:**
  - Follow up with owners to assess recovery.
  - Document and evaluate suspected surgical site infections.
- **Linked protocol:** SSI Surveillance
- **Destination:** `/t/active-surveillance` → `/protocols/ssi-surveillance`
- **Supporting protocols / resources:** 
  - Postoperative Follow-Up Schedule (`/protocols/follow-up-schedule`)
- **Coverage:** Complete

## Activities that share a linked protocol

| Linked protocol or resource | Activities | Count |
|---|---|---|
| Instrument Sterility (`/protocols/instrument-sterility`) | Poster 1 · Clean<br>Poster 1 · Inspect<br>Poster 1 · Package<br>Poster 1 · Sterilise<br>Poster 1 · Store and Maintain | 5 |
| OR Attire Standards (`/protocols/or-attire-standards`) | Poster 2 · Surgical Clothing<br>Poster 2 · Surgical Cap<br>Poster 2 · Surgical Mask<br>Poster 2 · Before Entering the Theatre | 4 |
| veterinaryhandhygiene.org (external) | Poster 3 · Hand Hygiene<br>Poster 4 · Surgical Hand Preparation (additional) | 2 |
| OR Traffic Control (`/protocols/or-traffic-control`) | Poster 4 · Limit Personnel<br>Poster 4 · Keep the Theatre Controlled | 2 |
| Closure Technique (`/protocols/closure-technique`) | Poster 5 · Surgical Technique<br>Poster 5 · Intraoperative Lavage | 2 |

Instrument Sterility is a comprehensive protocol. Each of the five Poster 1 activities links to its own step (`#step-1`, `#step-2`, `#step-3`, `#step-4`, `#step-6`).

## Summary

### Clinical activities by hospital location

| Poster | Hospital location | Printed poster | Additional | Total |
|---|---|---|---|---|
| 1. Instrument Processing and Sterilisation | Instrument processing area | 5 | 0 | 5 |
| 2. Surgical Changing Area | Surgical changing area | 4 | 0 | 4 |
| 3. Patient Preparation | Patient preparation area | 6 | 0 | 6 |
| 4. Operating Theatre Entrance | Operating theatre entrance | 3 | 1 | 4 |
| 5. Operating Theatre | Operating theatre | 6 | 3 | 9 |
| 6. Postoperative Care | Recovery and Hospitalisation | 4 | 0 | 4 |
| **All six** | | **28** | **4** | **32** |

### Linked protocols

- **Unique VetSSI library protocols linked from activity cards:** 19, out of 47 in the library.
  - Instrument Sterility (`/protocols/instrument-sterility`)
  - OR Attire Standards (`/protocols/or-attire-standards`)
  - IV Catheter Placement (`/protocols/iv-catheter-placement`)
  - Clipping Timing & Technique (`/protocols/clipping-timing-technique`)
  - Preoperative Skin Preparation (`/protocols/preoperative-skin-preparation`)
  - Antimicrobial Prophylaxis (`/protocols/antimicrobial-prophylaxis`)
  - OR Traffic Control (`/protocols/or-traffic-control`)
  - Sterile Field Maintenance (`/protocols/sterile-field-maintenance`)
  - Implant Handling Protocol (`/protocols/implant-handling`)
  - Closure Technique (`/protocols/closure-technique`)
  - Antimicrobial Prophylaxis Plan (`/protocols/antimicrobial-prophylaxis-plan`)
  - OR Behavior Rules (`/protocols/or-behavior-rules`)
  - Glove Change Protocol (`/protocols/glove-change-protocol`)
  - Sterile Instrument Setup (`/protocols/sterile-instrument-setup`)
  - Draping Technique (`/protocols/draping-technique`)
  - Wound Management & Dressing (`/protocols/wound-management`)
  - Incision Monitoring (`/protocols/incision-monitoring`)
  - Owner Discharge Instructions (`/protocols/owner-discharge-instructions`)
  - SSI Surveillance (`/protocols/ssi-surveillance`)
- **External resources linked:** 1 (veterinaryhandhygiene.org, for 2 activities). Its key points for Surgical Hand Preparation come from the library protocol `hand-hygiene`, which is not linked from any card.
- **Further library protocols referenced only as supporting protocols:** 13.
  - Sterility Readiness Check (`/protocols/sterility-readiness-check`)
  - Anesthesia & Vascular Access Control (`/protocols/anesthesia-vascular-access-control`)
  - Infusion Line Preparation (`/protocols/infusion-line-preparation`)
  - Transfer After Clipping (`/protocols/transfer-after-clipping`)
  - Surgical Site Antisepsis (`/protocols/surgical-site-antisepsis`)
  - Hand Hygiene (`/protocols/hand-hygiene`)
  - Surgical Team Preparation (`/protocols/surgical-team-preparation`)
  - Contamination Event Response (`/protocols/contamination-event-response`)
  - Patient Positioning & Limb Isolation (`/protocols/patient-positioning-isolation`)
  - Patient Self-Trauma Prevention (`/protocols/patient-self-trauma-prevention`)
  - Recovery Room Contamination Prevention (`/protocols/recovery-room-hygiene`)
  - Cage & Ward Hygiene (`/protocols/cage-ward-hygiene`)
  - Postoperative Follow-Up Schedule (`/protocols/follow-up-schedule`)

### Activities without an appropriate supporting protocol

| Activity | Current situation | Coverage |
|---|---|---|
| Poster 3 · Maintain Normothermia | No protocol. The card shows "Protocol in development". The QR route leads to an interim destination: `/t/normothermia` → `/procedures/patient-preparation#skin-preparation`. | None |
| Poster 4 · Use Dedicated Theatre Footwear | No protocol. The card shows "Protocol in development". The QR route leads to an interim destination: `/t/theatre-footwear` → `/procedures/intraoperative-measures#or-discipline`. | None |
| Poster 5 · Intraoperative Lavage | Links to Closure Technique (QR label "Closure Protocol"), which does not cover irrigation or lavage (CR-7). A dedicated closure protocol including lavage is planned. | Partial |
| Poster 5 · Gowning and Gloving | No gowning protocol. Glove Change Protocol covers glove changes only (CR-15). | Partial |
| Poster 3 · Hand Hygiene | No dedicated VetSSI routine hand hygiene protocol. The card links to veterinaryhandhygiene.org (CR-6). | Partial |
| Poster 4 · Surgical Hand Preparation | No dedicated VetSSI surgical hand preparation protocol. The card links to veterinaryhandhygiene.org, and the legacy `hand-hygiene` protocol conflicts with the procedure sheet (CR-6). | Partial |

Another 10 activities link to a protocol that covers them only partly. They are listed with notes in the location sections above: Poster 1 · Clean; Poster 1 · Package; Poster 1 · Sterilise; Poster 1 · Store and Maintain; Poster 2 · Surgical Clothing; Poster 2 · Surgical Cap; Poster 2 · Before Entering the Theatre; Poster 3 · Clip the Surgical Site; Poster 3 · Prepare the Skin; Poster 6 · Postoperative Monitoring.

Protocols that may need to be written or expanded, from the clinical review report (for planning only):

1. Closure and intraoperative lavage
2. Gowning and gloving
3. Surgical hand preparation, separate from routine hand hygiene
4. Perioperative normothermia
5. Theatre footwear
6. Sterilisation documentation and traceability
