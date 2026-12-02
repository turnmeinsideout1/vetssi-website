import type { Approval, ReviewStatus } from "@/lib/sheets";

/**
 * The six location-specific clinical posters, in surgical workflow order.
 *
 * Text is transcribed verbatim from the supplied poster drafts in /posters
 * (British spelling as supplied, decision D6). It is rendered as native page
 * content so the poster image is never the only source of the information.
 * The transcription needs a clinical check before release.
 *
 * Each activity's `topic` is a slug in content/topics.mjs; its /t/<slug> URL
 * is what a functional QR code will encode. The QR codes inside the prototype
 * artwork are placeholders and are not functional.
 */

export type PosterActivity = {
  /** Anchor id on the poster page. */
  id: string;
  heading: string;
  /** Check-marked actions, verbatim from the poster. */
  checks: string[];
  /** Topic slug (content/topics.mjs). */
  topic?: string;
  /** Numbered row on the poster (true) or a supporting panel (false). */
  numbered: boolean;
};

/**
 * An activity shown online only. Its check-marked actions are the Critical
 * Control Points of `protocol`, read from the revised protocol source
 * (lib/clinical-protocols.ts), so no clinical text is written here and the
 * card always agrees with the protocol it links to.
 */
export type AdditionalActivity = {
  /** Anchor id on the poster page. */
  id: string;
  heading: string;
  /** Revised protocol slug (content/protocol-library.mjs): the View Protocol destination. */
  protocol: string;
  /** The matching procedure-sheet section, linked from the protocol sidebar. */
  sheet?: string;
  /** Short public note, e.g. that a dedicated protocol is in development. */
  publicNote?: string;
};

export type Poster = {
  number: string;
  slug: string;
  /** Title as printed on the artwork. */
  title: string;
  /** Hospital location the poster belongs to. */
  location: string;
  /** Clinical objective: the poster's own subtitle. */
  objective: string;
  image: { src: string; width: number; height: number };
  /** A central message printed above the activities, if any. */
  lead?: string;
  /** The lead is printed as numbered item 1 (activities are then numbered from 2). */
  leadNumbered?: boolean;
  activities: PosterActivity[];
  /** A closing statement printed below the activities, if any. */
  closing?: string;
  /**
   * Online-only activities performed in this location but not on the printed
   * poster ("Additional Clinical Activities"). The artwork is unchanged.
   */
  additional?: AdditionalActivity[];
  revision: string;
  revisionDate: string;
  status: ReviewStatus;
  /** Must stay null until explicit clinical approval of this revision. */
  approval: Approval | null;
};

const DRAFT = {
  revision: "0.2",
  revisionDate: "2026-12-02",
  status: "draft" as const,
  approval: null,
};

const img = (file: string, width = 1024, height = 1536) => ({
  src: `/downloads/posters/${file}`,
  width,
  height,
});

export const posters: Poster[] = [
  {
    number: "1",
    slug: "instrument-processing",
    title: "Instrument Processing and Sterilisation",
    location: "Instrument processing area",
    objective: "A systematic process to maintain instrument sterility.",
    image: img("01-instrument-processing-DRAFT.png"),
    activities: [
      {
        id: "clean",
        heading: "Clean",
        numbered: true,
        topic: "cleaning",
        checks: [
          "Wear appropriate PPE (e.g., gloves, eye protection, gown).",
          "Remove organic material promptly.",
          "Maintain separation between dirty and clean processing areas.",
        ],
      },
      {
        id: "inspect",
        heading: "Inspect",
        numbered: true,
        topic: "inspection",
        checks: ["Ensure instruments are clean, dry and functional.", "Remove and replace damaged instruments."],
      },
      {
        id: "package",
        heading: "Package",
        numbered: true,
        topic: "packaging",
        checks: [
          "Use validated packaging materials.",
          "Ensure proper assembly and labelling (e.g., date, load, indicator).",
        ],
      },
      {
        id: "sterilise",
        heading: "Sterilise",
        numbered: true,
        topic: "sterilisation",
        checks: [
          "Use a validated sterilisation cycle (e.g., steam/autoclave).",
          "Verify cycle parameters and required indicators (e.g., chemical and biologic) before release.",
        ],
      },
      {
        id: "store",
        heading: "Store",
        numbered: true,
        topic: "storage",
        checks: ["Store in a clean, dry, protected area.", "Maintain packaging integrity and prevent damage."],
      },
      {
        id: "maintain",
        heading: "Maintain",
        numbered: true,
        topic: "traceability",
        checks: [
          "Document sterilisation cycles and load records (traceability).",
          "Monitor and maintain equipment according to the manufacturer’s recommendations.",
        ],
      },
    ],
    closing: "Cleaning is an essential prerequisite for effective sterilisation.",
    ...DRAFT,
  },
  {
    number: "2",
    slug: "changing-area",
    title: "Surgical Changing Area",
    location: "Surgical changing area",
    objective: "Reduce contamination before entering theatre.",
    image: img("02-changing-area-DRAFT.png"),
    activities: [
      {
        id: "surgical-clothing",
        heading: "Surgical Clothing",
        numbered: true,
        topic: "surgical-clothing",
        checks: ["Wear clean surgical scrubs.", "Tuck the scrub top into the trousers."],
      },
      {
        id: "surgical-cap",
        heading: "Surgical Cap",
        numbered: true,
        topic: "surgical-cap",
        checks: ["Cover all hair.", "Cover the ears."],
      },
      {
        id: "surgical-mask",
        heading: "Surgical Mask",
        numbered: true,
        topic: "surgical-mask",
        checks: ["Use a fresh mask for each procedure.", "Ensure a snug fit over the nose and mouth."],
      },
      {
        id: "before-entering-the-theatre",
        heading: "Before Entering the Theatre",
        numbered: false,
        topic: "theatre-entry-check",
        checks: ["Check cap and mask fit in a mirror."],
      },
    ],
    closing: "Before entering, ask yourself whether your presence is necessary.",
    ...DRAFT,
  },
  {
    number: "3",
    slug: "patient-preparation",
    title: "Patient Preparation",
    location: "Patient preparation area",
    objective: "Prepare the patient. Protect the surgical site.",
    image: img("03-patient-preparation-DRAFT.png"),
    activities: [
      {
        id: "establish-vascular-access",
        heading: "Establish Vascular Access",
        numbered: true,
        topic: "iv-access",
        checks: ["Place an intravenous catheter using aseptic technique."],
      },
      {
        id: "clip-the-surgical-site",
        heading: "Clip the Surgical Site",
        numbered: true,
        topic: "clipping",
        checks: [
          "Clip after induction, shortly before surgery.",
          "Avoid skin injury.",
          "Disinfect clippers between patients.",
        ],
      },
      {
        id: "prepare-the-skin",
        heading: "Prepare the Skin",
        numbered: true,
        topic: "skin-prep",
        checks: [
          "Clean to remove visible soil.",
          "Apply an approved antiseptic with the validated contact time.",
          "Allow to dry completely.",
        ],
      },
      {
        id: "administer-antimicrobial-prophylaxis",
        heading: "Administer Antimicrobial Prophylaxis",
        numbered: true,
        topic: "prophylaxis",
        checks: ["When indicated, give intravenously 30–60 minutes before incision."],
      },
      {
        id: "hand-hygiene",
        heading: "Hand Hygiene",
        numbered: false,
        topic: "hand-hygiene",
        checks: ["Follow the Five Moments of Hand Hygiene throughout."],
      },
      {
        id: "maintain-normothermia",
        heading: "Maintain Normothermia",
        numbered: false,
        topic: "normothermia",
        checks: ["Prevent perioperative hypothermia."],
      },
    ],
    closing: "Patient preparation reduces contamination and the risk of SSI.",
    ...DRAFT,
  },
  {
    number: "4",
    slug: "theatre-entrance",
    title: "Operating Theatre Entrance",
    location: "Operating theatre entrance",
    objective: "A controlled environment reduces the risk of SSI.",
    image: img("04-theatre-entrance-DRAFT.png"),
    lead: "Before entering, ask yourself whether your presence is necessary.",
    leadNumbered: true,
    activities: [
      {
        id: "limit-personnel",
        heading: "Limit Personnel",
        numbered: true,
        topic: "theatre-access",
        checks: ["Entry only for essential personnel.", "Minimize traffic in and out of theatre."],
      },
      {
        id: "keep-the-theatre-controlled",
        heading: "Keep the Theatre Controlled",
        numbered: true,
        topic: "door-control",
        checks: ["Keep doors closed.", "Avoid unnecessary door openings."],
      },
      {
        id: "use-dedicated-theatre-footwear",
        heading: "Use Dedicated Theatre Footwear",
        numbered: true,
        topic: "theatre-footwear",
        checks: ["Wear clean, dedicated theatre footwear.", "Keep footwear in the theatre area."],
      },
    ],
    closing: "A controlled theatre environment supports asepsis and reduces the risk of SSI.",
    additional: [
      {
        id: "surgical-hand-preparation",
        heading: "Surgical Hand Preparation",
        protocol: "surgical-hand-preparation",
        sheet: "/procedures/surgical-team-preparation#surgical-hand-preparation",
      },
    ],
    ...DRAFT,
  },
  {
    number: "5",
    slug: "operating-theatre",
    title: "Operating Theatre",
    location: "Operating theatre",
    objective: "Key practices to reduce the risk of SSI.",
    image: img("05-operating-theatre-DRAFT.png"),
    activities: [
      {
        id: "protect-the-sterile-field",
        heading: "Protect the Sterile Field",
        numbered: true,
        topic: "sterile-field",
        checks: [
          "Maintain separation of sterile and non-sterile personnel.",
          "Replace contaminated gloves or instruments.",
        ],
      },
      {
        id: "handle-instruments-and-implants-aseptically",
        heading: "Handle Instruments and Implants Aseptically",
        numbered: true,
        topic: "implants",
        checks: ["Maintain sterility.", "Minimize unnecessary implant handling."],
      },
      {
        id: "surgical-technique",
        heading: "Surgical Technique",
        numbered: true,
        topic: "technique",
        checks: ["Handle tissues gently.", "Maintain haemostasis.", "Minimize dead space."],
      },
      {
        id: "intraoperative-lavage",
        heading: "Intraoperative Lavage",
        numbered: true,
        topic: "closure-protocol",
        checks: ["Use sterile irrigation solutions.", "Follow the approved closure protocol."],
      },
      {
        id: "antimicrobial-prophylaxis",
        heading: "Antimicrobial Prophylaxis",
        numbered: true,
        topic: "prophylaxis-redosing",
        checks: [
          "Confirm pre-incision administration when indicated.",
          "Redose according to the approved protocol.",
        ],
      },
    ],
    closing: "Surgical team discipline supports a safe and controlled operating environment.",
    additional: [
      {
        // Printed as an activity on the previous artwork; now the poster's closing statement.
        id: "surgical-team-discipline",
        heading: "Surgical Team Discipline",
        protocol: "surgical-team-discipline",
        sheet: "/procedures/intraoperative-measures#or-discipline",
      },
      {
        id: "gowning-and-gloving",
        heading: "Gowning and Gloving",
        protocol: "sterile-gowning-and-gloving",
        sheet: "/procedures/surgical-team-preparation#gowning-and-gloving",
      },
      {
        id: "opening-packs-and-instrument-set-up",
        heading: "Opening Packs and Sterile Instrument Set-up",
        protocol: "sterile-instrument-set-up",
        sheet: "/procedures/intraoperative-measures#sterility-and-isolation",
      },
      {
        id: "draping",
        heading: "Draping",
        protocol: "surgical-draping",
        sheet: "/procedures/intraoperative-measures#sterility-and-isolation",
      },
    ],
    ...DRAFT,
  },
  {
    number: "6",
    slug: "recovery",
    title: "Postoperative Care",
    location: "Recovery and Hospitalisation",
    objective: "Protect the surgical site and support uncomplicated recovery.",
    image: img("06-recovery-DRAFT.png"),
    activities: [
      {
        id: "protect-the-surgical-site",
        heading: "Protect the Surgical Site",
        numbered: true,
        topic: "wound-protection",
        checks: [
          "Use an Elizabethan collar (or alternative) to prevent self-trauma.",
          "Maintain a clean, dry bandage or dressing when indicated.",
        ],
      },
      {
        id: "monitor-the-incision",
        heading: "Monitor the Incision",
        numbered: true,
        topic: "recovery-support",
        checks: [
          "Check the surgical site at each recheck (e.g., erythema, swelling, discharge, dehiscence).",
          "Instruct owners on what to monitor at home.",
        ],
      },
      {
        id: "manage-activity",
        heading: "Manage Activity",
        numbered: true,
        topic: "activity-management",
        checks: [
          "Follow a procedure-specific activity plan (e.g., leash-only, controlled exercise).",
          "Avoid jumping, running and high-impact activity during the initial healing period.",
        ],
      },
      {
        id: "provide-ongoing-care",
        heading: "Provide Ongoing Care",
        numbered: true,
        topic: "owner-instructions",
        checks: [
          "Use appropriate analgesia and supportive care according to the procedure and patient needs.",
          "Reinforce wound care and activity instructions with the owner.",
        ],
      },
      {
        id: "ensure-follow-up",
        heading: "Ensure Follow-up",
        numbered: true,
        topic: "active-surveillance",
        checks: [
          "Schedule and complete planned rechecks (e.g., 10–14 days, or as indicated).",
          "Document healing and any postoperative complications.",
        ],
      },
    ],
    closing: "Active postoperative care supports healing and helps prevent SSI.",
    ...DRAFT,
  },
];

export const POSTER_COLLECTION_ZIP = "/downloads/vetssi-posters-DRAFT.zip";

export function getPoster(slug: string) {
  return posters.find((p) => p.slug === slug);
}
