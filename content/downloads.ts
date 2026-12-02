/**
 * Static download files. No registration is required for any of them.
 *
 * The checklist PDF is rendered from the /checklist print view by
 * scripts/render-checklist-pdf.mjs and committed with a hash of its source
 * (public/downloads/checklist-pdf.json). next.config.mjs fails a production
 * build if the checklist has changed since the PDF was rendered.
 */
export const CHECKLIST_PDF = "/downloads/vetssi-surgical-safety-checklist-DRAFT.pdf";
