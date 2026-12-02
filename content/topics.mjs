// Stable clinical topic links: vetssi.com/t/<slug>.
//
// Every QR code on the posters, and every "View Protocol" link on a printed
// poster activity, uses one of these URLs, so the printed code and the website
// always lead to the same place. The destination can change (for example when
// a dedicated closure protocol is written) without reprinting a poster.
//
// They are served as 307 temporary redirects (permanent: false). A 301 would
// be cached by browsers indefinitely and stop a printed code from following a
// later change of destination.
//
// Destinations: the revised (V2) clinical protocol for the activity, at the
// relevant stage where several activities share a protocol
// (docs/VetSSI-Protocols-V2-Implementation-Report.md). The draft
// procedure-sheet section is kept in `sheet` and linked from the protocol page
// sidebar. Validated at build time in lib/catalog.ts.
//
// status: "direct"  the protocol addresses every poster action
//         "partial" a poster action is not fully addressed (see `note`)
//         "gap"     no protocol; `href` is an interim destination (none at present)
//
// `note` is internal: shown on /review only, never on a clinical page.
// `publicNote` is shown on the activity card: short and factual.
// `protocols` lists the legacy (archived) protocols the topic previously drew
// on, kept as an internal mapping record.
// `offPoster` marks a stable route kept live after its activity left the
// printed poster (it is still reached from an Additional Clinical Activity).
// `qr` records whether the previous artwork printed a per-activity QR code; the
// revised artwork (2 December 2026) has one location QR code per poster.

/**
 * @typedef {{
 *   slug: string,
 *   label: string,
 *   qr: boolean,
 *   href: string,
 *   status: "direct" | "partial" | "gap",
 *   sheet?: string,
 *   note?: string,
 *   publicNote?: string,
 *   protocols: string[],
 *   offPoster?: boolean,
 * }} Topic
 */

const sheet = (slug, section) => `/procedures/${slug}${section ? `#${section}` : ""}`;
const protocol = (slug, anchor) => `/protocols/${slug}${anchor ? `#${anchor}` : ""}`;
const INSTRUMENTS = "instrument-cleaning-sterilization";
const PATIENT = "patient-preparation";
const TEAM = "surgical-team-preparation";
const INTRAOP = "intraoperative-measures";
const POSTOP = "postoperative-measures";
const P01 = "instrument-processing-and-sterilisation";
const P02 = "surgical-attire";
const P06 = "perioperative-antimicrobial-prophylaxis";
const P09 = "operating-theatre-access-and-environmental-discipline";

/** @type {Topic[]} */
export const topics = [
  // ── Poster 1: Instrument Processing and Sterilisation ────────────────────
  // One protocol; each activity links to its own stage.
  { slug: "cleaning", label: "Cleaning Process", qr: true, href: protocol(P01, "stage-1"), status: "direct",
    sheet: sheet(INSTRUMENTS, "cleaning"), protocols: ["instrument-sterility"] },
  { slug: "inspection", label: "Inspection", qr: true, href: protocol(P01, "stage-2"), status: "direct",
    sheet: sheet(INSTRUMENTS, "cleaning"),
    note: "Poster: remove and replace damaged instruments. Protocol 01: remove from service (replacement not stated).",
    protocols: ["instrument-sterility"] },
  { slug: "packaging", label: "Packaging", qr: true, href: protocol(P01, "stage-3"), status: "partial",
    sheet: sheet(INSTRUMENTS, "pack-preparation"),
    note: "Poster: validated packaging materials; labelling (date, load, indicator). Protocol 01: compatible materials; information required for traceability (CR-2).",
    protocols: ["instrument-sterility"] },
  { slug: "sterilisation", label: "Sterilisation", qr: true, href: protocol(P01, "stage-4"), status: "direct",
    sheet: sheet(INSTRUMENTS, "sterilization"), protocols: ["instrument-sterility", "sterility-readiness-check"] },
  { slug: "storage", label: "Storage", qr: false, href: protocol(P01, "stage-5"), status: "direct",
    sheet: sheet(INSTRUMENTS, "storage-and-use"),
    note: "Poster 1 activity Store (revised artwork splits Store and Maintain).",
    protocols: ["instrument-sterility"] },
  { slug: "traceability", label: "Traceability", qr: true, href: protocol(P01, "stage-5"), status: "partial",
    sheet: sheet(INSTRUMENTS, "storage-and-use"),
    note: "Poster 1 activity Maintain. Poster: monitor and maintain equipment according to the manufacturer's recommendations. Protocol 01 covers instrument lubrication and records, not steriliser or equipment maintenance.",
    protocols: ["instrument-sterility"] },

  // ── Poster 2: Surgical Changing Area ─────────────────────────────────────
  { slug: "surgical-clothing", label: "Surgical Clothing", qr: true, href: protocol(P02, "stage-1"), status: "direct",
    sheet: sheet(TEAM, "attire"), protocols: ["or-attire-standards"] },
  { slug: "surgical-cap", label: "Surgical Cap", qr: true, href: protocol(P02, "stage-2"), status: "direct",
    sheet: sheet(TEAM, "attire"), protocols: ["or-attire-standards"] },
  { slug: "surgical-mask", label: "Surgical Mask", qr: true, href: protocol(P02, "stage-3"), status: "direct",
    sheet: sheet(TEAM, "attire"), protocols: ["or-attire-standards"] },
  { slug: "theatre-entry-check", label: "Before Entering the Theatre", qr: false, href: protocol(P02, "stage-4"), status: "direct",
    sheet: sheet(TEAM, "attire"), protocols: ["or-attire-standards"] },

  // ── Poster 3: Patient Preparation ────────────────────────────────────────
  { slug: "iv-access", label: "IV Access", qr: true, href: protocol("aseptic-vascular-access-and-medication-handling"), status: "direct",
    sheet: sheet(PATIENT, "vascular-access"),
    protocols: ["iv-catheter-placement", "anesthesia-vascular-access-control", "infusion-line-preparation", "medication-handling"] },
  { slug: "clipping", label: "Clipping", qr: true, href: protocol("surgical-site-clipping"), status: "direct",
    sheet: sheet(PATIENT, "clipping"), protocols: ["clipping-timing-technique", "transfer-after-clipping"] },
  { slug: "skin-prep", label: "Skin Prep", qr: true, href: protocol("surgical-site-preparation"), status: "direct",
    sheet: sheet(PATIENT, "skin-preparation"), protocols: ["preoperative-skin-preparation", "surgical-site-antisepsis"] },
  { slug: "prophylaxis", label: "Prophylaxis", qr: true, href: protocol(P06, "stage-2"), status: "direct",
    sheet: sheet(PATIENT, "antimicrobial-prophylaxis"),
    note: "Same protocol as the operating theatre Prophylaxis topic; this one opens at Stage 2 (Administer and confirm).",
    protocols: ["antimicrobial-prophylaxis", "antimicrobial-prophylaxis-plan"] },
  { slug: "hand-hygiene", label: "Hand Hygiene", qr: false, href: protocol("routine-hand-hygiene"), status: "direct",
    sheet: sheet(TEAM, "routine-hand-hygiene"),
    note: "The protocol page links to veterinaryhandhygiene.org (Dr Denis Verwilghen) as its instructional resource.",
    protocols: ["hand-hygiene"] },
  { slug: "normothermia", label: "Maintain Normothermia", qr: false, href: protocol("perioperative-normothermia"), status: "direct",
    sheet: sheet(PATIENT, "skin-preparation"), protocols: [] },

  // ── Poster 4: Operating Theatre Entrance ─────────────────────────────────
  { slug: "theatre-access", label: "Theatre Access", qr: true, href: protocol(P09), status: "partial",
    sheet: sheet(INTRAOP, "or-discipline"),
    note: "Poster: minimise traffic in and out of theatre. Protocol 09 has no explicit equivalent (only fewer repeated trips and less movement near the field).",
    protocols: ["or-traffic-control"] },
  { slug: "door-control", label: "Door Control", qr: true, href: protocol(P09, "stage-2"), status: "direct",
    sheet: sheet(INTRAOP, "or-discipline"), protocols: ["or-traffic-control"] },
  { slug: "theatre-footwear", label: "Theatre Footwear", qr: true, href: protocol(P09, "stage-1"), status: "direct",
    sheet: sheet(INTRAOP, "or-discipline"), protocols: [] },

  // ── Poster 5: Operating Theatre ──────────────────────────────────────────
  { slug: "sterile-field", label: "Sterile Field", qr: true, href: protocol("sterile-field-maintenance"), status: "direct",
    sheet: sheet(INTRAOP, "sterility-and-isolation"),
    protocols: ["sterile-field-maintenance", "contamination-event-response"] },
  { slug: "implants", label: "Implants", qr: true, href: protocol("aseptic-instrument-and-implant-handling"), status: "direct",
    sheet: sheet(INTRAOP, "gloves-and-implants"), protocols: ["implant-handling", "glove-change-protocol"] },
  { slug: "technique", label: "Technique", qr: true, href: protocol("atraumatic-surgical-technique"), status: "direct",
    sheet: sheet(INTRAOP, "technique-and-closure"), protocols: ["closure-technique"] },
  { slug: "closure-protocol", label: "Closure Protocol", qr: true, href: protocol("surgical-closure"), status: "direct",
    sheet: sheet(INTRAOP, "irrigation"), protocols: ["closure-technique"] },
  { slug: "prophylaxis-redosing", label: "Prophylaxis", qr: true, href: protocol(P06, "stage-3"), status: "direct",
    sheet: sheet(INTRAOP, "antimicrobial-redosing"),
    note: "Same protocol as the patient preparation Prophylaxis topic; this one opens at Stage 3 (Maintain coverage).",
    protocols: ["antimicrobial-prophylaxis-plan", "antimicrobial-prophylaxis"] },
  { slug: "team-discipline", label: "Surgical Team Discipline", qr: false, href: protocol("surgical-team-discipline"), status: "direct",
    sheet: sheet(INTRAOP, "or-discipline"), offPoster: true,
    note: "The revised Poster 5 prints this as its closing statement; it is an Additional Clinical Activity on the site.",
    protocols: ["or-behavior-rules", "contamination-event-response"] },

  // ── Poster 6: Postoperative Care (Recovery and Hospitalisation) ──────────
  { slug: "wound-protection", label: "Wound Protection", qr: true, href: protocol("postoperative-wound-protection"), status: "direct",
    sheet: sheet(POSTOP, "wound-protection"), protocols: ["wound-management", "patient-self-trauma-prevention"] },
  { slug: "recovery-support", label: "Recovery Support", qr: true, href: protocol("postoperative-recovery-and-monitoring", "stage-3"), status: "direct",
    sheet: sheet(POSTOP, "recovery"),
    note: "Poster 6 activity Monitor the Incision. Owner instruction on home monitoring is in Protocol 21.",
    protocols: ["incision-monitoring", "recovery-room-hygiene", "cage-ward-hygiene"] },
  { slug: "activity-management", label: "Activity Management", qr: false, href: protocol("postoperative-recovery-and-monitoring", "stage-2"), status: "partial",
    sheet: sheet(POSTOP, "discharge-and-follow-up"),
    note: "Poster 6 activity Manage Activity. Protocol 20 sets procedure-specific activity restrictions; the poster's examples (leash-only, avoiding jumping and running) are not in any protocol.",
    protocols: ["owner-discharge-instructions"] },
  { slug: "owner-instructions", label: "Owner Instructions", qr: true, href: protocol("owner-education-and-discharge"), status: "partial",
    sheet: sheet(POSTOP, "discharge-and-follow-up"),
    note: "Poster 6 activity Provide Ongoing Care. Poster: appropriate analgesia and supportive care. No revised protocol covers analgesia; Protocol 21 covers reinforcing instructions.",
    protocols: ["owner-discharge-instructions", "follow-up-schedule"] },
  { slug: "active-surveillance", label: "Active Surveillance", qr: false, href: protocol("ssi-surveillance", "stage-2"), status: "direct",
    note: "Poster 6 activity Ensure Follow-up. Poster example 10\u201314 days matches the site's surveillance timeline; Protocol 22 gives no recheck day.",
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
