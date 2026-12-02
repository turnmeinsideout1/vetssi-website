// Server-only: reads from disk at build time. Client components receive parsed
// data as props and must never import this module.
import fs from "node:fs";
import path from "node:path";
import { clinicalProtocols as registry, V2_DIR, type ClinicalProtocolEntry } from "@/content/protocol-library.mjs";

/**
 * The 22 revised clinical protocols, parsed from docs/VetSSI-Protocols-V2/*.md.
 *
 * The Markdown files are the authoritative source: the wording, order and
 * references are rendered as supplied. Only the public part is parsed. Each
 * file ends with a `---` rule followed by "Internal handoff notes — not for
 * publication"; nothing after that rule is read into the site.
 *
 * The parser is strict, like lib/sheets.ts: a heading out of order, an
 * unexpected construct or internal-looking text in the public part fails the
 * build rather than being dropped or rendered wrongly.
 */

// Literal path segments: Next's output file tracing cannot resolve an imported
// constant here and would then bundle the whole project into the server function.
const DIR = path.join(process.cwd(), "docs", "VetSSI-Protocols-V2");
if (path.relative(process.cwd(), DIR).split(path.sep).join("/") !== V2_DIR) {
  throw new Error(`lib/clinical-protocols.ts reads ${DIR}, but the registry says ${V2_DIR}`);
}

/** The agreed seven-section structure, in order. */
export const SECTIONS = [
  { id: "clinical-objective", heading: "Clinical Objective" },
  { id: "why-this-matters", heading: "Why This Matters" },
  { id: "critical-control-points", heading: "Critical Control Points" },
  { id: "steps", heading: "Step-by-Step Protocol" },
  { id: "key-pitfalls", heading: "Key Pitfalls" },
  { id: "what-actually-matters", heading: "What Actually Matters" },
  { id: "supporting-evidence", heading: "Supporting Evidence" },
] as const;
type SectionId = (typeof SECTIONS)[number]["id"];

const INTERNAL_HEADING = "## Internal handoff notes — not for publication";

const META_FIELDS = [
  ["version", "Version"],
  ["date", "Date"],
  ["status", "Status"],
  ["phase", "Phase"],
  ["location", "Location"],
  ["personnel", "Responsible personnel"],
  ["activities", "Associated poster activities"],
] as const;
type MetaKey = (typeof META_FIELDS)[number][0];

// ─── Parsed shapes ──────────────────────────────────────────────────────────

/** Inline text: plain runs, *emphasis*, **strong** and links (Markdown or bare https URLs). */
export type Inline =
  | { kind: "text"; text: string }
  | { kind: "em"; text: string }
  | { kind: "strong"; text: string }
  | { kind: "link"; text: string; href: string };

export type Block =
  | { kind: "paragraph"; text: Inline[] }
  | { kind: "bullets"; items: Inline[][] }
  | { kind: "steps"; items: Inline[][] }
  | { kind: "table"; head: Inline[][]; rows: Inline[][][] };

export type Stage = {
  /** Anchor id, e.g. "stage-1". */
  id: string;
  /** Verbatim heading, e.g. "Stage 1 — Clean". */
  heading: string;
  blocks: Block[];
};

export type ClinicalProtocol = Omit<ClinicalProtocolEntry, "legacyAnchors"> & {
  title: string;
  meta: Record<MetaKey, string>;
  /** Legacy anchor id -> stage id it now lands on. */
  legacyAnchors: Record<string, string>;
  clinicalObjective: Block[];
  whyThisMatters: Block[];
  /** Plain text (no inline markup), also shown as the key points of additional poster activities. */
  criticalControlPoints: string[];
  stages: Stage[];
  pitfalls: Block[];
  whatActuallyMatters: Block[];
  supportingEvidence: Block[];
};

// ─── Parsing ────────────────────────────────────────────────────────────────

function fail(file: string, lineNo: number, message: string): never {
  throw new Error(`${V2_DIR}/${file}:${lineNo}: ${message}`);
}

type Line = { text: string; no: number; gap: boolean };

/** The public lines (everything before the internal-notes rule), non-blank. */
function readPublicLines(file: string): Line[] {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8").replace(/\r\n/g, "\n").split("\n");
  const rule = raw.findIndex((l) => l.trim() === "---");
  if (rule < 0) fail(file, raw.length, "missing the '---' rule before the internal notes");
  const next = raw.slice(rule + 1).find((l) => l.trim() !== "");
  if (next?.trim() !== INTERNAL_HEADING) fail(file, rule + 1, `'---' must be followed by "${INTERNAL_HEADING}"`);

  const out: Line[] = [];
  let gap = false;
  raw.slice(0, rule).forEach((line, i) => {
    if (line.trim() === "") {
      gap = true;
      return;
    }
    if (/^\s/.test(line)) fail(file, i + 1, "indented lines (nested or wrapped markdown) are not supported");
    const text = line.trimEnd();
    // Internal notes must never leak into the public part.
    // A heuristic backstop; the real boundary is the '---' rule above.
    if (/not for publication|handoff|\bCR-\d|`|\bTODO\b|\bFIXME\b|internal note/i.test(text)) {
      fail(file, i + 1, `internal-looking text: "${text}"`);
    }
    if (/^(>|<|\+ |\* |===|___|\*\*\*)/.test(text) || /<[a-z/]/i.test(text)) {
      fail(file, i + 1, `unsupported markdown: "${text}"`);
    }
    out.push({ text, no: i + 1, gap });
    gap = false;
  });
  return out;
}

// A URL may contain balanced parentheses (common in DOIs, e.g. S0195-6701(05)00123-4).
const URL_BODY = String.raw`https?:\/\/(?:[^\s()|]|\([^\s()|]*\))+`;

/** Inline markdown -> runs. Anything it does not recognise fails the build. */
function parseInline(file: string, no: number, src: string): Inline[] {
  const out: Inline[] = [];
  let rest = src;
  /** Text inside a run must not contain further markup: it would show literally. */
  const plain = (text: string) => {
    if (/\*|\]\(|\[[^\]]*\]|https?:\/\//.test(text)) fail(file, no, `unparsed or nested inline markdown: "${src}"`);
    return text;
  };
  const push = (text: string) => {
    if (!text) return;
    plain(text);
    const last = out.at(-1);
    if (last?.kind === "text") last.text += text;
    else out.push({ kind: "text", text });
  };
  // Emphasis must hug its text (`*word*`, not `2 * 3`), as in Markdown.
  const pattern = new RegExp(
    String.raw`\*\*(\S(?:[^*]*\S)?)\*\*|\*(\S(?:[^*]*\S)?)\*|\[([^\]]+)\]\((${URL_BODY})\)|(${URL_BODY})`,
  );
  while (rest) {
    const m = rest.match(pattern);
    if (!m || m.index === undefined) {
      push(rest);
      break;
    }
    push(rest.slice(0, m.index));
    if (m[1] !== undefined) out.push({ kind: "strong", text: plain(m[1]) });
    else if (m[2] !== undefined) out.push({ kind: "em", text: plain(m[2]) });
    else if (m[3] !== undefined) out.push({ kind: "link", text: plain(m[3]), href: m[4] });
    else {
      // A bare URL; trailing sentence punctuation is not part of it.
      const url = m[5].replace(/[.,;:!?'"\]]+$/, "");
      out.push({ kind: "link", text: url, href: url });
      push(m[5].slice(url.length));
    }
    rest = rest.slice(m.index + m[0].length);
  }
  return out;
}

export function plainText(runs: Inline[]) {
  return runs.map((r) => r.text).join("");
}

function tableCells(text: string) {
  if (!text.startsWith("|") || !text.endsWith("|")) return null;
  return text.slice(1, -1).split("|").map((c) => c.trim());
}

/** Lines of one section (or stage) -> blocks. */
function parseBlocks(file: string, lines: Line[]): Block[] {
  const blocks: Block[] = [];
  for (let i = 0; i < lines.length; i++) {
    const { text, no, gap } = lines[i];
    const prev = gap ? undefined : blocks.at(-1);

    const cells = tableCells(text);
    if (cells) {
      if (prev?.kind === "table") {
        if (cells.length !== prev.head.length) fail(file, no, "table row has the wrong number of cells");
        prev.rows.push(cells.map((c) => parseInline(file, no, c)));
        continue;
      }
      const sep = tableCells(lines[i + 1]?.text ?? "");
      if (!sep || !sep.every((c) => /^:?-{3,}:?$/.test(c)) || sep.length !== cells.length) {
        fail(file, no, "a table needs a header row followed by a '|---|' separator row");
      }
      blocks.push({ kind: "table", head: cells.map((c) => parseInline(file, no, c)), rows: [] });
      i++;
      continue;
    }

    const step = text.match(/^(\d+)\.\s+(.*)$/);
    const kind = text.startsWith("- ") ? "bullets" : step ? "steps" : "paragraph";
    if (prev && prev.kind !== "paragraph" && prev.kind !== kind) {
      fail(file, no, "a list, table and other text must be separated by a blank line");
    }
    if (kind === "bullets") {
      const item = parseInline(file, no, text.slice(2).trim());
      if (prev?.kind === "bullets") prev.items.push(item);
      else blocks.push({ kind: "bullets", items: [item] });
    } else if (step) {
      const target = prev?.kind === "steps" ? prev : undefined;
      const expected = (target?.items.length ?? 0) + 1;
      if (Number(step[1]) !== expected) fail(file, no, `step numbered ${step[1]}, expected ${expected}`);
      const item = parseInline(file, no, step[2]);
      if (target) target.items.push(item);
      else blocks.push({ kind: "steps", items: [item] });
    } else {
      if (prev?.kind === "paragraph") fail(file, no, "wrapped paragraph lines are not supported");
      blocks.push({ kind: "paragraph", text: parseInline(file, no, text) });
    }
  }
  return blocks;
}

function parseProtocol(entry: ClinicalProtocolEntry): ClinicalProtocol {
  const { file } = entry;
  const lines = readPublicLines(file);

  // Title: "# Protocol NN — Title"
  const title = lines[0]?.text.match(/^# Protocol (\d{2}) — (.+)$/);
  if (!title) fail(file, lines[0]?.no ?? 1, "expected '# Protocol NN — Title'");
  if (title[1] !== entry.number) fail(file, lines[0].no, `numbered ${title[1]}, registry says ${entry.number}`);

  // Metadata: "**Field:** value", in the agreed order.
  const meta = {} as Record<MetaKey, string>;
  let i = 1;
  for (const [key, label] of META_FIELDS) {
    const line = lines[i];
    const m = line?.text.match(/^\*\*([^*]+):\*\* (.+)$/);
    if (!m || m[1] !== label) fail(file, line?.no ?? 0, `expected '**${label}:** …'`);
    meta[key] = m[2].trim();
    i++;
  }

  // The seven sections, exactly and in order.
  const bodies = new Map<SectionId, Line[]>();
  let current: SectionId | null = null;
  for (const line of lines.slice(i)) {
    if (line.text.startsWith("## ")) {
      const expected = SECTIONS[bodies.size];
      if (!expected || line.text !== `## ${expected.heading}`) {
        fail(file, line.no, `expected "## ${expected?.heading ?? "(no more sections)"}"`);
      }
      current = expected.id;
      bodies.set(current, []);
      continue;
    }
    if (!current) fail(file, line.no, "content before the first section");
    if (line.text.startsWith("#") && !(current === "steps" && line.text.startsWith("### "))) {
      fail(file, line.no, "unexpected heading");
    }
    bodies.get(current)!.push(line);
  }
  if (bodies.size !== SECTIONS.length) fail(file, 0, `found ${bodies.size} of the ${SECTIONS.length} sections`);
  for (const [id, body] of Array.from(bodies)) {
    if (body.length === 0) fail(file, 0, `section "${id}" is empty`);
  }

  // Step-by-Step Protocol: "### Stage N — Name" sub-sections, numbered from 1.
  const stageLines: { id: string; heading: string; lines: Line[] }[] = [];
  for (const line of bodies.get("steps")!) {
    const h = line.text.match(/^### (Stage (\d+) — .+)$/);
    if (h) {
      if (Number(h[2]) !== stageLines.length + 1) fail(file, line.no, `stage ${h[2]} out of sequence`);
      stageLines.push({ id: `stage-${h[2]}`, heading: h[1], lines: [] });
      continue;
    }
    if (line.text.startsWith("#")) fail(file, line.no, "expected '### Stage N — Name'");
    if (stageLines.length === 0) fail(file, line.no, "steps must be grouped under '### Stage N — Name'");
    stageLines.at(-1)!.lines.push(line);
  }
  const stages: Stage[] = stageLines.map((s) => {
    if (s.lines.length === 0) fail(file, 0, `${s.heading} is empty`);
    return { id: s.id, heading: s.heading, blocks: parseBlocks(file, s.lines) };
  });

  const section = (id: SectionId) => parseBlocks(file, bodies.get(id)!);
  const listOnly = (id: SectionId) => {
    const blocks = section(id);
    if (blocks.length !== 1 || blocks[0].kind !== "bullets") fail(file, 0, `"${id}" must be one bulleted list`);
    return blocks;
  };

  const ccp = listOnly("critical-control-points")[0] as Extract<Block, { kind: "bullets" }>;
  const criticalControlPoints = ccp.items.map((runs) => {
    if (runs.some((r) => r.kind !== "text")) fail(file, 0, "critical control points must be plain text");
    return plainText(runs);
  });

  const legacyAnchors = entry.legacyAnchors ?? {};
  for (const [from, to] of Object.entries(legacyAnchors)) {
    if (!stages.some((s) => s.id === to)) fail(file, 0, `legacy anchor ${from} -> unknown ${to}`);
    if (SECTIONS.some((s) => s.id === from) || /^stage-/.test(from)) fail(file, 0, `legacy anchor ${from} clashes`);
  }

  return {
    ...entry,
    legacyAnchors,
    title: title[2].trim(),
    meta,
    clinicalObjective: section("clinical-objective"),
    whyThisMatters: section("why-this-matters"),
    criticalControlPoints,
    stages,
    pitfalls: listOnly("key-pitfalls"),
    whatActuallyMatters: section("what-actually-matters"),
    supportingEvidence: section("supporting-evidence"),
  };
}

// ─── Exports (parsed once, at module load: build time) ───────────────────────

export const clinicalProtocols: ClinicalProtocol[] = registry.map(parseProtocol);

{
  const slugs = new Set<string>();
  for (const p of clinicalProtocols) {
    if (slugs.has(p.slug)) throw new Error(`Duplicate clinical protocol slug: ${p.slug}`);
    slugs.add(p.slug);
  }
  const files = fs.readdirSync(DIR).filter((f) => /^\d{2}-.+\.md$/.test(f));
  const missing = files.filter((f) => !registry.some((e) => e.file === f));
  if (missing.length) throw new Error(`Protocol files not in the registry: ${missing.join(", ")}`);
}

export function getClinicalProtocol(slug: string) {
  return clinicalProtocols.find((p) => p.slug === slug);
}

/** Valid in-page anchors: the seven sections, the stages and any legacy aliases. */
export function protocolAnchors(p: ClinicalProtocol): Set<string> {
  return new Set([...SECTIONS.map((s) => s.id), ...p.stages.map((s) => s.id), ...Object.keys(p.legacyAnchors)]);
}

/** The clinical objective's first paragraph (one sentence in every current protocol), for cards and metadata. */
export function summary(p: ClinicalProtocol) {
  const first = p.clinicalObjective[0];
  return first?.kind === "paragraph" ? plainText(first.text) : p.title;
}
