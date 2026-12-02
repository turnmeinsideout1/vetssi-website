// Hash of the printed checklist's content: the checklist markdown and its
// release data in lib/sheets.ts (the shared DRAFT_0_1 block and the
// checklistMeta line). Page layout and component markup are not hashed, so
// re-render the PDF after changing them. Shared by
// scripts/render-checklist-pdf.mjs and lib/catalog.ts.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

export function checklistSourceHash(root) {
  const md = fs.readFileSync(path.join(root, "content", "sheets", "06-checklist.md"), "utf8");
  const sheets = fs.readFileSync(path.join(root, "lib", "sheets.ts"), "utf8");
  const draft = sheets.match(/const DRAFT_0_1[^=]*=\s*\{[\s\S]*?\};/)?.[0];
  const meta = sheets.match(/const checklistMeta[^\n]*\n/)?.[0];
  if (!draft || !meta) throw new Error("checklist-hash: release data not found in lib/sheets.ts");
  return crypto
    .createHash("sha256")
    .update(md.replace(/\r\n/g, "\n"))
    .update("\0")
    .update(`${draft}\n${meta}`.replace(/\r\n/g, "\n"))
    .digest("hex");
}
