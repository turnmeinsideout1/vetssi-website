// Stable clinical topic links: vetssi.com/t/<slug>.
//
// Every QR code on the posters, and every on-site link to a poster activity,
// uses one of these URLs. The destination can change (for example when a
// dedicated closure protocol is written) without reprinting a poster.
//
// They are served as 307 temporary redirects (permanent: false). A 301 would
// be cached by browsers indefinitely and stop a printed code from following a
// later change of destination.
//
// Destinations follow decision D1: the newer procedure-sheet section first,
// with the legacy protocol(s) linked as further reading. Mapping evidence:
// docs/phase-a-audit-and-mapping.md. Destinations and protocol slugs are
// validated at build time in lib/catalog.ts.
//
// status: "direct"  existing content covers the poster actions
//         "partial" existing content covers some of them
//         "gap"     no existing content; destination is interim

/**
 * @typedef {{
 *   slug: string,
 *   label: string,
 *   qr: boolean,
 *   href: string,
 *   status: "direct" | "partial" | "gap",
 *   note?: string,
 *   protocols: string[],
 * }} Topic
 */

const sheet = (slug, section) => `/procedures/${slug}${section ? `#${section}` : ""}`;
const INSTRUMENTS = "instrument-cleaning-sterilization";
const PATIENT = "patient-preparation";
const TEAM = "surgical-team-preparation";
const INTRAOP = "intraoperative-measures";
const POSTOP = "postoperative-measures";

/** @type {Topic[]} */
export const topics = [
  // ── Poster 1: Instrument Processing and Sterilisation ────────────────────
  { slug: "cleaning", label: "Cleaning Process", qr: true, href: sheet(INSTRUMENTS, "cleaning"), status: "partial",
    note: "Separation of dirty and clean processing areas is not yet covered in the supporting content.",
    protocols: ["instrument-sterility"] },
  { slug: "inspection", label: "Inspection", qr: true, href: sheet(INSTRUMENTS, "cleaning"), status: "direct",
    protocols: ["instrument-sterility"] },
  { slug: "packaging", label: "Packaging", qr: true, href: sheet(INSTRUMENTS, "pack-preparation"), status: "direct",
    protocols: ["instrument-sterility"] },
  { slug: "sterilisation", label: "Sterilisation", qr: true, href: sheet(INSTRUMENTS, "sterilization"), status: "direct",
    protocols: ["instrument-sterility", "sterility-readiness-check"] },
  { slug: "traceability", label: "Traceability", qr: true, href: sheet(INSTRUMENTS, "storage-and-use"), status: "partial",
    note: "Documenting sterilisation cycles and keeping load records is not yet covered in the supporting content.",
    protocols: ["instrument-sterility"] },

  // ── Poster 2: Surgical Changing Area ─────────────────────────────────────
  { slug: "surgical-clothing", label: "Surgical Clothing", qr: true, href: sheet(TEAM, "attire"), status: "direct",
    protocols: ["or-attire-standards"] },
  { slug: "surgical-cap", label: "Surgical Cap", qr: true, href: sheet(TEAM, "attire"), status: "direct",
    protocols: ["or-attire-standards"] },
  { slug: "surgical-mask", label: "Surgical Mask", qr: true, href: sheet(TEAM, "attire"), status: "direct",
    protocols: ["or-attire-standards"] },
  { slug: "theatre-entry-check", label: "Before Entering the Theatre", qr: false, href: sheet(TEAM, "attire"), status: "partial",
    note: "The mirror check is poster guidance and is not yet covered in the supporting content.",
    protocols: ["or-attire-standards"] },

  // ── Poster 3: Patient Preparation ────────────────────────────────────────
  { slug: "iv-access", label: "IV Access", qr: true, href: sheet(PATIENT, "vascular-access"), status: "direct",
    protocols: ["iv-catheter-placement", "anesthesia-vascular-access-control"] },
  { slug: "clipping", label: "Clipping", qr: true, href: sheet(PATIENT, "clipping"), status: "partial",
    note: "Disinfecting clippers between patients is not yet explicitly covered in the supporting content.",
    protocols: ["clipping-timing-technique", "transfer-after-clipping"] },
  { slug: "skin-prep", label: "Skin Prep", qr: true, href: sheet(PATIENT, "skin-preparation"), status: "direct",
    protocols: ["preoperative-skin-preparation", "surgical-site-antisepsis"] },
  { slug: "prophylaxis", label: "Prophylaxis", qr: true, href: sheet(PATIENT, "antimicrobial-prophylaxis"), status: "direct",
    protocols: ["antimicrobial-prophylaxis", "antimicrobial-prophylaxis-plan"] },
  { slug: "hand-hygiene", label: "Hand Hygiene", qr: false, href: sheet(TEAM, "routine-hand-hygiene"), status: "partial",
    note: "Dedicated hand hygiene resources are planned.",
    protocols: [] },
  { slug: "normothermia", label: "Maintain Normothermia", qr: false, href: sheet(PATIENT, "skin-preparation"), status: "gap",
    note: "Dedicated guidance on maintaining perioperative normothermia is in development.",
    protocols: [] },

  // ── Poster 4: Operating Theatre Entrance ─────────────────────────────────
  { slug: "theatre-access", label: "Theatre Access", qr: true, href: sheet(INTRAOP, "or-discipline"), status: "direct",
    protocols: ["or-traffic-control"] },
  { slug: "door-control", label: "Door Control", qr: true, href: sheet(INTRAOP, "or-discipline"), status: "direct",
    protocols: ["or-traffic-control"] },
  { slug: "theatre-footwear", label: "Theatre Footwear", qr: true, href: sheet(INTRAOP, "or-discipline"), status: "gap",
    note: "Guidance on dedicated theatre footwear is in development. This links to operating room discipline in the interim.",
    protocols: [] },

  // ── Poster 5: Operating Theatre ──────────────────────────────────────────
  { slug: "sterile-field", label: "Sterile Field", qr: true, href: sheet(INTRAOP, "sterility-and-isolation"), status: "direct",
    protocols: ["sterile-field-maintenance", "draping-technique", "contamination-event-response"] },
  { slug: "implants", label: "Implants", qr: true, href: sheet(INTRAOP, "gloves-and-implants"), status: "direct",
    protocols: ["implant-handling", "glove-change-protocol"] },
  { slug: "technique", label: "Technique", qr: true, href: sheet(INTRAOP, "technique-and-closure"), status: "direct",
    protocols: ["closure-technique"] },
  { slug: "closure-protocol", label: "Closure Protocol", qr: true, href: sheet(INTRAOP, "irrigation"), status: "partial",
    note: "A dedicated closure protocol is planned. Until then this links to the intraoperative irrigation and lavage guidance.",
    protocols: ["closure-technique"] },
  { slug: "prophylaxis-redosing", label: "Prophylaxis", qr: true, href: sheet(INTRAOP, "antimicrobial-redosing"), status: "direct",
    protocols: ["antimicrobial-prophylaxis-plan"] },
  { slug: "team-discipline", label: "Surgical Team Discipline", qr: false, href: sheet(INTRAOP, "or-discipline"), status: "direct",
    protocols: ["or-behavior-rules", "contamination-event-response"] },

  // ── Poster 6: Postoperative Care (Recovery and Hospitalisation) ──────────
  { slug: "wound-protection", label: "Wound Protection", qr: true, href: sheet(POSTOP, "wound-protection"), status: "direct",
    protocols: ["wound-management", "patient-self-trauma-prevention"] },
  { slug: "recovery-support", label: "Recovery Support", qr: true, href: sheet(POSTOP, "recovery"), status: "partial",
    note: "Guidance on postoperative recovery apps is not yet covered in the supporting content.",
    protocols: ["incision-monitoring", "recovery-room-hygiene", "cage-ward-hygiene"] },
  { slug: "owner-instructions", label: "Owner Instructions", qr: true, href: sheet(POSTOP, "discharge-and-follow-up"), status: "direct",
    protocols: ["owner-discharge-instructions"] },
  { slug: "active-surveillance", label: "Active Surveillance", qr: false, href: "/ssi-definitions/surveillance", status: "direct",
    protocols: ["ssi-surveillance", "follow-up-schedule"] },
];

/** Public path of a topic link. Use this everywhere instead of the destination. */
export const topicPath = (slug) => `/t/${slug}`;

export function buildTopicRedirects() {
  const seen = new Set();
  for (const t of topics) {
    if (!/^[a-z0-9-]+$/.test(t.slug)) throw new Error(`Bad topic slug: ${t.slug}`);
    if (seen.has(t.slug)) throw new Error(`Duplicate topic slug: ${t.slug}`);
    seen.add(t.slug);
  }
  return topics.map((t) => ({ source: topicPath(t.slug), destination: t.href, permanent: false }));
}
