// Server-only: reads from disk at build time. Client components receive the
// parsed data as props and must never import this module.
import fs from "node:fs";
import path from "node:path";
import { retiredProtocolMap } from "@/content/redirects.mjs";
import { pathwayRef, protocolRef, roleRef } from "@/data/ssi-definitions";

/**
 * The five procedure sheets and the surgical safety checklist.
 *
 * The clinical text lives in content/sheets/*.md, exactly as supplied for
 * clinical review. This module parses it at build time; nothing here rewrites
 * or reinterprets it. Release metadata (revision, review status, approval)
 * lives in the registry below, one entry per sheet, so approval is tracked per
 * sheet and per revision.
 *
 * The parser is deliberately strict: an unexpected line fails the build rather
 * than being silently dropped or rendered wrongly.
 */

const SHEETS_DIR = path.join(process.cwd(), "content", "sheets");

// ─── Release metadata ───────────────────────────────────────────────────────

export type ReviewStatus = "draft" | "approved";

export type Approval = {
  /** Who gave explicit clinical approval for this revision. */
  approvedBy: string;
  /** ISO date of the approval. */
  date: string;
};

/**
 * An approved figure or video. Leave `media` empty until an asset and its use
 * permission are confirmed; empty slots are never rendered.
 */
export type MediaAsset = {
  src: string;
  alt: string;
  caption: string;
  credit: string;
};

type Release = {
  revision: string;
  revisionDate: string;
  status: ReviewStatus;
  /** Must stay null until explicit approval of this revision. */
  approval: Approval | null;
};

type ProcedureMeta = Release & {
  number: string;
  slug: string;
  file: string;
  media: MediaAsset[];
};

const DRAFT_0_1: Release = {
  revision: "0.1",
  revisionDate: "2026-11-29",
  status: "draft",
  approval: null,
};

const procedureRegistry: ProcedureMeta[] = [
  { number: "01", slug: "instrument-cleaning-sterilization", file: "01-instruments.md", media: [], ...DRAFT_0_1 },
  { number: "02", slug: "patient-preparation", file: "02-patient.md", media: [], ...DRAFT_0_1 },
  { number: "03", slug: "surgical-team-preparation", file: "03-team.md", media: [], ...DRAFT_0_1 },
  { number: "04", slug: "intraoperative-measures", file: "04-intraoperative.md", media: [], ...DRAFT_0_1 },
  { number: "05", slug: "postoperative-measures", file: "05-postoperative.md", media: [], ...DRAFT_0_1 },
];

const checklistMeta = { number: "06", file: "06-checklist.md", ...DRAFT_0_1 };

/** The checklist must keep this exact shape (21 checks across three stages). */
const EXPECTED_CHECKLIST_SHAPE = [7, 8, 6];

// ─── Parsed shapes ──────────────────────────────────────────────────────────

export type Block =
  | { kind: "bullets"; items: string[] }
  | { kind: "steps"; items: string[] }
  | { kind: "paragraph"; text: string };

export type Section = { id: string; heading: string; blocks: Block[] };

export type ProcedureSheet = ProcedureMeta & {
  title: string;
  /** The status phrase from the source, e.g. "Draft for clinical review". */
  statusLine: string;
  /** Proposed responsible team, verbatim from the source. */
  team: string;
  sections: Section[];
  /** The closing "Reference: …" line, verbatim (manuscript section + attribution). */
  source: string;
};

export type ChecklistStage = {
  id: string;
  name: string;
  timing: string;
  items: { id: string; text: string }[];
};

export type Checklist = Release & {
  number: string;
  title: string;
  statusLine: string;
  /** Attribution phrase from the source header, verbatim. */
  attribution: string;
  printableFields: string[];
  stages: ChecklistStage[];
};

// ─── Parsing ────────────────────────────────────────────────────────────────

function fail(file: string, lineNo: number, message: string): never {
  throw new Error(`content/sheets/${file}:${lineNo}: ${message}`);
}

type Line = { text: string; no: number; /** preceded by a blank line */ gap: boolean };

/**
 * Non-blank lines. Leading whitespace fails the build: nested or wrapped
 * markdown would otherwise be flattened into something the source did not say.
 */
function readLines(file: string): Line[] {
  const out: Line[] = [];
  let gap = false;
  fs.readFileSync(path.join(SHEETS_DIR, file), "utf8")
    .replace(/\r\n/g, "\n")
    .split("\n")
    .forEach((raw, i) => {
      if (raw.trim() === "") {
        gap = true;
        return;
      }
      if (/^\s/.test(raw)) fail(file, i + 1, "indented lines (nested or wrapped markdown) are not supported");
      out.push({ text: raw.trimEnd(), no: i + 1, gap });
      gap = false;
    });
  return out;
}

/** Markdown constructs the renderer does not support. */
const UNSUPPORTED_PREFIX = /^(>|\+ |\* |\||---|===|\[|<)/;

/** The renderer outputs plain text, so inline markdown would show literally. */
function assertPlainText(file: string, no: number, text: string) {
  if (/[*_`]|\]\(|<[a-z]/i.test(text)) {
    fail(file, no, `inline markdown is not supported: "${text}"`);
  }
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseHeader(file: string, lines: Line[]) {
  const [titleLine, metaLine] = lines;
  if (!titleLine?.text.startsWith("# ")) fail(file, 1, "expected '# Title'");
  const parts = metaLine?.text.split(" | ") ?? [];
  if (parts.length !== 2) fail(file, metaLine?.no ?? 2, "expected 'Status | Detail'");
  const title = titleLine.text.slice(2).trim();
  [title, ...parts].forEach((t) => assertPlainText(file, titleLine.no, t));
  return { title, statusLine: parts[0], detail: parts[1] };
}

function parseProcedure(meta: ProcedureMeta): ProcedureSheet {
  const { file } = meta;
  const lines = readLines(file);
  const header = parseHeader(file, lines);
  const sections: Section[] = [];
  let source: string | null = null;

  for (const { text, no, gap } of lines.slice(2)) {
    if (source !== null) fail(file, no, "content after the Reference line");
    if (UNSUPPORTED_PREFIX.test(text)) fail(file, no, `unsupported markdown: "${text}"`);

    if (text.startsWith("## ")) {
      const heading = text.slice(3).trim();
      assertPlainText(file, no, heading);
      const id = slugify(heading);
      if (sections.some((s) => s.id === id)) fail(file, no, `duplicate section "${heading}"`);
      sections.push({ id, heading, blocks: [] });
      continue;
    }
    if (text.startsWith("Reference: ")) {
      assertPlainText(file, no, text);
      source = text;
      continue;
    }
    if (text.startsWith("#")) fail(file, no, "only '#' and '##' headings are supported");

    const section = sections.at(-1);
    if (!section) fail(file, no, "content before the first section");
    assertPlainText(file, no, text);

    // Lists continue only across directly consecutive lines; a blank line
    // starts a new block. Text running straight on from a list item (a wrapped
    // line) fails rather than being re-shaped.
    const prev = section.blocks.at(-1);
    const step = text.match(/^(\d+)\.\s+(.*)$/);
    const kind = text.startsWith("- ") ? "bullets" : step ? "steps" : "paragraph";
    if (!gap && prev && prev.kind !== "paragraph" && prev.kind !== kind) {
      fail(file, no, "a list and other text must be separated by a blank line");
    }
    const last = gap ? undefined : prev;
    if (kind === "bullets") {
      const item = text.slice(2).trim();
      if (last?.kind === "bullets") last.items.push(item);
      else section.blocks.push({ kind: "bullets", items: [item] });
    } else if (step) {
      const target = last?.kind === "steps" ? last : undefined;
      const expected = (target?.items.length ?? 0) + 1;
      // <ol> numbers from 1 without gaps, so the source must too.
      if (Number(step[1]) !== expected) fail(file, no, `step numbered ${step[1]}, expected ${expected}`);
      if (target) target.items.push(step[2]);
      else section.blocks.push({ kind: "steps", items: [step[2]] });
    } else {
      section.blocks.push({ kind: "paragraph", text });
    }
  }

  if (source === null) fail(file, lines.at(-1)?.no ?? 0, "missing 'Reference: …' line");
  if (sections.length === 0) fail(file, 3, "no sections");
  for (const s of sections) {
    if (s.blocks.length === 0) fail(file, 0, `section "${s.heading}" is empty`);
  }

  return {
    ...meta,
    title: header.title,
    statusLine: header.statusLine,
    team: header.detail,
    sections,
    source,
  };
}

function parseChecklist(): Checklist {
  const { file } = checklistMeta;
  const lines = readLines(file);
  const header = parseHeader(file, lines);
  let printableFields: string[] | null = null;
  const stages: ChecklistStage[] = [];

  for (const { text, no } of lines.slice(2)) {
    if (text.startsWith("Printable fields: ")) {
      printableFields = text
        .slice("Printable fields: ".length)
        .replace(/\.$/, "")
        .split(", ")
        .map((f) => f.trim())
        .map((f) => f.charAt(0).toUpperCase() + f.slice(1));
      continue;
    }
    if (text.startsWith("## ")) {
      const parts = text.slice(3).split(" — ");
      if (parts.length !== 2) fail(file, no, "expected '## STAGE — timing'");
      const [name, timing] = parts;
      assertPlainText(file, no, text);
      stages.push({ id: slugify(name), name: name.trim(), timing: timing.trim(), items: [] });
      continue;
    }
    const item = text.match(/^- \[ \] (.+)$/);
    if (item) {
      const stage = stages.at(-1);
      if (!stage) fail(file, no, "checklist item before the first stage");
      assertPlainText(file, no, item[1]);
      stage.items.push({ id: `${stage.id}-${stage.items.length + 1}`, text: item[1] });
      continue;
    }
    fail(file, no, `unexpected line: "${text}"`);
  }

  if (!printableFields) fail(file, 0, "missing 'Printable fields:' line");
  const shape = stages.map((s) => s.items.length);
  if (shape.join("/") !== EXPECTED_CHECKLIST_SHAPE.join("/")) {
    fail(file, 0, `expected ${EXPECTED_CHECKLIST_SHAPE.join("/")} items per stage, found ${shape.join("/")}`);
  }

  return {
    ...checklistMeta,
    title: header.title,
    statusLine: header.statusLine,
    attribution: header.detail,
    printableFields,
    stages,
  };
}

function assertRelease(name: string, r: Release) {
  if (r.status === "approved" && !r.approval) {
    throw new Error(`${name}: status "approved" requires an approval record`);
  }
  if (r.status === "draft" && r.approval) {
    throw new Error(`${name}: an approval record is set but status is still "draft"`);
  }
}

// ─── Exports (parsed once, at module load — i.e. at build time) ─────────────

export const procedures: ProcedureSheet[] = procedureRegistry.map((meta) => {
  assertRelease(meta.file, meta);
  return parseProcedure(meta);
});

assertRelease(checklistMeta.file, checklistMeta);
export const checklist: Checklist = parseChecklist();

/**
 * Every deep link into a sheet (retired-route redirects and the SSI
 * Definitions cross-links) must target an existing section, so renaming a
 * heading fails the build instead of silently breaking ~40 links.
 */
function assertDeepLinks() {
  const targets = [
    ...Object.values(retiredProtocolMap as Record<string, string>),
    ...[pathwayRef, protocolRef, roleRef].flatMap((t) => Object.values(t).map((r) => r.href)),
  ];
  for (const href of targets) {
    const m = href.match(/^\/procedures\/([^#]+)(?:#(.+))?$/);
    if (!m) continue;
    const sheet = procedures.find((p) => p.slug === m[1]);
    if (!sheet) throw new Error(`Deep link to unknown sheet: ${href}`);
    if (m[2] && !sheet.sections.some((s) => s.id === m[2])) {
      throw new Error(`Deep link to unknown section: ${href}`);
    }
  }
}
assertDeepLinks();

export function getProcedure(slug: string) {
  return procedures.find((p) => p.slug === slug);
}

export function formatRevisionDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function statusLabel(status: ReviewStatus) {
  return status === "approved" ? "Clinically approved" : "Draft — pending clinical approval";
}

// ─── Reviewer notes (preview only) ──────────────────────────────────────────

export type ReviewNotes = {
  intro: string[];
  rows: { sheet: string; question: string }[];
  closing: string[];
};

/**
 * content/sheets/clinical-review.md: reviewer questions for the preview. These
 * are not clinical instructions and are only rendered on the preview-only
 * /review page.
 */
export function getReviewNotes(): ReviewNotes {
  const file = "clinical-review.md";
  const lines = readLines(file).slice(1); // drop the '#' title
  const notes: ReviewNotes = { intro: [], rows: [], closing: [] };
  let seenTable = false;
  for (const { text, no } of lines) {
    if (text.startsWith("|")) {
      seenTable = true;
      const cells = text.split("|").slice(1, -1).map((c) => c.trim());
      if (cells.length !== 2) fail(file, no, "expected a two-column table row");
      if (cells[0] === "Sheet" || /^:?-+:?$/.test(cells[0])) continue;
      const known = [...procedures.map((p) => p.number), checklist.number];
      if (!known.includes(cells[0])) fail(file, no, `unknown sheet "${cells[0]}"`);
      if (notes.rows.some((r) => r.sheet === cells[0])) fail(file, no, `duplicate row for sheet ${cells[0]}`);
      notes.rows.push({ sheet: cells[0], question: cells[1] });
    } else {
      (seenTable ? notes.closing : notes.intro).push(text);
    }
  }
  return notes;
}
