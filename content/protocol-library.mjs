// The Clinical Protocol Library: the 22 revised (V2) protocols and the
// archived 47 legacy (V1) protocols.
//
// Plain JavaScript because next.config.mjs reads it to build the legacy
// redirects. The clinical text of the revised protocols is not here: it is
// parsed at build time from docs/VetSSI-Protocols-V2/*.md (lib/clinical-protocols.ts),
// which remain the authoritative source. The internal handoff notes at the end
// of each file are never parsed into the site.
//
// Legacy protocols stay in data/protocols.ts, unchanged, and are served at
// /protocols/legacy/<slug>. Their old /protocols/<slug> URLs redirect:
//   superseded / partially superseded -> the revised protocol (or its stage)
//   retained                          -> the archived legacy page
// Redirects are temporary (307) while the revised protocols are under clinical
// review, so a mapping can still change without browsers caching the old one.

export const V2_DIR = "docs/VetSSI-Protocols-V2";

/** Dr Denis Verwilghen's veterinary hand hygiene resources. */
export const HAND_HYGIENE_RESOURCES = "https://veterinaryhandhygiene.org/#protocols";

/**
 * @typedef {{
 *   number: string,
 *   slug: string,
 *   file: string,
 *   externalResources?: { href: string, label: string, description: string }[],
 *   legacyAnchors?: Record<string, string>,
 * }} ClinicalProtocolEntry
 */

const handHygiene = {
  href: HAND_HYGIENE_RESOURCES,
  label: "veterinaryhandhygiene.org",
  description: "Veterinary hand hygiene resources by Dr Denis Verwilghen.",
};

/** @type {ClinicalProtocolEntry[]} */
export const clinicalProtocols = [
  {
    number: "01",
    slug: "instrument-processing-and-sterilisation",
    file: "01-Instrument-Processing-and-Sterilisation.md",
    // Step anchors of the legacy Instrument Sterility protocol, which the
    // poster topics used (/t/cleaning -> #step-1 ... /t/traceability -> #step-6).
    // A redirected old link keeps its fragment, so these land on the matching stage.
    legacyAnchors: {
      "step-1": "stage-1",
      "step-2": "stage-2",
      "step-3": "stage-3",
      "step-4": "stage-4",
      "step-5": "stage-4",
      "step-6": "stage-5",
      "step-7": "stage-5",
    },
  },
  { number: "02", slug: "surgical-attire", file: "02-Surgical-Attire.md" },
  {
    number: "03",
    slug: "aseptic-vascular-access-and-medication-handling",
    file: "03-Aseptic-Vascular-Access-and-Medication-Handling.md",
  },
  { number: "04", slug: "surgical-site-clipping", file: "04-Surgical-Site-Clipping.md" },
  { number: "05", slug: "surgical-site-preparation", file: "05-Surgical-Site-Preparation.md" },
  {
    number: "06",
    slug: "perioperative-antimicrobial-prophylaxis",
    file: "06-Perioperative-Antimicrobial-Prophylaxis.md",
  },
  {
    number: "07",
    slug: "routine-hand-hygiene",
    file: "07-Routine-Hand-Hygiene.md",
    externalResources: [handHygiene],
  },
  { number: "08", slug: "perioperative-normothermia", file: "08-Perioperative-Normothermia.md" },
  {
    number: "09",
    slug: "operating-theatre-access-and-environmental-discipline",
    file: "09-Operating-Theatre-Access-and-Environmental-Discipline.md",
  },
  {
    number: "10",
    slug: "surgical-hand-preparation",
    file: "10-Surgical-Hand-Preparation.md",
    externalResources: [handHygiene],
  },
  { number: "11", slug: "sterile-field-maintenance", file: "11-Sterile-Field-Maintenance.md" },
  {
    number: "12",
    slug: "aseptic-instrument-and-implant-handling",
    file: "12-Aseptic-Instrument-and-Implant-Handling.md",
  },
  { number: "13", slug: "atraumatic-surgical-technique", file: "13-Atraumatic-Surgical-Technique.md" },
  { number: "14", slug: "surgical-closure", file: "14-Surgical-Closure.md" },
  { number: "15", slug: "surgical-team-discipline", file: "15-Surgical-Team-Discipline.md" },
  { number: "16", slug: "sterile-gowning-and-gloving", file: "16-Sterile-Gowning-and-Gloving.md" },
  { number: "17", slug: "sterile-instrument-set-up", file: "17-Sterile-Instrument-Set-up.md" },
  { number: "18", slug: "surgical-draping", file: "18-Surgical-Draping.md" },
  { number: "19", slug: "postoperative-wound-protection", file: "19-Postoperative-Wound-Protection.md" },
  {
    number: "20",
    slug: "postoperative-recovery-and-monitoring",
    file: "20-Postoperative-Recovery-and-Monitoring.md",
  },
  { number: "21", slug: "owner-education-and-discharge", file: "21-Owner-Education-and-Discharge.md" },
  { number: "22", slug: "ssi-surveillance", file: "22-SSI-Surveillance.md" },
];

/**
 * @typedef {{
 *   status: "superseded" | "partially superseded" | "retained",
 *   replacement?: string,
 *   anchor?: string,
 *   nearest?: string,
 * }} LegacyEntry
 */

const P = Object.fromEntries(clinicalProtocols.map((p) => [p.number, p.slug]));
const sup = (n, anchor) => ({ status: "superseded", replacement: P[n], ...(anchor ? { anchor } : {}) });
const part = (n, anchor) => ({ status: "partially superseded", replacement: P[n], ...(anchor ? { anchor } : {}) });
const kept = (n) => ({ status: "retained", ...(n ? { nearest: P[n] } : {}) });

/**
 * Every one of the 47 legacy slugs in data/protocols.ts (checked at build time).
 * See docs/VetSSI-Protocols-V2-Implementation-Report.md for the rationale.
 * @type {Record<string, LegacyEntry>}
 */
export const legacyProtocols = {
  "patient-risk-stratification": kept("06"),
  "preoperative-skin-preparation": sup("05"),
  "clipping-timing-technique": sup("04"),
  "surgical-site-antisepsis": part("05", "stage-2"),
  "antimicrobial-prophylaxis": sup("06"),
  "surgical-team-preparation": sup("15", "stage-1"),
  // Default and Surgeon tabs: surgical hand antisepsis (10). The All staff tab
  // (routine hand hygiene) is covered by 07.
  "hand-hygiene": sup("10"),
  "or-attire-standards": sup("02"),
  "anesthesia-vascular-access-control": sup("03", "stage-3"),
  "iv-catheter-placement": sup("03", "stage-2"),
  "medication-handling": part("03", "stage-3"),
  "or-environment-setup": kept("09"),
  "or-behavior-rules": sup("15", "stage-2"),
  "or-traffic-control": sup("09", "stage-2"),
  "draping-technique": sup("18", "stage-2"),
  "sterile-field-maintenance": sup("11"),
  "glove-change-protocol": sup("16", "stage-3"),
  "instrument-sterility": sup("01"),
  "implant-handling": sup("12", "stage-2"),
  // Protocol 11's own review notes defer consolidating this content.
  "contamination-event-response": part("11", "stage-3"),
  "closure-technique": sup("14", "stage-4"),
  "wound-management": part("19", "stage-1"),
  "incision-monitoring": part("20", "stage-3"),
  "patient-self-trauma-prevention": sup("19", "stage-1"),
  "owner-discharge-instructions": sup("21"),
  "postoperative-antibiotic-decisions": kept("06"),
  "case-risk-stratification": kept(),
  "preoperative-patient-screening": kept("06"),
  "procedure-specific-planning": part("15", "stage-1"),
  "antimicrobial-prophylaxis-plan": sup("06", "stage-1"),
  "sterility-readiness-check": part("17", "stage-1"),
  "patient-admission-hygiene": kept("04"),
  "transfer-after-clipping": part("05", "stage-3"),
  "gloves-outside-sterile-field": part("07", "stage-3"),
  "infusion-line-preparation": sup("03", "stage-3"),
  "or-ventilation-environment": kept("09"),
  "contamination-sensitive-phases": part("15", "stage-2"),
  "patient-positioning-isolation": part("18", "stage-2"),
  "incisional-drape-policy": part("18", "stage-3"),
  "sterile-instrument-setup": sup("17"),
  "recovery-room-hygiene": part("20", "stage-1"),
  "cage-ward-hygiene": kept("20"),
  "follow-up-schedule": part("20", "stage-2"),
  "protocol-deviations-escalation": part("11", "stage-3"),
  "compliance-metrics": kept("22"),
  "ssi-surveillance": part("22"),
  "case-review-triggers": kept("22"),
};

export const clinicalProtocolPath = (slug, anchor) => `/protocols/${slug}${anchor ? `#${anchor}` : ""}`;
export const legacyProtocolPath = (slug) => `/protocols/legacy/${slug}`;

/** Where an old /protocols/<legacy-slug> URL now leads. */
export function legacyDestination(slug) {
  const e = legacyProtocols[slug];
  if (!e) throw new Error(`Unknown legacy protocol: ${slug}`);
  return e.replacement ? clinicalProtocolPath(e.replacement, e.anchor) : legacyProtocolPath(slug);
}

/** Redirects for legacy URLs that a revised protocol has not taken over. */
export function buildLegacyProtocolRedirects() {
  const v2 = new Set(clinicalProtocols.map((p) => p.slug));
  for (const [slug, e] of Object.entries(legacyProtocols)) {
    if ((e.status === "retained") === Boolean(e.replacement)) {
      throw new Error(`Legacy ${slug}: retained entries have no replacement; others must have one`);
    }
    for (const target of [e.replacement, e.nearest]) {
      if (target && !v2.has(target)) throw new Error(`Legacy ${slug}: unknown revised protocol ${target}`);
    }
    if (e.anchor && !/^stage-[1-9]$/.test(e.anchor)) throw new Error(`Legacy ${slug}: bad anchor ${e.anchor}`);
    // A revised protocol that took over the slug serves the URL itself.
    if (v2.has(slug) && e.replacement !== slug) {
      throw new Error(`Legacy ${slug}: its URL is now a revised protocol, so it must be superseded by it`);
    }
  }
  return Object.keys(legacyProtocols)
    .filter((slug) => !v2.has(slug))
    .map((slug) => ({ source: `/protocols/${slug}`, destination: legacyDestination(slug), permanent: false }));
}
