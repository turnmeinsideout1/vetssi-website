/**
 * Task-specific sequential instructions: an index, not new content.
 *
 * Each task points at existing instruction text: one or more procedure-sheet
 * sections, or the step list of a legacy protocol. The /instructions page
 * renders that text verbatim from its source. No clinical text is written
 * here (brief §10). Where no ordered sequence exists yet, the task is marked
 * "in-development" and links to the closest existing content as interim.
 *
 * status: "available"      ordered steps exist in the current procedure sheets
 *         "interim"        guidance exists, but only as grouped actions or as a
 *                          legacy protocol step list under clinical review
 *         "in-development" no ordered sequence exists yet
 */

export type InstructionSource =
  | { kind: "sheet"; slug: string; sections: string[] }
  | { kind: "protocol"; slug: string };

export type InstructionTask = {
  slug: string;
  title: string;
  location: string;
  source: InstructionSource;
  status: "available" | "interim" | "in-development";
  /** Supporting legacy protocols (data/protocols.ts slugs). */
  protocols: string[];
  note?: string;
};

export const instructionTasks: InstructionTask[] = [
  {
    slug: "instrument-reprocessing",
    title: "Instrument reprocessing",
    location: "Instrument processing area",
    source: {
      kind: "sheet",
      slug: "instrument-cleaning-sterilization",
      sections: ["cleaning", "pack-preparation", "sterilization", "storage-and-use"],
    },
    status: "interim",
    protocols: ["instrument-sterility", "sterility-readiness-check"],
  },
  {
    slug: "surgical-hand-preparation",
    title: "Surgical hand preparation",
    location: "Scrub area",
    source: { kind: "sheet", slug: "surgical-team-preparation", sections: ["surgical-hand-preparation"] },
    status: "available",
    protocols: ["hand-hygiene", "surgical-team-preparation"],
  },
  {
    slug: "iv-catheter-placement",
    title: "Aseptic intravenous access",
    location: "Patient preparation area",
    source: { kind: "sheet", slug: "patient-preparation", sections: ["vascular-access"] },
    status: "interim",
    protocols: ["iv-catheter-placement", "infusion-line-preparation"],
  },
  {
    slug: "patient-skin-preparation",
    title: "Patient skin preparation",
    location: "Patient preparation area",
    source: { kind: "sheet", slug: "patient-preparation", sections: ["clipping", "skin-preparation"] },
    status: "interim",
    protocols: ["clipping-timing-technique", "preoperative-skin-preparation", "surgical-site-antisepsis"],
  },
  {
    slug: "gowning-and-gloving",
    title: "Gowning and gloving",
    location: "Operating theatre",
    source: { kind: "sheet", slug: "surgical-team-preparation", sections: ["gowning-and-gloving"] },
    status: "in-development",
    protocols: ["glove-change-protocol"],
    note: "A step-by-step gowning and gloving sequence is in development.",
  },
  {
    slug: "sterile-instrument-setup",
    title: "Opening packs and sterile instrument set-up",
    location: "Operating theatre",
    source: { kind: "protocol", slug: "sterile-instrument-setup" },
    status: "interim",
    protocols: ["sterile-instrument-setup", "sterility-readiness-check"],
  },
  {
    slug: "draping",
    title: "Draping",
    location: "Operating theatre",
    source: { kind: "protocol", slug: "draping-technique" },
    status: "interim",
    protocols: ["draping-technique", "patient-positioning-isolation"],
  },
  {
    slug: "implant-handling",
    title: "Implant handling",
    location: "Operating theatre",
    source: { kind: "protocol", slug: "implant-handling" },
    status: "interim",
    protocols: ["implant-handling"],
  },
  {
    slug: "surgical-closure",
    title: "Surgical closure",
    location: "Operating theatre",
    source: { kind: "sheet", slug: "intraoperative-measures", sections: ["technique-and-closure"] },
    status: "interim",
    protocols: ["closure-technique"],
  },
  {
    slug: "intraoperative-lavage",
    title: "Intraoperative lavage",
    location: "Operating theatre",
    source: { kind: "sheet", slug: "intraoperative-measures", sections: ["irrigation"] },
    status: "in-development",
    protocols: [],
    note: "A dedicated closure protocol, including lavage, is planned.",
  },
  {
    slug: "postoperative-wound-care",
    title: "Postoperative wound care",
    location: "Recovery and Hospitalisation",
    source: { kind: "sheet", slug: "postoperative-measures", sections: ["wound-protection", "self-trauma"] },
    status: "interim",
    protocols: ["wound-management", "patient-self-trauma-prevention"],
  },
  {
    slug: "owner-discharge",
    title: "Owner discharge",
    location: "Recovery and Hospitalisation",
    source: { kind: "sheet", slug: "postoperative-measures", sections: ["discharge-and-follow-up"] },
    status: "interim",
    protocols: ["owner-discharge-instructions", "follow-up-schedule"],
  },
];

export const instructionStatusLabel: Record<InstructionTask["status"], string> = {
  available: "Step-by-step instructions available",
  interim: "Interim guidance",
  "in-development": "In development",
};
