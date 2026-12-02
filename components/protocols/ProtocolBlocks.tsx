import type { Block, Inline } from "@/lib/clinical-protocols";

/** Inline runs from a revised protocol, rendered as supplied. */
export function InlineText({ runs }: { runs: Inline[] }) {
  return (
    <>
      {runs.map((r, i) => {
        if (r.kind === "strong") return <strong key={i} className="font-semibold">{r.text}</strong>;
        if (r.kind === "em") return <em key={i}>{r.text}</em>;
        if (r.kind === "link") {
          return (
            <a
              key={i}
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-steel underline underline-offset-2 hover:text-navy break-words"
            >
              {r.text}
            </a>
          );
        }
        return <span key={i}>{r.text}</span>;
      })}
    </>
  );
}

/** Paragraphs, lists and tables of a revised protocol, in source order. */
export function ProtocolBlocks({ blocks, compact = false }: { blocks: Block[]; compact?: boolean }) {
  const text = compact ? "text-sm" : "";
  return (
    <div className="space-y-4">
      {blocks.map((b, i) => {
        if (b.kind === "paragraph") {
          return (
            <p key={i} className={`leading-relaxed text-text-primary ${text}`}>
              <InlineText runs={b.text} />
            </p>
          );
        }
        if (b.kind === "bullets" || b.kind === "steps") {
          const List = b.kind === "steps" ? "ol" : "ul";
          return (
            <List
              key={i}
              className={`space-y-2 pl-5 marker:text-steel ${b.kind === "steps" ? "list-decimal" : "list-disc"}`}
            >
              {b.items.map((item, j) => (
                <li key={j} className={`leading-relaxed text-text-primary pl-1 ${compact ? "text-sm" : ""}`}>
                  <InlineText runs={item} />
                </li>
              ))}
            </List>
          );
        }
        return (
          <div key={i} className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr>
                  {b.head.map((h, j) => (
                    <th
                      key={j}
                      scope="col"
                      className="text-left font-medium text-navy border-b border-warm-gray py-2 pr-4 align-bottom"
                    >
                      <InlineText runs={h} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((row, j) => (
                  <tr key={j} className="border-b border-warm-gray last:border-b-0">
                    {row.map((cell, k) => (
                      <td key={k} className="py-2.5 pr-4 align-top leading-relaxed text-text-primary">
                        <InlineText runs={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
