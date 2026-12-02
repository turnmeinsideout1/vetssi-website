/**
 * Static download files. No registration is required for any of them.
 *
 * The checklist PDF is rendered from the /checklist print view by
 * scripts/render-checklist-pdf.mjs and committed with a hash of its source
 * (checklist-pdf.json). lib/catalog.ts fails the build if the checklist
 * markdown has changed since the PDF was rendered.
 */
export const CHECKLIST_PDF = "/downloads/vetssi-surgical-safety-checklist-DRAFT.pdf";
export const CHECKLIST_PDF_MANIFEST = "public/downloads/checklist-pdf.json";
