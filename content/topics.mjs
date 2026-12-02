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
// Destinations: the most appropriate Clinical Protocol Library protocol
// (simplification decision 1, docs/simplification-step1-mapping.md). The newer
// procedure-sheet section is kept in `sheet` and linked from the protocol
// page sidebar. Gap topics have no protocol: their route keeps an interim
// destination and their card shows "Protocol in development" without a link
// (decision 4). Hand hygiene leads to Dr Denis Verwilghen's resources at
// veterinaryhandhygiene.org (brief §13; decision recorded 2 December 2026).
// Validated at build time in lib/catalog.ts.
//
// status: "direct"  the protocol (or approved external resource) covers the poster actions
//         "partial" the protocol covers some of them (see `note`)
//         "gap"     no protocol; `href` is an interim destination
//
// `note` is internal: shown on /review only, never on a clinical page.
// `publicNote` is shown on the activity card: short and factual.
// `protocols` lists supporting protocols for the internal mapping record.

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
 * }} Topic
 */

const sheet = (slug, section) => `/procedures/${slug}${section ? `#${section}` : ""}`;
const protocol = (slug, anchor) => `/protocols/${slug}${anchor ? `#${anchor}` : ""}`;
const INSTRUMENTS = "instrument-cleaning-sterilization";
const PATIENT = "patient-preparation";
const TEAM = "surgical-team-preparation";
const INTRAOP = "intraoperative-measures";
const POSTOP = "postoperative-measures";
const IS = "instrument-sterility";
const ATTIRE = "or-attire-standards";
/** Dr Verwilghen's veterinary hand hygiene resources (5 Moments and surgical hand asepsis). */
export const HAND_HYGIENE_RESOURCES = "https://veterinaryhandhygiene.org/#protocols";

/** @type {Topic[]} */
export const topics = [
  // ── Poster 1: Instrument Processing and Sterilisation ────────────────────
  // One comprehensive protocol; each activity links to its own step.
  { slug: "cleaning", label: "Cleaning Process", qr: true, href: protocol(IS, "step-1"), status: "partial",
    sheet: sheet(INSTRUMENTS, "cleaning"),
    note: "PPE and separation of dirty and clean processing areas are not covered by the protocol (CR-2).",
    protocols: [IS] },
  { slug: "inspection", label: "Inspection", qr: true, href: protocol(IS, "step-2"), status: "direct",
    sheet: sheet(INSTRUMENTS, "cleaning"), protocols: [IS] },
  { slug: "packaging", label: "Packaging", qr: true, href: protocol(IS, "step-3"), status: "partial",
    sheet: sheet(INSTRUMENTS, "pack-preparation"),
    note: "Pack labelling (date, load, indicator) is not covered by the protocol (CR-2).",
    protocols: [IS] },
  { slug: "sterilisation", label: "Sterilisation", qr: true, href: protocol(IS, "step-4"), status: "partial",
    sheet: sheet(INSTRUMENTS, "sterilization"),
    note: "The protocol gives fixed cycle parameters; poster and sheet say validated cycle (CR-1).",
    protocols: [IS, "sterility-readiness-check"] },
  { slug: "traceability", label: "Traceability", qr: true, href: protocol(IS, "step-6"), status: "partial",
    sheet: sheet(INSTRUMENTS, "storage-and-use"),
    note: "Documenting sterilisation cycles and load records is not covered by the protocol (CR-2).",
    protocols: [IS] },

  // ── Poster 2: Surgical Changing Area ─────────────────────────────────────
  { slug: "surgical-clothing", label: "Surgical Clothing", qr: true, href: protocol(ATTIRE), status: "partial",
    sheet: sheet(TEAM, "attire"),
    note: "Tucking the scrub top in is not covered by the protocol (CR-3).",
    protocols: [ATTIRE] },
  { slug: "surgical-cap", label: "Surgical Cap", qr: true, href: protocol(ATTIRE), status: "partial",
    sheet: sheet(TEAM, "attire"),
    note: "Covering the ears is not covered by the protocol (CR-3).",
    protocols: [ATTIRE] },
  { slug: "surgical-mask", label: "Surgical Mask", qr: true, href: protocol(ATTIRE), status: "direct",
    sheet: sheet(TEAM, "attire"), protocols: [ATTIRE] },
  { slug: "theatre-entry-check", label: "Before Entering the Theatre", qr: false, href: protocol(ATTIRE), status: "partial",
    sheet: sheet(TEAM, "attire"),
    note: "The mirror check is poster guidance and is not covered by the protocol.",
    protocols: [ATTIRE] },

  // ── Poster 3: Patient Preparation ────────────────────────────────────────
  { slug: "iv-access", label: "IV Access", qr: true, href: protocol("iv-catheter-placement"), status: "direct",
    sheet: sheet(PATIENT, "vascular-access"),
    protocols: ["iv-catheter-placement", "anesthesia-vascular-access-control", "infusion-line-preparation"] },
  { slug: "clipping", label: "Clipping", qr: true, href: protocol("clipping-timing-technique"), status: "partial",
    sheet: sheet(PATIENT, "clipping"),
    note: "Timing differs from the poster; disinfecting clippers between patients is not covered (CR-4).",
    protocols: ["clipping-timing-technique", "transfer-after-clipping"] },
  { slug: "skin-prep", label: "Skin Prep", qr: true, href: protocol("preoperative-skin-preparation"), status: "partial",
    sheet: sheet(PATIENT, "skin-preparation"),
    note: "The protocol prescribes fixed cycles and contact times; the poster says validated contact time (CR-5).",
    protocols: ["preoperative-skin-preparation", "surgical-site-antisepsis"] },
  { slug: "prophylaxis", label: "Prophylaxis", qr: true, href: protocol("antimicrobial-prophylaxis"), status: "direct",
    sheet: sheet(PATIENT, "antimicrobial-prophylaxis"),
    note: "Duration and redosing differ from the procedure sheets (CR-8).",
    protocols: ["antimicrobial-prophylaxis", "antimicrobial-prophylaxis-plan"] },
  { slug: "hand-hygiene", label: "Hand Hygiene", qr: false, href: HAND_HYGIENE_RESOURCES, status: "direct",
    sheet: sheet(TEAM, "routine-hand-hygiene"),
    note: "External: veterinaryhandhygiene.org (5 Moments). The legacy hand-hygiene protocol remains in the library (CR-6).",
    protocols: ["hand-hygiene"] },
  { slug: "normothermia", label: "Maintain Normothermia", qr: false, href: sheet(PATIENT, "skin-preparation"), status: "gap",
    sheet: sheet(PATIENT, "skin-preparation"),
    note: "No protocol (CR-13). The route leads to the sheet section that mentions preventing hypothermia.",
    protocols: [] },

  // ── Poster 4: Operating Theatre Entrance ─────────────────────────────────
  { slug: "theatre-access", label: "Theatre Access", qr: true, href: protocol("or-traffic-control"), status: "direct",
    sheet: sheet(INTRAOP, "or-discipline"), protocols: ["or-traffic-control"] },
  { slug: "door-control", label: "Door Control", qr: true, href: protocol("or-traffic-control"), status: "direct",
    sheet: sheet(INTRAOP, "or-discipline"), protocols: ["or-traffic-control"] },
  { slug: "theatre-footwear", label: "Theatre Footwear", qr: true, href: sheet(INTRAOP, "or-discipline"), status: "gap",
    note: "No content covers theatre footwear (CR-14). The route leads to operating room discipline in the interim.",
    protocols: [] },

  // ── Poster 5: Operating Theatre ──────────────────────────────────────────
  { slug: "sterile-field", label: "Sterile Field", qr: true, href: protocol("sterile-field-maintenance"), status: "direct",
    sheet: sheet(INTRAOP, "sterility-and-isolation"),
    protocols: ["sterile-field-maintenance", "contamination-event-response"] },
  { slug: "implants", label: "Implants", qr: true, href: protocol("implant-handling"), status: "direct",
    sheet: sheet(INTRAOP, "gloves-and-implants"), protocols: ["implant-handling", "glove-change-protocol"] },
  { slug: "technique", label: "Technique", qr: true, href: protocol("closure-technique"), status: "direct",
    sheet: sheet(INTRAOP, "technique-and-closure"), protocols: ["closure-technique"] },
  { slug: "closure-protocol", label: "Closure Protocol", qr: true, href: protocol("closure-technique"), status: "partial",
    sheet: sheet(INTRAOP, "irrigation"),
    note: "No protocol covers irrigation or lavage (CR-7). Links to the existing closure protocol (brief §12).",
    publicNote: "A dedicated closure protocol, including lavage, is in development.",
    protocols: ["closure-technique"] },
  { slug: "prophylaxis-redosing", label: "Prophylaxis", qr: true, href: protocol("antimicrobial-prophylaxis-plan"), status: "direct",
    sheet: sheet(INTRAOP, "antimicrobial-redosing"),
    note: "The redosing interval differs from the procedure sheet (CR-8).",
    protocols: ["antimicrobial-prophylaxis-plan", "antimicrobial-prophylaxis"] },
  { slug: "team-discipline", label: "Surgical Team Discipline", qr: false, href: protocol("or-behavior-rules"), status: "direct",
    sheet: sheet(INTRAOP, "or-discipline"), protocols: ["or-behavior-rules", "contamination-event-response"] },

  // ── Poster 6: Postoperative Care (Recovery and Hospitalisation) ──────────
  { slug: "wound-protection", label: "Wound Protection", qr: true, href: protocol("wound-management"), status: "direct",
    sheet: sheet(POSTOP, "wound-protection"),
    note: "Dressing timing differs from the procedure sheet (CR-11).",
    protocols: ["wound-management", "patient-self-trauma-prevention"] },
  { slug: "recovery-support", label: "Recovery Support", qr: true, href: protocol("incision-monitoring"), status: "partial",
    sheet: sheet(POSTOP, "recovery"),
    note: "A standardized recovery plan and recovery apps are not covered by any protocol (CR-12).",
    protocols: ["incision-monitoring", "recovery-room-hygiene", "cage-ward-hygiene"] },
  { slug: "owner-instructions", label: "Owner Instructions", qr: true, href: protocol("owner-discharge-instructions"), status: "direct",
    sheet: sheet(POSTOP, "discharge-and-follow-up"),
    protocols: ["owner-discharge-instructions", "follow-up-schedule"] },
  { slug: "active-surveillance", label: "Active Surveillance", qr: false, href: protocol("ssi-surveillance"), status: "direct",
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
