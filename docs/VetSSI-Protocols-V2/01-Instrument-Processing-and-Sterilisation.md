# Protocol 01 — Instrument Processing and Sterilisation

**Version:** 2.0 — working draft  
**Date:** 2 December 2026  
**Status:** Editorially agreed; pending clinical and reference verification  
**Phase:** Preoperative  
**Location:** Instrument Processing Area  
**Responsible personnel:** Instrument processing personnel, veterinary nurses and technicians, scrub team.  
**Associated poster activities:** Clean; Inspect; Package; Sterilise; Store and Maintain.

## Clinical Objective

Ensure surgical instruments are properly cleaned, inspected, packaged, sterilised and maintained in sterile condition until the point of use.

## Why This Matters

Surgical instruments can introduce microorganisms directly into the surgical wound if sterility is compromised during processing, storage or handling.

Effective sterilisation depends on adequate cleaning, appropriate packaging, validated sterilisation cycles and preservation of packaging integrity until use. Each stage is an essential part of maintaining the chain of sterility.

## Critical Control Points

- Remove organic material before sterilisation.
- Maintain separation between dirty and clean processing areas.
- Inspect instruments for cleanliness, integrity and functionality.
- Use appropriate packaging and validated sterilisation cycles.
- Verify sterilisation cycle parameters and required indicators.
- Maintain packaging integrity and traceability until the point of use.

## Step-by-Step Protocol

### Stage 1 — Clean

- Perform hand hygiene and wear appropriate personal protective equipment, including gloves, protective clothing and eye protection.
- Remove organic material promptly after instrument use.
- Maintain separation between dirty and clean processing areas.
- Disassemble instruments according to the manufacturer's instructions.
- Clean instruments using compatible detergents and validated manual or mechanical cleaning methods.
- When manually brushing instruments, keep them submerged where appropriate to minimise splashing. Pay particular attention to hinges, serrations and other difficult-to-clean surfaces.
- Rinse thoroughly and dry completely using an appropriate lint-free material.

### Stage 2 — Inspect

- Inspect each instrument for residual contamination.
- Return inadequately cleaned instruments for further cleaning.
- Check for corrosion, damage, wear and impaired functionality.
- Remove damaged or defective instruments from service.
- Lubricate instruments where required, following the manufacturer's instructions.
- Confirm instruments are clean, dry and functional before packaging.

### Stage 3 — Package

- Perform hand hygiene before handling clean instruments.
- Select packaging materials compatible with the instruments and sterilisation method.
- Arrange instruments to facilitate effective sterilisation and subsequent aseptic presentation.
- Include the appropriate chemical indicators within each pack and externally as required.
- Label each pack with the information required for identification and traceability.
- Maintain packaged instruments in a clean, designated area until sterilisation.

### Stage 4 — Sterilise

- Load the steriliser according to the equipment manufacturer's instructions, allowing adequate circulation of the sterilising agent.
- Select a validated sterilisation cycle appropriate for the instruments, packaging and load configuration.
- Monitor sterilisation using mechanical, chemical and biological indicators according to the hospital's validated procedures and applicable standards.
- Confirm successful completion of the cycle.
- Inspect processed packs for integrity, dryness and appropriate indicator results.
- Document cycle parameters and required monitoring results before releasing the load in accordance with the hospital's release criteria.
- Withhold instruments from use if sterilisation failure is suspected or release criteria have not been met.

### Stage 5 — Store and Maintain

- Store sterile packs in a clean, dry, protected and designated storage area.
- Protect packaging from moisture, damage and unnecessary handling.
- Maintain sterilisation cycle documentation and load traceability records.
- Immediately before use, verify packaging integrity, applicable expiry dates and required indicator results.
- Do not use instruments from wet, damaged or otherwise compromised packaging.
- Open packs using aseptic technique and reassemble instruments within the sterile field where required.

## Key Pitfalls

- Allowing organic material to accumulate or dry on instruments before cleaning.
- Allowing contaminated instruments to cross into clean processing areas.
- Packaging instruments that are inadequately cleaned, wet or damaged.
- Overloading the steriliser or selecting an inappropriate cycle.
- Relying solely on chemical indicator colour changes as proof of sterility.
- Releasing instruments before required verification has been completed.
- Using immediate-use steam sterilisation as a routine substitute for standard instrument processing.
- Using instruments from compromised packaging.

## What Actually Matters

**Sterility is the result of a controlled process, not simply a completed sterilisation cycle. Every stage, from cleaning to the point of use, matters.**

## Supporting Evidence

The scientific foundation for this protocol is described in Section 4.4, *Surgical Instruments and Implants*, of the revised Mosaic manuscript.

Relevant references identified in the manuscript (bibliographic details pending verification):

| Reference | Subject |
|---|---|
| Rutala and Weber, 2021 | Disinfection and sterilisation in healthcare facilities. [DOI](https://doi.org/10.1016/j.idc.2021.04.004) |
| CDC, 2008 | Guideline for Disinfection and Sterilization in Healthcare Facilities. |
| CDC, 2024 | [Sterilizing Practices](https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/sterilizing-practices.html) |
| Nania, 2013 | Immediate-use steam sterilisation. [DOI](https://doi.org/10.1016/j.aorn.2013.05.003) |
| Crall et al., 2024 | Immediate-use steam sterilisation and SSI risk in human healthcare. [DOI](https://doi.org/10.1017/ash.2024.408) |

The practical implementation steps are based on Clinica Vezzoni's instrument cleaning and sterilisation procedure sheet, supplemented by the existing VetSSI protocol and the clinical activities established on the poster.

---

## Internal handoff notes — not for publication

### Clinical review

- Editorial agreement is not clinical approval. Retain the clinical review draft status until approved.
- Verify the manuscript section, reference details and DOI links against the original sources before publication. They have not been independently verified.
- Detailed sterilisation procedures are outside the scope of the Mosaic manuscript; verify expanded operational guidance against applicable standards and manufacturers' instructions.
- No universal cycle temperatures, durations, biological indicator testing frequencies or packaging expiry periods are prescribed.
- Review legacy conflicts CR-1 (fixed cycle parameters) and CR-2 (PPE, clean/dirty separation, labelling and traceability).
- Confirm labelling requirements (including date, load and indicator as appropriate), release criteria and traceability details during clinical review.

### Implementation metadata

Source mapping: `docs/VetSSI-Clinical-Activity-Inventory.md`, generated 2 December 2026 from branch `vetssi-org-preview`, commit `7de6224`.

Poster page: `/posters/instrument-processing`

Existing canonical protocol: `/protocols/instrument-sterility`

| Poster activity | Stable QR/topic route | Existing destination | Revised section |
|---|---|---|---|
| Clean | `/t/cleaning` | `/protocols/instrument-sterility#step-1` | Stage 1 — Clean |
| Inspect | `/t/inspection` | `/protocols/instrument-sterility#step-2` | Stage 2 — Inspect |
| Package | `/t/packaging` | `/protocols/instrument-sterility#step-3` | Stage 3 — Package |
| Sterilise | `/t/sterilisation` | `/protocols/instrument-sterility#step-4` | Stage 4 — Sterilise |
| Store and Maintain | `/t/traceability` | `/protocols/instrument-sterility#step-6` | Stage 5 — Store and Maintain |

Related legacy resources: `/protocols/sterility-readiness-check` and `/procedures/instrument-cleaning-sterilization` (sections `#cleaning`, `#pack-preparation`, `#sterilization`, `#storage-and-use`). Preserve useful content and existing inbound links when consolidating.

Preserve all stable QR/topic routes. Map them to the corresponding revised stages; maintain legacy anchors or compatible redirects, especially the existing `#step-6` destination. Do not delete legacy resources or implement changes until authorised.

Use the seven agreed clinical sections in the website template. Supporting Evidence should be expandable. Keep internal handoff notes out of public content. No poster colours, decorative icons or other visual styling are prescribed; visual design is deferred.
