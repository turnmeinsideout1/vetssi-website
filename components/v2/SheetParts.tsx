import type { Block, MediaAsset, ReviewStatus } from "@/lib/sheets";
import { formatRevisionDate, statusLabel } from "@/lib/sheets";

/**
 * Draft banner for a procedure sheet or the checklist. Prints with the page:
 * a printed draft must say it is a draft.
 */
export function SheetDraftBanner({
  status,
  statusLine,
}: {
  status: ReviewStatus;
  statusLine: string;
}) {
  if (status === "approved") return null;
  return (
    <p
      role="note"
      className="sheet-draft-banner flex items-start gap-2 text-sm border border-[#E2C596] bg-[#FAF0E2] text-[#6B4A12] px-4 py-3"
    >
      <span aria-hidden="true" className="font-semibold leading-tight">
        !
      </span>
      <span>
        <strong className="font-semibold">{statusLine}.</strong> Pending
        clinical approval. This content is provisional and should not be treated
        as a finalized clinical procedure.
      </span>
    </p>
  );
}

/** Revision, review status and (when given) the proposed responsible team. */
export function ReleaseMeta({
  team,
  revision,
  revisionDate,
  status,
  approval,
}: {
  team?: string;
  revision: string;
  revisionDate: string;
  status: ReviewStatus;
  approval: { approvedBy: string; date: string } | null;
}) {
  const rows: [string, string][] = [];
  if (team) rows.push(["Responsible team (proposed)", team]);
  rows.push(["Revision", `${revision} · ${formatRevisionDate(revisionDate)}`]);
  rows.push([
    "Review status",
    approval
      ? `${statusLabel(status)} by ${approval.approvedBy}, ${formatRevisionDate(approval.date)}`
      : statusLabel(status),
  ]);

  return (
    <dl className="sheet-meta grid gap-x-8 gap-y-3 sm:grid-cols-[auto,1fr] text-sm">
      {rows.map(([term, value]) => (
        <div key={term} className="contents">
          <dt className="text-text-muted">{term}</dt>
          <dd className="text-navy">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Renders parsed sheet blocks. Text is output exactly as written. */
export function SheetBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        if (block.kind === "paragraph") {
          return (
            <p key={i} className="leading-relaxed prose-measure">
              {block.text}
            </p>
          );
        }
        const List = block.kind === "steps" ? "ol" : "ul";
        return (
          <List
            key={i}
            className={`space-y-2.5 prose-measure ${
              block.kind === "steps" ? "list-decimal" : "list-disc"
            } pl-5 marker:text-steel`}
          >
            {block.items.map((item, j) => (
              <li key={j} className="leading-relaxed pl-1">
                {item}
              </li>
            ))}
          </List>
        );
      })}
    </div>
  );
}

/** Approved media only. With no assets, renders nothing — never a placeholder. */
export function SheetMedia({ media }: { media: MediaAsset[] }) {
  if (media.length === 0) return null;
  return (
    <section aria-labelledby="sheet-media" className="space-y-6">
      <h2 id="sheet-media" className="font-serif text-2xl text-navy">
        Figures
      </h2>
      {media.map((m) => (
        <figure key={m.src} className="print-break-avoid">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={m.src} alt={m.alt} className="max-w-full border border-warm-gray" />
          <figcaption className="text-sm text-text-muted mt-2">
            {m.caption} <span className="text-xs">{m.credit}</span>
          </figcaption>
        </figure>
      ))}
    </section>
  );
}
