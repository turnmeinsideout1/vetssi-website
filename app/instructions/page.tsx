import Link from "next/link";
import type { Metadata } from "next";
import { instructionTasks, instructionStatusLabel, type InstructionTask } from "@/content/instructions";
import { getProtocolBySlug } from "@/data/protocols";
import { getProcedure } from "@/lib/sheets";
import { protocolLinks } from "@/lib/catalog";
import { Breadcrumbs, Container } from "@/components/v2/ui";
import { SheetBlocks } from "@/components/v2/SheetParts";

export const metadata: Metadata = {
  title: "Sequential Instructions",
  description:
    "Task-specific, step-by-step guidance for individual clinical activities in SSI prevention, with links to the supporting protocols.",
  alternates: { canonical: "/instructions" },
};

const statusStyle: Record<InstructionTask["status"], string> = {
  available: "bg-[#E7F0EC] text-[#1C5340] border-[#A9CBBD]",
  interim: "bg-[#E9EFF6] text-[#1F4E75] border-[#AFC6DD]",
  "in-development": "bg-[#FAF0E2] text-[#6B4A12] border-[#E2C596]",
};

/** Renders the task's existing instruction text verbatim from its source. */
function SourceContent({ task }: { task: InstructionTask }) {
  const src = task.source;
  if (src.kind === "protocol") {
    const p = getProtocolBySlug(src.slug)!;
    return (
      <>
        <ol className="space-y-3 list-decimal pl-5 marker:text-steel prose-measure">
          {p.steps.map((step, i) => (
            <li key={i} className="leading-relaxed pl-1">
              {typeof step === "string" ? (
                step
              ) : (
                <>
                  <span className="font-medium text-navy">{step.title}</span>
                  <ul className="mt-1.5 space-y-1 list-disc pl-5 marker:text-steel-light">
                    {step.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </>
              )}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-text-muted">
          Source:{" "}
          <Link href={`/protocols/${p.slug}`} className="text-steel hover:text-navy underline underline-offset-2">
            {p.title}
          </Link>{" "}
          (legacy protocol, under clinical review)
        </p>
      </>
    );
  }
  const sheet = getProcedure(src.slug)!;
  const sections = src.sections.map((id) => sheet.sections.find((s) => s.id === id)!);
  const multi = sections.length > 1;
  return (
    <>
      <div className="space-y-6">
        {/* Headings are not numbered: only the source decides whether sections form a sequence. */}
        {sections.map((s) => (
          <div key={s.id}>
            {multi ? <h3 className="font-serif text-xl text-navy mb-2">{s.heading}</h3> : null}
            <SheetBlocks blocks={s.blocks} />
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-text-muted">
        Source:{" "}
        <Link
          href={`/procedures/${sheet.slug}#${sections[0].id}`}
          className="text-steel hover:text-navy underline underline-offset-2"
        >
          Procedure sheet {sheet.number}, {sheet.title}
        </Link>{" "}
        (draft, pending clinical approval)
      </p>
    </>
  );
}

export default function InstructionsPage() {
  return (
    <>
      <header className="bg-white border-b border-warm-gray">
        <Container className="py-10 sm:py-12">
          <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Sequential Instructions" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="eyebrow text-steel mb-3">Task-specific</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-navy leading-tight mb-5">Sequential Instructions</h1>
            <p className="text-lg text-text-muted leading-relaxed">
              How to perform individual clinical activities, and in what order. Each task shows the existing
              guidance and links to the protocols with the full rationale and evidence.
            </p>
          </div>
        </Container>
      </header>

      <Container className="py-10 sm:py-14">
        <div className="max-w-3xl">
          <p
            role="note"
            className="sheet-draft-banner text-sm border border-[#E2C596] bg-[#FAF0E2] text-[#6B4A12] px-4 py-3"
          >
            <strong className="font-semibold">Clinical review draft.</strong> Dedicated step-by-step
            instructions are being developed. Until then, each task shows the closest existing guidance, labelled
            by how complete it is.
          </p>

          <nav aria-label="Tasks" className="no-print mt-10 border-l-[3px] border-steel-light pl-5">
            <p className="eyebrow text-text-muted mb-3">Tasks</p>
            <ol className="grid gap-x-8 gap-y-2 sm:grid-cols-2 text-sm">
              {instructionTasks.map((t) => (
                <li key={t.slug}>
                  <a href={`#${t.slug}`} className="text-steel hover:text-navy underline-offset-2 hover:underline">
                    {t.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-12 space-y-10">
            {instructionTasks.map((t) => (
              <section
                key={t.slug}
                id={t.slug}
                aria-labelledby={`${t.slug}-h`}
                className="scroll-mt-24 border border-warm-gray bg-white p-6 sm:p-8 print-break-avoid-heading"
              >
                <p className="eyebrow text-text-muted mb-2">{t.location}</p>
                <h2 id={`${t.slug}-h`} className="font-serif text-3xl text-navy leading-tight mb-3">
                  {t.title}
                </h2>
                <p className={`inline-block text-xs font-medium px-2 py-0.5 border mb-6 ${statusStyle[t.status]}`}>
                  {instructionStatusLabel[t.status]}
                </p>
                {t.note ? <p className="mb-5 text-sm text-[#6B4A12]">{t.note} The closest existing guidance is shown below.</p> : null}
                <SourceContent task={t} />
                {t.protocols.length > 0 ? (
                  <p className="mt-3 text-sm text-text-muted">
                    Supporting protocols:{" "}
                    {protocolLinks(t.protocols).map((p, i) => (
                      <span key={p.slug}>
                        {i > 0 ? ", " : ""}
                        <Link href={p.href} className="text-steel hover:text-navy underline-offset-2 hover:underline">
                          {p.title}
                        </Link>
                      </span>
                    ))}
                  </p>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}
