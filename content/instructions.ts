/**
 * The twelve former Sequential Instructions: an internal mapping record.
 *
 * The standalone /instructions page was retired in the simplification
 * (docs/simplification-step1-mapping.md); /instructions redirects to /posters.
 * Each task held no clinical text of its own: it rendered existing text from
 * a procedure-sheet section or a legacy protocol, and those stay live at their
 * own URLs. This file records where each task's source lives and which poster
 * activities now lead to it. lib/catalog.ts checks every reference at build
 * time, and /review shows the table.
 */

export type InstructionSource =
  | { kind: "sheet"; slug: string; sections: string[] }
  | { kind: "protocol"; slug: string };

export type InstructionTask = {
  slug: string;
  title: string;
  /** Where the task's sequential text lives (unchanged). */
  source: InstructionSource;
  /** Supporting legacy protocols (data/protocols.ts slugs). */
  protocols: string[];
  /** Poster activities (printed or additional) that now lead to it: poster slug + activity id. */
  reachedFrom: { poster: string; activity: string }[];
};

export const instructionTasks: InstructionTask[] = [
  {
    slug: "instrument-reprocessing",
    title: "Instrument reprocessing",
    source: {
      kind: "sheet",
      slug: "instrument-cleaning-sterilization",
      sections: ["cleaning", "pack-preparation", "sterilization", "storage-and-use"],
    },
    protocols: ["instrument-sterility", "sterility-readiness-check"],
    reachedFrom: ["clean", "inspect", "package", "sterilise", "store", "maintain"].map((activity) => ({
      poster: "instrument-processing",
      activity,
    })),
  },
  {
    slug: "surgical-hand-preparation",
    title: "Surgical hand preparation",
    source: { kind: "sheet", slug: "surgical-team-preparation", sections: ["surgical-hand-preparation"] },
    protocols: ["hand-hygiene", "surgical-team-preparation"],
    reachedFrom: [{ poster: "theatre-entrance", activity: "surgical-hand-preparation" }],
  },
  {
    slug: "iv-catheter-placement",
    title: "Aseptic intravenous access",
    source: { kind: "sheet", slug: "patient-preparation", sections: ["vascular-access"] },
    protocols: ["iv-catheter-placement", "infusion-line-preparation"],
    reachedFrom: [{ poster: "patient-preparation", activity: "establish-vascular-access" }],
  },
  {
    slug: "patient-skin-preparation",
    title: "Patient skin preparation",
    source: { kind: "sheet", slug: "patient-preparation", sections: ["clipping", "skin-preparation"] },
    protocols: ["clipping-timing-technique", "preoperative-skin-preparation", "surgical-site-antisepsis"],
    reachedFrom: [
      { poster: "patient-preparation", activity: "clip-the-surgical-site" },
      { poster: "patient-preparation", activity: "prepare-the-skin" },
    ],
  },
  {
    slug: "gowning-and-gloving",
    title: "Gowning and gloving",
    source: { kind: "sheet", slug: "surgical-team-preparation", sections: ["gowning-and-gloving"] },
    protocols: ["glove-change-protocol"],
    reachedFrom: [{ poster: "operating-theatre", activity: "gowning-and-gloving" }],
  },
  {
    slug: "sterile-instrument-setup",
    title: "Opening packs and sterile instrument set-up",
    source: { kind: "protocol", slug: "sterile-instrument-setup" },
    protocols: ["sterile-instrument-setup", "sterility-readiness-check"],
    reachedFrom: [{ poster: "operating-theatre", activity: "opening-packs-and-instrument-set-up" }],
  },
  {
    slug: "draping",
    title: "Draping",
    source: { kind: "protocol", slug: "draping-technique" },
    protocols: ["draping-technique", "patient-positioning-isolation"],
    reachedFrom: [{ poster: "operating-theatre", activity: "draping" }],
  },
  {
    slug: "implant-handling",
    title: "Implant handling",
    source: { kind: "protocol", slug: "implant-handling" },
    protocols: ["implant-handling"],
    reachedFrom: [{ poster: "operating-theatre", activity: "handle-instruments-and-implants-aseptically" }],
  },
  {
    slug: "surgical-closure",
    title: "Surgical closure",
    source: { kind: "sheet", slug: "intraoperative-measures", sections: ["technique-and-closure"] },
    protocols: ["closure-technique"],
    reachedFrom: [
      { poster: "operating-theatre", activity: "surgical-technique" },
      { poster: "operating-theatre", activity: "intraoperative-lavage" },
    ],
  },
  {
    slug: "intraoperative-lavage",
    title: "Intraoperative lavage",
    source: { kind: "sheet", slug: "intraoperative-measures", sections: ["irrigation"] },
    protocols: [],
    reachedFrom: [{ poster: "operating-theatre", activity: "intraoperative-lavage" }],
  },
  {
    slug: "postoperative-wound-care",
    title: "Postoperative wound care",
    source: { kind: "sheet", slug: "postoperative-measures", sections: ["wound-protection", "self-trauma"] },
    protocols: ["wound-management", "patient-self-trauma-prevention"],
    reachedFrom: [{ poster: "recovery", activity: "protect-the-surgical-site" }],
  },
  {
    slug: "owner-discharge",
    title: "Owner discharge",
    source: { kind: "sheet", slug: "postoperative-measures", sections: ["discharge-and-follow-up"] },
    protocols: ["owner-discharge-instructions", "follow-up-schedule"],
    reachedFrom: [
      { poster: "recovery", activity: "provide-ongoing-care" },
      { poster: "recovery", activity: "ensure-follow-up" },
    ],
  },
];
