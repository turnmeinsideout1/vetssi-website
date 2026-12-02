// Route map for retired VetSSI routes -> the current structure.
//
// Two generations of routes are retired:
//   - V1 (production vetssi.com, `main`): /contamination-pathways, /videos,
//     /resources and /roles. The 47 V1 protocols are archived at
//     /protocols/legacy/<slug>; their old /protocols/<slug> URLs redirect to
//     the revised protocol that replaces them, or to the archived page
//     (content/protocol-library.mjs).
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

import {
  buildLegacyProtocolRedirects,
  clinicalProtocols,
  legacyProtocols,
  legacyProtocolPath,
} from "./protocol-library.mjs";

const LIVE_PATHS = new Set([
  "/",
  "/about",
  "/contributors",
  "/checklist",
  "/procedures",
  "/posters",
  ...PROCEDURE_SLUGS.map((s) => `/procedures/${s}`),
  "/ssi-definitions",
  "/ssi-definitions/core",
  "/ssi-definitions/wound-classification",
  "/ssi-definitions/surveillance",
  "/protocols",
  "/protocols/legacy",
  ...clinicalProtocols.map((p) => `/protocols/${p.slug}`),
  ...Object.keys(legacyProtocols).map(legacyProtocolPath),
]);

const sheet = (slug, section) => `/procedures/${slug}${section ? `#${section}` : ""}`;
const PATIENT = "patient-preparation";
const INTRAOP = "intraoperative-measures";
const POSTOP = "postoperative-measures";
const INSTRUMENTS = "instrument-cleaning-sterilization";
const SURVEILLANCE = "/ssi-definitions/surveillance";

/** Retired /protocols/<slug> -> destination. V2-preview-only slugs (the V1 slugs are in protocol-library.mjs). */
const protocolMap = {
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
  // Retired in the simplification: its twelve tasks are reached from the poster
  // pages (content/instructions.ts records where). Old /instructions#<task>
  // links land at the top of /posters: the fragment is carried over but the
  // activities live on the individual poster pages.
  { source: "/instructions", destination: "/posters", permanent: true },
  // May return once the Mosaic publication is confirmed.
  { source: "/mosaic", destination: "/about", permanent: false },
];

export function buildRedirects() {
  const redirects = [
    ...Object.entries(protocolMap).map(([slug, destination]) => ({
      source: `/protocols/${slug}`,
      destination,
      permanent: true,
    })),
    ...buildLegacyProtocolRedirects(),
    ...sectionRedirects,
  ];

  const sources = new Set(redirects.map((r) => r.source));
  if (sources.size !== redirects.length) throw new Error("Duplicate redirect source");
  for (const r of redirects) {
    // A redirect would silently hide a live page (e.g. a new protocol slug).
    if (LIVE_PATHS.has(r.source)) throw new Error(`Redirect hides a live page: ${r.source}`);
    const destPath = r.destination.split("#")[0];
    if (destPath === r.source) throw new Error(`Redirect loop: ${r.source}`);
    if (sources.has(destPath)) throw new Error(`Redirect chain: ${r.source} -> ${destPath}`);
    if (!LIVE_PATHS.has(destPath)) throw new Error(`Redirect to a non-live route: ${r.source} -> ${destPath}`);
  }
  return redirects;
}

/** Exposed for verification scripts. */
export const retiredProtocolMap = protocolMap;
