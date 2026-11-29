import Link from "next/link";
import type { ProcedureSheet } from "@/lib/sheets";

/** The five procedure cards, in sheet order (content files 01–05). */
export default function ProcedureCards({
  sheets,
  headingLevel: H = "h3",
}: {
  sheets: ProcedureSheet[];
  headingLevel?: "h2" | "h3";
}) {
  return (
    <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {sheets.map((sheet) => (
        <li key={sheet.slug} className="flex">
          <Link
            href={`/procedures/${sheet.slug}`}
            className="group flex flex-col w-full bg-white border border-warm-gray border-t-[3px] border-t-steel p-6 hover:border-steel transition-colors"
          >
            <span className="eyebrow text-steel mb-2">Procedure {sheet.number}</span>
            <H className="font-serif text-2xl text-navy leading-tight mb-3 group-hover:text-steel transition-colors">
              {sheet.title}
            </H>
            <p className="text-sm text-text-muted leading-relaxed mb-4">
              <span className="sr-only">Responsible team (proposed): </span>
              {sheet.team}
            </p>
            <p className="text-xs text-text-muted leading-relaxed mb-5 flex-1">
              {sheet.sections.map((s) => s.heading).join(" · ")}
            </p>
            <span className="flex items-center justify-between gap-3 mt-auto">
              <span className="text-xs border border-[#E2C596] bg-[#FAF0E2] text-[#6B4A12] px-2 py-0.5">
                {sheet.status === "approved" ? "Approved" : "Draft"}
              </span>
              <span className="text-sm font-medium text-steel" aria-hidden="true">
                Open →
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
