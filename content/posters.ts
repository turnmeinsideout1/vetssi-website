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
 * Control Points of `protocol`, read from data/protocols.ts, so no clinical
 * text is written here and the card always agrees with the protocol it links to.
 */
export type AdditionalActivity = {
  /** Anchor id on the poster page. */
  id: string;
  heading: string;
  /** data/protocols.ts slug: the View Protocol destination. */
  protocol: string;
  /** The matching procedure-sheet section, linked from the protocol sidebar. */
  sheet?: string;
  /** Short public note, e.g. that a dedicated protocol is in development. */
  publicNote?: string;
  /**
   * An approved external resource that replaces the protocol as the card's
   * View Protocol destination. The key points still come from `protocol`.
   */
  external?: string;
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
  revision: "0.1",
  revisionDate: "2026-12-01",
  status: "draft" as const,
  approval: null,
};

const img = (file: string, width = 1199, height = 1312) => ({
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
          "Verify cycle parameters and required indicators (e.g., chemical and biologic) before releasing instruments for use.",
        ],
      },
      {
        id: "store-and-maintain",
        heading: "Store and Maintain",
        numbered: true,
        topic: "traceability",
        checks: [
          "Store in a clean, dry, protected area.",
          "Check packaging integrity and expiration before use.",
          "Document sterilisation cycles and maintain load records (traceability).",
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
    additional: [
      {
        id: "surgical-hand-preparation",
        heading: "Surgical Hand Preparation",
        protocol: "hand-hygiene",
        external: "https://veterinaryhandhygiene.org/#protocols",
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
    image: img("05-operating-theatre-DRAFT.png", 1122, 1402),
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
      {
        id: "surgical-team-discipline",
        heading: "Surgical Team Discipline",
        numbered: false,
        topic: "team-discipline",
        checks: [
          "Identify and immediately address any breach of asepsis.",
          "Minimize distractions and unnecessary conversation.",
          "Maintain efficient, coordinated teamwork.",
        ],
      },
    ],
    additional: [
      {
        id: "gowning-and-gloving",
        heading: "Gowning and Gloving",
        protocol: "glove-change-protocol",
        sheet: "/procedures/surgical-team-preparation#gowning-and-gloving",
        publicNote: "A dedicated gowning and gloving protocol is in development.",
      },
      {
        id: "opening-packs-and-instrument-set-up",
        heading: "Opening Packs and Sterile Instrument Set-up",
        protocol: "sterile-instrument-setup",
        sheet: "/procedures/intraoperative-measures#sterility-and-isolation",
      },
      {
        id: "draping",
        heading: "Draping",
        protocol: "draping-technique",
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
    objective: "Support recovery and reduce the risk of SSI.",
    image: img("06-recovery-DRAFT.png"),
    activities: [
      {
        id: "protect-the-surgical-site",
        heading: "Protect the Surgical Site",
        numbered: true,
        topic: "wound-protection",
        checks: [
          "Perform hand hygiene before and after wound care.",
          "Use an Elizabethan collar or appropriate protection.",
          "Maintain a clean, dry wound.",
        ],
      },
      {
        id: "postoperative-monitoring",
        heading: "Postoperative Monitoring",
        numbered: true,
        topic: "recovery-support",
        checks: [
          "Follow a standardized recovery plan.",
          "Use a postoperative recovery app to guide owners and facilitate patient updates, where available.",
          "Assess the surgical site at each recheck.",
        ],
      },
      {
        id: "discharge-preparation",
        heading: "Discharge Preparation",
        numbered: true,
        topic: "owner-instructions",
        checks: [
          "Provide clear postoperative instructions to the owner (e.g., activity, wound care, E-collar).",
          "Explain when to contact the surgical team (e.g., increased swelling, discharge, pain, or other concerns).",
        ],
      },
      {
        id: "continue-active-surveillance-after-discharge",
        heading: "Continue Active Surveillance After Discharge",
        numbered: false,
        topic: "active-surveillance",
        checks: ["Follow up with owners to assess recovery.", "Document and evaluate suspected surgical site infections."],
      },
    ],
    ...DRAFT,
  },
];

export const POSTER_COLLECTION_ZIP = "/downloads/vetssi-posters-DRAFT.zip";

export function getPoster(slug: string) {
  return posters.find((p) => p.slug === slug);
}
