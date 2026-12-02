// Server-only (imports lib/sheets, which reads from disk at build time).
//
// Ties the three implementation spheres to the shared foundation and checks,
// at build time, that every link between them resolves: a renamed sheet
// heading, a removed protocol or a mistyped topic fails the build instead of
// shipping a broken QR destination.
import { topics, topicPath, type Topic } from "@/content/topics.mjs";
import { posters } from "@/content/posters";
import { instructionTasks } from "@/content/instructions";
import { getProtocolBySlug } from "@/data/protocols";
import { getProcedure } from "@/lib/sheets";

export { topicPath };

const OTHER_LIVE_PATHS = new Set(["/ssi-definitions/surveillance"]);

function assertHref(owner: string, href: string) {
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
  const protocol = path.match(/^\/protocols\/(.+)$/);
  if (protocol) {
    if (!getProtocolBySlug(protocol[1])) throw new Error(`${owner}: unknown protocol in ${href}`);
    return;
  }
  if (!OTHER_LIVE_PATHS.has(path)) throw new Error(`${owner}: destination is not a known route: ${href}`);
}

function assertProtocols(owner: string, slugs: string[]) {
  for (const s of slugs) {
    if (!getProtocolBySlug(s)) throw new Error(`${owner}: unknown protocol "${s}"`);
  }
}

export const topicBySlug: Record<string, Topic> = Object.fromEntries(topics.map((t) => [t.slug, t]));

function validate() {
  for (const t of topics) {
    assertHref(`topic ${t.slug}`, t.href);
    assertProtocols(`topic ${t.slug}`, t.protocols);
    if (t.status !== "direct" && !t.note) throw new Error(`topic ${t.slug}: a ${t.status} topic needs a note`);
  }
  const used = new Set<string>();
  for (const p of posters) {
    if (p.status === "approved" && !p.approval) throw new Error(`poster ${p.slug}: approved without an approval record`);
    if (p.status === "draft" && p.approval) throw new Error(`poster ${p.slug}: approval record set but status is draft`);
    for (const a of p.activities) {
      if (!a.topic) continue;
      if (!topicBySlug[a.topic]) throw new Error(`poster ${p.slug}: unknown topic "${a.topic}"`);
      used.add(a.topic);
    }
  }
  for (const t of topics) {
    if (!used.has(t.slug)) throw new Error(`topic ${t.slug} is not used on any poster`);
  }
  for (const task of instructionTasks) {
    const owner = `instruction ${task.slug}`;
    assertProtocols(owner, task.protocols);
    if (task.source.kind === "protocol") {
      assertProtocols(owner, [task.source.slug]);
    } else {
      for (const id of task.source.sections) assertHref(owner, `/procedures/${task.source.slug}#${id}`);
    }
    if (task.status === "in-development" && !task.note) throw new Error(`${owner}: needs a note`);
  }
}
validate();

export type UsedIn = { label: string; href: string; kind: "poster" | "instruction" };

/** Posters and instructions that link to a protocol, for its "Used in" block. */
export function usedIn(protocolSlug: string): UsedIn[] {
  const out: UsedIn[] = [];
  for (const p of posters) {
    const activities = p.activities.filter((a) => a.topic && topicBySlug[a.topic].protocols.includes(protocolSlug));
    for (const a of activities) {
      out.push({ kind: "poster", label: `Poster ${p.number} · ${a.heading}`, href: `/posters/${p.slug}#${a.id}` });
    }
  }
  for (const task of instructionTasks) {
    if (task.protocols.includes(protocolSlug)) {
      out.push({ kind: "instruction", label: task.title, href: `/instructions#${task.slug}` });
    }
  }
  return out;
}

export function protocolLinks(slugs: string[]) {
  return slugs.map((s) => {
    const p = getProtocolBySlug(s)!;
    return { slug: s, title: p.title, href: `/protocols/${s}` };
  });
}

/** Human label for where a topic currently leads. */
export function destinationLabel(href: string) {
  const [path, anchor] = href.split("#");
  const sheet = path.match(/^\/procedures\/(.+)$/);
  if (sheet) {
    const p = getProcedure(sheet[1])!;
    const s = anchor ? p.sections.find((x) => x.id === anchor) : undefined;
    return s ? `${p.title}: ${s.heading}` : p.title;
  }
  if (path === "/ssi-definitions/surveillance") return "SSI Surveillance";
  return path;
}

