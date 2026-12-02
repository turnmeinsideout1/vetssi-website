// Renders the Surgical Safety Checklist download from the /checklist print view
// and records a hash of its source, so the PDF can never silently drift from
// content/sheets/06-checklist.md (lib/catalog.ts checks the hash at build time).
//
// Usage: start `npm run dev` (a production build refuses to run while the PDF
// is stale, which is exactly when it needs re-rendering), then
//   npm run checklist-pdf [-- http://localhost:3000]
// Check the result: it must be one page with no development overlay.
// Needs a local Chrome or Edge (set CHROME_PATH to override). Run it, and commit
// the result, whenever the checklist or its release metadata changes.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BASE = process.argv[2] ?? "http://localhost:3000";
const OUT = path.join(ROOT, "public", "downloads", "vetssi-surgical-safety-checklist-DRAFT.pdf");
const MANIFEST = path.join(ROOT, "public", "downloads", "checklist-pdf.json");

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const browser = candidates.find((p) => fs.existsSync(p));
if (!browser) throw new Error("No Chrome or Edge found; set CHROME_PATH.");

execFileSync(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--print-to-pdf=${OUT}`,
    "--virtual-time-budget=5000",
    `${BASE}/checklist`,
  ],
  { stdio: "inherit" },
);

const pdf = fs.readFileSync(OUT);
if (pdf.subarray(0, 5).toString() !== "%PDF-") throw new Error("Browser did not produce a PDF.");
const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length;

const sourceHash = (await import("./checklist-hash.mjs")).checklistSourceHash(ROOT);
fs.writeFileSync(
  MANIFEST,
  JSON.stringify({ sourceHash, pages, renderedFrom: "/checklist" }, null, 2) + "\n",
);
console.log(`Checklist PDF: ${path.relative(ROOT, OUT)} (${pages} page${pages === 1 ? "" : "s"})`);
if (pages !== 1) console.warn("Warning: the checklist is expected to print on one page.");
