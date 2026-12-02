// Server-only (imports lib/sheets, which reads from disk at build time).
//
// Ties the posters to the Clinical Protocol Library and checks, at build
// time, that every link resolves: a renamed sheet heading, a removed protocol,
// a stage anchor that does not exist or a mistyped topic fails the build
// instead of shipping a broken QR destination.
import { topics, topicPath, type Topic } from "@/content/topics.mjs";
import { posters } from "@/content/posters";
import { instructionTasks } from "@/content/instructions";
import { clinicalProtocols as protocolRegistry, legacyProtocols } from "@/content/protocol-library.mjs";
import { getProtocolBySlug, protocols as legacyLibrary } from "@/data/protocols";
import { clinicalProtocols, getClinicalProtocol, protocolAnchors } from "@/lib/clinical-protocols";
import { getProcedure } from "@/lib/sheets";

export { topicPath };

const OTHER_LIVE_PATHS = new Set(["/ssi-definitions/surveillance"]);

/** Approved external resources (Dr Verwilghen's hand hygiene resources). */
const APPROVED_EXTERNAL = ["https://veterinaryhandhygiene.org/"];

/** True for an absolute link to an approved external resource. */
export function isExternal(href: string) {
  return APPROVED_EXTERNAL.some((prefix) => href.startsWith(prefix));
}

/** The revised protocol slug an href points at, or null (legacy archive links excluded). */
function protocolOf(href: string): string | null {
  const m = href.split("#")[0].match(/^\/protocols\/([^/]+)$/);
  return m ? m[1] : null;
}

function assertHref(owner: string, href: string) {
  if (/^https?:/.test(href)) {
    if (!isExternal(href)) throw new Error(`${owner}: external link is not an approved resource: ${href}`);
    return;
  }
  const [path, anchor] = href.split("#");
  const sheet = path.match(/^\/procedures\/(.+)$/);
  if (sheet) {
    const p = getProcedure(sheet[1]);
    if (!p) throw new Error(`${owner}: unknown sheet in ${href}`);
    if (anchor && !p.sections.some((s) => s.id === anchor)) {
      throw new Error(`${owner}: unknown section in ${href}`);
    }
    return;
  }
  const legacy = path.match(/^\/protocols\/legacy\/(.+)$/);
  if (legacy) {
    if (!getProtocolBySlug(legacy[1]) || anchor) throw new Error(`${owner}: unknown legacy protocol link ${href}`);
    return;
  }
  const slug = protocolOf(href);
  if (slug) {
    const p = getClinicalProtocol(slug);
    if (!p) throw new Error(`${owner}: unknown protocol in ${href}`);
    if (anchor && !protocolAnchors(p).has(anchor)) throw new Error(`${owner}: unknown anchor in ${href}`);
    return;
  }
  if (!OTHER_LIVE_PATHS.has(path)) throw new Error(`${owner}: destination is not a known route: ${href}`);
}

/** Legacy (archived) protocol slugs, kept as internal mapping records. */
function assertProtocols(owner: string, slugs: string[]) {
  for (const s of slugs) {
    if (!getProtocolBySlug(s)) throw new Error(`${owner}: unknown legacy protocol "${s}"`);
  }
}

export const topicBySlug: Record<string, Topic> = Object.fromEntries(topics.map((t) => [t.slug, t]));

function validate() {
  for (const t of topics) {
    const owner = `topic ${t.slug}`;
    assertHref(owner, t.href);
    if (t.sheet) assertHref(owner, t.sheet);
    assertProtocols(owner, t.protocols);
    if (t.status !== "direct" && !t.note) throw new Error(`${owner}: a ${t.status} topic needs a note`);
    // A gap has no protocol; everything else must lead to a revised protocol.
    if ((t.status === "gap") === Boolean(protocolOf(t.href))) {
      throw new Error(`${owner}: ${t.status} topics ${t.status === "gap" ? "must not" : "must"} lead to a protocol`);
    }
  }
  const used = new Set<string>();
  const activityIds = new Map<string, Set<string>>();
  for (const p of posters) {
    if (p.status === "approved" && !p.approval) throw new Error(`poster ${p.slug}: approved without an approval record`);
    if (p.status === "draft" && p.approval) throw new Error(`poster ${p.slug}: approval record set but status is draft`);
    const ids = new Set<string>();
    for (const a of p.activities) {
      if (ids.has(a.id)) throw new Error(`poster ${p.slug}: duplicate activity id "${a.id}"`);
      ids.add(a.id);
      if (!a.topic) continue;
      if (!topicBySlug[a.topic]) throw new Error(`poster ${p.slug}: unknown topic "${a.topic}"`);
      used.add(a.topic);
    }
    for (const a of p.additional ?? []) {
      const owner = `poster ${p.slug} additional ${a.id}`;
      if (ids.has(a.id)) throw new Error(`poster ${p.slug}: duplicate activity id "${a.id}"`);
      ids.add(a.id);
      const protocol = getClinicalProtocol(a.protocol);
      if (!protocol) throw new Error(`${owner}: unknown protocol "${a.protocol}"`);
      if (protocol.criticalControlPoints.length === 0) {
        throw new Error(`${owner}: protocol has no critical control points to show`);
      }
      if (a.sheet) assertHref(owner, a.sheet);
    }
    activityIds.set(p.slug, ids);
  }
  for (const t of topics) {
    if (used.has(t.slug) === Boolean(t.offPoster)) {
      throw new Error(`topic ${t.slug}: ${t.offPoster ? "marked offPoster but used on a poster" : "not used on any poster"}`);
    }
  }
  for (const task of instructionTasks) {
    const owner = `instruction ${task.slug}`;
    assertProtocols(owner, task.protocols);
    if (task.source.kind === "protocol") {
      assertProtocols(owner, [task.source.slug]);
    } else {
      for (const id of task.source.sections) assertHref(owner, `/procedures/${task.source.slug}#${id}`);
    }
    if (task.reachedFrom.length === 0) throw new Error(`${owner}: not reachable from any poster`);
    for (const r of task.reachedFrom) {
      if (!activityIds.get(r.poster)?.has(r.activity)) {
        throw new Error(`${owner}: unknown poster activity ${r.poster}#${r.activity}`);
      }
    }
  }
  // Every revised protocol is reached from at least one clinical activity.
  for (const p of clinicalProtocols) {
    if (protocolPosters(p.slug).length === 0) throw new Error(`protocol ${p.slug} is not linked from any poster activity`);
    for (const r of p.externalResources ?? []) assertHref(`protocol ${p.slug}`, r.href);
  }
  // The legacy map covers exactly the 47 archived protocols, and its stage
  // anchors exist on the revised protocols.
  const mapped = new Set(Object.keys(legacyProtocols));
  for (const p of legacyLibrary) {
    if (!mapped.delete(p.slug)) throw new Error(`legacy protocol ${p.slug} has no entry in content/protocol-library.mjs`);
  }
  if (mapped.size) throw new Error(`legacy map lists unknown protocols: ${Array.from(mapped).join(", ")}`);
  for (const [slug, e] of Object.entries(legacyProtocols)) {
    if (e.replacement) assertHref(`legacy ${slug}`, `/protocols/${e.replacement}${e.anchor ? `#${e.anchor}` : ""}`);
  }
  if (protocolRegistry.length !== clinicalProtocols.length) throw new Error("protocol registry and parsed protocols differ");
}
validate();

export type UsedIn = { label: string; href: string };

/** Poster activities whose View Protocol link leads to this protocol. */
export function usedIn(protocolSlug: string): UsedIn[] {
  const out: UsedIn[] = [];
  for (const p of posters) {
    for (const a of p.activities) {
      const t = a.topic ? topicBySlug[a.topic] : undefined;
      if (t && protocolOf(t.href) === protocolSlug) {
        out.push({ label: `Poster ${p.number} · ${a.heading}`, href: `/posters/${p.slug}#${a.id}` });
      }
    }
    for (const a of p.additional ?? []) {
      if (a.protocol === protocolSlug) {
        out.push({ label: `Poster ${p.number} · ${a.heading}`, href: `/posters/${p.slug}#${a.id}` });
      }
    }
  }
  return out;
}

/**
 * The newer draft procedure-sheet sections that correspond to a protocol,
 * for the protocol page sidebar (decision 1). Derived from the same mapping
 * as the View Protocol links, so there is one source for both.
 */
export function sheetLinks(protocolSlug: string): { href: string; label: string }[] {
  const hrefs = new Set<string>();
  for (const p of posters) {
    for (const a of p.activities) {
      const t = a.topic ? topicBySlug[a.topic] : undefined;
      if (t?.sheet && protocolOf(t.href) === protocolSlug) hrefs.add(t.sheet);
    }
    for (const a of p.additional ?? []) {
      if (a.sheet && a.protocol === protocolSlug) hrefs.add(a.sheet);
    }
  }
  return Array.from(hrefs, (href) => ({ href, label: destinationLabel(href) }));
}

/** The check-marked actions of an additional activity: its protocol's Critical Control Points. */
export function protocolControlPoints(protocolSlug: string): string[] {
  return getClinicalProtocol(protocolSlug)!.criticalControlPoints;
}

/** Poster slugs, in poster order, with an activity that leads to this protocol. */
export function protocolPosters(protocolSlug: string): string[] {
  return posters
    .filter(
      (p) =>
        p.activities.some((a) => {
          const t = a.topic ? topicBySlug[a.topic] : undefined;
          return Boolean(t && protocolOf(t.href) === protocolSlug);
        }) || (p.additional ?? []).some((a) => a.protocol === protocolSlug),
    )
    .map((p) => p.slug);
}

/** Human label for where a link leads. */
export function destinationLabel(href: string) {
  if (isExternal(href)) return `${new URL(href).host} (external)`;
  const [path, anchor] = href.split("#");
  const sheet = path.match(/^\/procedures\/(.+)$/);
  if (sheet) {
    const p = getProcedure(sheet[1])!;
    const s = anchor ? p.sections.find((x) => x.id === anchor) : undefined;
    return s ? `${p.title}: ${s.heading}` : p.title;
  }
  const legacy = path.match(/^\/protocols\/legacy\/(.+)$/);
  if (legacy) return `${getProtocolBySlug(legacy[1])!.title} (legacy archive)`;
  const slug = protocolOf(href);
  if (slug) {
    const p = getClinicalProtocol(slug)!;
    const stage = anchor ? p.stages.find((s) => s.id === anchor) : undefined;
    return stage ? `${p.title}: ${stage.heading}` : p.title;
  }
  if (path === "/ssi-definitions/surveillance") return "SSI Surveillance";
  return path;
}
