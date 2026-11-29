import Link from "next/link";
import type { Metadata } from "next";
import { checklist, procedures } from "@/lib/sheets";
import { SOURCE } from "@/data/ssi-definitions";
import { Container, SectionHeading } from "@/components/v2/ui";
import ProcedureCards from "@/components/v2/ProcedureCards";

const SUPPORTING_COPY =
  "Practical procedures and checklists to help veterinary surgical teams implement a systematic approach to surgical site infection prevention.";

export const metadata: Metadata = {
  title: { absolute: "VetSSI — Putting SSI Prevention into Practice" },
  description: SUPPORTING_COPY,
  alternates: { canonical: "/" },
};

const definitionLinks = [
  {
    href: "/ssi-definitions",
    title: "SSI Definitions",
    body: "Standardized veterinary terminology for classifying surgical site infections, from the published international expert consensus.",
  },
  {
    href: "/ssi-definitions/wound-classification",
    title: "Wound Classification",
    body: "Surgical wound classes I–IV, with an interactive classification tool.",
  },
  {
    href: "/ssi-definitions/surveillance",
    title: "Surveillance",
    body: "Active and passive surveillance, the 30-day surveillance timeline and surveillance terms.",
  },
];

export default function HomePage() {
  const totalChecks = checklist.stages.reduce((n, s) => n + s.items.length, 0);

  return (
    <>
      {/* ─── Hero ─────────────────────────────────────────────────────────── */}
      <section className="bg-navy text-white mosaic-grid-bg">
        <Container className="py-16 sm:py-24">
          <div className="max-w-3xl">
            <p className="eyebrow text-steel-light mb-5">
              A noncommercial educational resource for veterinary surgical teams
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.1] mb-6">
              Putting SSI Prevention into Practice
            </h1>
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed max-w-2xl mb-10">
              {SUPPORTING_COPY}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/checklist"
                className="inline-flex items-center justify-center gap-2 bg-white text-navy px-6 py-3.5 text-sm font-medium hover:bg-cream transition-colors"
              >
                Open the Surgical Safety Checklist
              </Link>
              <a
                href="#procedures"
                className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-6 py-3.5 text-sm font-medium hover:bg-white/10 transition-colors"
              >
                Browse the procedures
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* ─── Checklist ────────────────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 border-b border-warm-gray" aria-labelledby="checklist-heading">
        <Container>
          <div className="bg-white border border-warm-gray border-t-[4px] border-t-navy grid lg:grid-cols-[1fr,1.2fr]">
            <div className="p-7 sm:p-10">
              <p className="eyebrow text-steel mb-3">
                {checklist.statusLine} · {checklist.attribution}
              </p>
              <h2 id="checklist-heading" className="font-serif text-3xl sm:text-4xl text-navy leading-tight mb-4">
                {checklist.title}
              </h2>
              <p className="text-text-muted leading-relaxed mb-8">
                {totalChecks} checks in {checklist.stages.length} stages. Printable
                on a single page, with blank fields for patient and procedure
                details.
              </p>
              <Link
                href="/checklist"
                className="inline-flex items-center justify-center gap-2 bg-navy text-white px-6 py-3 text-sm font-medium hover:bg-navy-mid transition-colors"
              >
                Open the checklist
              </Link>
            </div>
            <ol className="grid sm:grid-cols-3 border-t lg:border-t-0 lg:border-l border-warm-gray divide-y sm:divide-y-0 sm:divide-x divide-warm-gray">
              {checklist.stages.map((stage) => (
                <li key={stage.id} className="p-6 sm:p-7 flex flex-col">
                  <span className="font-serif text-2xl text-navy tracking-wide leading-none">{stage.name}</span>
                  <span className="text-sm text-text-muted mt-2">{stage.timing}</span>
                  <span className="eyebrow text-steel mt-auto pt-6">{stage.items.length} checks</span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* ─── Procedures ───────────────────────────────────────────────────── */}
      <section id="procedures" className="py-14 sm:py-20 border-b border-warm-gray scroll-mt-20">
        <Container>
          <SectionHeading
            eyebrow="Procedure sheets"
            title="Procedures"
            lead="Five printable sheets, each with grouped instructions and the team proposed as responsible for them."
          />
          <ProcedureCards sheets={procedures} />
        </Container>
      </section>

      {/* ─── Definitions, classification, surveillance ────────────────────── */}
      <section className="py-14 sm:py-20 bg-white border-b border-warm-gray">
        <Container>
          <SectionHeading
            eyebrow="Shared terminology"
            title="Definitions, classification and surveillance"
            lead={`Built on the ${SOURCE.short}, and attributed to it throughout.`}
          />
          <ul className="grid gap-px bg-warm-gray border border-warm-gray md:grid-cols-3">
            {definitionLinks.map((link) => (
              <li key={link.href} className="bg-white">
                <Link href={link.href} className="group block h-full p-6 hover:bg-cream transition-colors">
                  <span className="block font-serif text-2xl text-navy leading-tight mb-2 group-hover:text-steel transition-colors">
                    {link.title}
                  </span>
                  <span className="block text-sm text-text-muted leading-relaxed">{link.body}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ─── Scope ────────────────────────────────────────────────────────── */}
      <section className="py-14 sm:py-16">
        <Container size="narrow">
          <h2 className="eyebrow text-steel mb-3 font-sans">Scope and status</h2>
          <div className="space-y-3 text-text-primary leading-relaxed">
            <p>
              The initial clinical scope is clean orthopedic surgery in dogs and
              cats, particularly implant procedures.
            </p>
            <p className="text-text-muted">
              The procedure sheets and checklist are adapted from procedures
              developed at Clinica Vezzoni. All six are drafts pending clinical
              approval.{" "}
              <Link href="/about" className="text-steel underline underline-offset-2">
                About VetSSI
              </Link>
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
