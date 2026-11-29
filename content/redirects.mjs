// Route map for retired VetSSI routes -> the VetSSI.org structure.
//
// Two generations of routes are retired:
//   - V1 (production vetssi.com, `main`): 47 standalone protocol pages, plus
//     /contamination-pathways, /videos, /resources and /roles.
//   - V2 (`v2` preview): 12 protocols, the pathway stages, /mosaic, /roles,
//     /search, /resources/* and /contributors.
//
// Each retired route goes to the closest relevant procedure sheet section, not
// indiscriminately to the homepage. The retired content stays in version
// control (`main`, `v2`, and content/protocols on this branch) but has no
// route of its own.
//
// Next.js matches on pathname only and ignores fragments. buildRedirects()
// throws on a loop, a chain (a destination that is itself redirected) or a
// destination that is not a live route.

const PROCEDURE_SLUGS = [
  "instrument-cleaning-sterilization",
  "patient-preparation",
  "surgical-team-preparation",
  "intraoperative-measures",
  "postoperative-measures",
];

const LIVE_PATHS = new Set([
  "/",
  "/about",
  "/checklist",
  "/procedures",
  ...PROCEDURE_SLUGS.map((s) => `/procedures/${s}`),
  "/ssi-definitions",
  "/ssi-definitions/core",
  "/ssi-definitions/wound-classification",
  "/ssi-definitions/surveillance",
]);

const sheet = (slug, section) => `/procedures/${slug}${section ? `#${section}` : ""}`;
const PATIENT = "patient-preparation";
const TEAM = "surgical-team-preparation";
const INTRAOP = "intraoperative-measures";
const POSTOP = "postoperative-measures";
const INSTRUMENTS = "instrument-cleaning-sterilization";
const SURVEILLANCE = "/ssi-definitions/surveillance";

/** Retired /protocols/<slug> -> destination. 47 V1 slugs + 9 V2-only slugs. */
const protocolMap = {
  // ── V1 (47) ──────────────────────────────────────────────────────────────
  "patient-risk-stratification": sheet(PATIENT, "assessment"),
  "case-risk-stratification": sheet(PATIENT, "assessment"),
  "preoperative-patient-screening": sheet(PATIENT, "assessment"),
  "procedure-specific-planning": sheet(PATIENT, "assessment"),
  "antimicrobial-prophylaxis": sheet(PATIENT, "antimicrobial-prophylaxis"), // also a V2 slug
  "antimicrobial-prophylaxis-plan": sheet(PATIENT, "antimicrobial-prophylaxis"),
  "postoperative-antibiotic-decisions": sheet(POSTOP, "antimicrobials"),
  "preoperative-skin-preparation": sheet(PATIENT, "skin-preparation"),
  "clipping-timing-technique": sheet(PATIENT, "clipping"),
  "surgical-site-antisepsis": sheet(PATIENT, "skin-preparation"),
  "patient-admission-hygiene": sheet(PATIENT, "skin-preparation"),
  "transfer-after-clipping": sheet(PATIENT, "clipping"),
  "patient-positioning-isolation": sheet(INTRAOP, "sterility-and-isolation"),
  "surgical-team-preparation": sheet(TEAM), // also a V2 slug
  "hand-hygiene": sheet(TEAM, "routine-hand-hygiene"),
  "or-attire-standards": sheet(TEAM, "attire"),
  "gloves-outside-sterile-field": sheet(TEAM, "routine-hand-hygiene"),
  "or-environment-setup": sheet(INTRAOP, "completion-and-cleaning"),
  "or-ventilation-environment": sheet(INTRAOP, "or-discipline"),
  "sterile-instrument-setup": sheet(INTRAOP, "sterility-and-isolation"),
  "sterility-readiness-check": sheet(INSTRUMENTS, "storage-and-use"),
  "medication-handling": sheet(PATIENT, "vascular-access"),
  "infusion-line-preparation": sheet(PATIENT, "vascular-access"),
  "iv-catheter-placement": sheet(PATIENT, "vascular-access"),
  "anesthesia-vascular-access-control": sheet(PATIENT, "vascular-access"),
  "draping-technique": sheet(INTRAOP, "sterility-and-isolation"),
  "sterile-field-maintenance": sheet(INTRAOP, "sterility-and-isolation"),
  "incisional-drape-policy": sheet(INTRAOP, "sterility-and-isolation"),
  "contamination-event-response": sheet(INTRAOP, "sterility-and-isolation"),
  "contamination-sensitive-phases": sheet(INTRAOP, "sterility-and-isolation"),
  "instrument-sterility": sheet(INSTRUMENTS, "sterilization"),
  "implant-handling": sheet(INTRAOP, "gloves-and-implants"),
  "or-behavior-rules": sheet(INTRAOP, "or-discipline"),
  "or-traffic-control": sheet(INTRAOP, "or-discipline"),
  "glove-change-protocol": sheet(INTRAOP, "gloves-and-implants"),
  "closure-technique": sheet(INTRAOP, "technique-and-closure"),
  "wound-management": sheet(POSTOP, "wound-protection"),
  "incision-monitoring": sheet(POSTOP, "recovery"),
  "patient-self-trauma-prevention": sheet(POSTOP, "self-trauma"),
  "owner-discharge-instructions": sheet(POSTOP, "discharge-and-follow-up"),
  "recovery-room-hygiene": sheet(POSTOP, "recovery"),
  "cage-ward-hygiene": sheet(POSTOP, "recovery"),
  "follow-up-schedule": sheet(POSTOP, "discharge-and-follow-up"),
  "ssi-surveillance": SURVEILLANCE, // also a V2 slug
  "compliance-metrics": SURVEILLANCE,
  "case-review-triggers": SURVEILLANCE,
  "protocol-deviations-escalation": "/procedures",

  // ── V2-only (9) ──────────────────────────────────────────────────────────
  "patient-assessment-planning": sheet(PATIENT, "assessment"),
  "patient-preparation": sheet(PATIENT),
  "operating-theatre-preparation": sheet(INTRAOP),
  "surgical-field-isolation": sheet(INTRAOP, "sterility-and-isolation"),
  "instruments-implant-protection": sheet(INSTRUMENTS),
  "aseptic-or-behaviour": sheet(INTRAOP, "or-discipline"),
  "surgical-technique-lavage-closure": sheet(INTRAOP, "technique-and-closure"),
  "postoperative-wound-care": sheet(POSTOP),
  "audit-review-improvement": SURVEILLANCE,
};

/** Retired sections. `permanent: false` where the route may return later. */
const sectionRedirects = [
  { source: "/protocols", destination: "/procedures", permanent: true },
  { source: "/pathway", destination: "/procedures", permanent: true },
  { source: "/pathway/before-surgery", destination: "/procedures", permanent: true },
  { source: "/pathway/during-surgery", destination: sheet(INTRAOP), permanent: true },
  { source: "/pathway/after-surgery", destination: sheet(POSTOP), permanent: true },
  { source: "/pathway/measure-improve", destination: SURVEILLANCE, permanent: true },
  { source: "/roles", destination: "/procedures", permanent: true },
  { source: "/search", destination: "/procedures", permanent: true },
  { source: "/contamination-pathways", destination: "/procedures", permanent: true },
  { source: "/contamination-pathways/:slug", destination: "/procedures", permanent: true },
  { source: "/videos", destination: "/procedures", permanent: true },
  { source: "/videos/:slug", destination: "/procedures", permanent: true },
  { source: "/resources", destination: "/ssi-definitions", permanent: true },
  { source: "/resources/glossary", destination: "/ssi-definitions/core", permanent: true },
  { source: "/resources/references", destination: "/ssi-definitions", permanent: true },
  // May return once the Mosaic publication and contributor permissions are confirmed.
  { source: "/mosaic", destination: "/about", permanent: false },
  { source: "/contributors", destination: "/about", permanent: false },
];

export function buildRedirects() {
  const redirects = [
    ...Object.entries(protocolMap).map(([slug, destination]) => ({
      source: `/protocols/${slug}`,
      destination,
      permanent: true,
    })),
    ...sectionRedirects,
  ];

  const sources = new Set(redirects.map((r) => r.source));
  for (const r of redirects) {
    const destPath = r.destination.split("#")[0];
    if (destPath === r.source) throw new Error(`Redirect loop: ${r.source}`);
    if (sources.has(destPath)) throw new Error(`Redirect chain: ${r.source} -> ${destPath}`);
    if (!LIVE_PATHS.has(destPath)) throw new Error(`Redirect to a non-live route: ${r.source} -> ${destPath}`);
  }
  return redirects;
}

/** Exposed for verification scripts. */
export const retiredProtocolMap = protocolMap;
