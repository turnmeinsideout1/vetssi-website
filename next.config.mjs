import fs from "node:fs";
import path from "node:path";
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants.js";
import { buildRedirects } from "./content/redirects.mjs";
import { buildTopicRedirects } from "./content/topics.mjs";
import { checklistSourceHash } from "./scripts/checklist-hash.mjs";

/**
 * The checklist PDF download must have been rendered from the current
 * checklist source (scripts/render-checklist-pdf.mjs). Checked here, in the
 * build phase only: at runtime (e.g. inside a Netlify function) public/ and the
 * sources are not on disk. Fails a production build; warns in development, so
 * the PDF can be re-rendered from the dev server.
 */
function checkChecklistPdf(phase) {
  if (phase !== PHASE_PRODUCTION_BUILD && phase !== PHASE_DEVELOPMENT_SERVER) return;
  const root = process.cwd();
  const pdf = path.join(root, "public", "downloads", "vetssi-surgical-safety-checklist-DRAFT.pdf");
  const manifest = path.join(root, "public", "downloads", "checklist-pdf.json");
  let problem = null;
  if (!fs.existsSync(pdf) || !fs.existsSync(manifest)) {
    problem = "the checklist PDF has not been rendered";
  } else if (JSON.parse(fs.readFileSync(manifest, "utf8")).sourceHash !== checklistSourceHash(root)) {
    problem = "the checklist changed since its PDF was rendered";
  }
  if (!problem) return;
  const message = `Checklist download: ${problem}. Run \`npm run checklist-pdf\` against \`npm run dev\` and commit the result.`;
  if (phase === PHASE_PRODUCTION_BUILD) throw new Error(message);
  console.warn(message);
}

/** @type {(phase: string) => import('next').NextConfig} */
export default function nextConfig(phase) {
  checkChecklistPdf(phase);
  return {
    // Read once, at build time, so pages and middleware.ts can never disagree
    // about whether this deploy is the public release.
    env: {
      VETSSI_INDEXABLE: process.env.VETSSI_INDEXABLE ?? "",
      VETSSI_PREVIEW_OPEN: process.env.VETSSI_PREVIEW_OPEN ?? "",
    },
    async redirects() {
      // Topic links (/t/<slug>) are 307s so their destinations can change later.
      return [...buildRedirects(), ...buildTopicRedirects()];
    },
  };
}
