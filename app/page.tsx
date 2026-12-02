import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowRight, ClipboardCheck, Download, Hospital, Library, ListOrdered } from "lucide-react";
import { protocols } from "@/data/protocols";
import { posters } from "@/content/posters";
import { CHECKLIST_PDF } from "@/content/downloads";
import { SOURCE } from "@/data/ssi-definitions";
import { Container, SectionHeading } from "@/components/v2/ui";

const SUPPORTING_COPY =
  "A practical approach to surgical site infection prevention, designed around your patients, your hospital and the clinical activities your team performs every day.";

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

const primaryClass =
  "inline-flex items-center justify-center gap-2 bg-navy text-white px-5 py-3 text-sm font-medium hover:bg-navy-mid transition-colors";
const secondaryClass = "text-sm text-steel hover:text-navy underline underline-offset-2";

function SphereCard({
  icon,
  sphere,
  title,
  body,
  question,
  action,
  secondary,
}: {
  icon: ReactNode;
  sphere: string;
  title: string;
  body: string;
  question: string;
  action: ReactNode;
  secondary?: ReactNode;
}) {
  return (
    <li className="flex flex-col bg-white border border-warm-gray border-t-[3px] border-t-steel">
      <div className="p-6 sm:p-7 flex-1">
        <span className="text-steel" aria-hidden="true">
          {icon}
        </span>
        <p className="eyebrow text-steel mt-5 mb-2">{sphere}</p>
        <h3 className="font-serif text-3xl text-navy leading-tight mb-3">{title}</h3>
        <p className="text-text-muted leading-relaxed">{body}</p>
        <p className="mt-4 font-serif text-lg italic text-navy">{question}</p>
      </div>
      <div className="px-6 sm:px-7 pb-6 sm:pb-7 flex flex-wrap items-center gap-x-5 gap-y-3">
        {action}
        {secondary}
      </div>
    </li>
  );
}

export default function HomePage() {
  return (
    <>
      {/* ─── Hero ─────────────────────────────────────────────────────────── */}
      <section className="bg-navy text-white mosaic-grid-bg">
        <Container className="py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="eyebrow text-steel-light mb-5">
              A noncommercial educational resource for veterinary surgical teams
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.1] mb-6">
              Putting SSI Prevention into Practice
            </h1>
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed max-w-2xl">{SUPPORTING_COPY}</p>
          </div>
        </Container>
      </section>

      {/* ─── Three spheres ────────────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 border-b border-warm-gray" aria-labelledby="spheres-heading">
        <Container>
          <SectionHeading
            id="spheres-heading"
            eyebrow="Three practical tools"
            title="Start with what your team needs today"
            lead="Each tool stands on its own. Use whichever fits the moment: there is no need to work through them in order."
          />
          <ol className="grid gap-6 lg:grid-cols-3">
            <SphereCard
              icon={<ClipboardCheck size={34} strokeWidth={1.6} />}
              sphere="Patient-specific"
              title="Surgical Safety Checklist"
              body="Verify essential preventive measures for every surgical patient."
              question="What must we verify for this patient?"
              action={
                <a href={CHECKLIST_PDF} download className={primaryClass}>
                  <Download size={15} aria-hidden="true" />
                  Download Checklist
                </a>
              }
              secondary={
                <Link href="/checklist" className={secondaryClass}>
                  View online
                </Link>
              }
            />
            <SphereCard
              icon={<Hospital size={34} strokeWidth={1.6} />}
              sphere="Location-specific"
              title="Clinical Posters"
              body="Reinforce essential practices throughout your surgical hospital."
              question="What needs to happen in this area of the hospital?"
              action={
                <Link href="/posters" className={primaryClass}>
                  Explore Posters
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              }
              secondary={<span className="text-sm text-text-muted">{posters.length} posters</span>}
            />
            <SphereCard
              icon={<ListOrdered size={34} strokeWidth={1.6} />}
              sphere="Task-specific"
              title="Sequential Instructions"
              body="Follow practical, step-by-step guidance for individual clinical activities."
              question="How do I perform this activity correctly, and in what order?"
              action={
                <Link href="/instructions" className={primaryClass}>
                  Explore Instructions
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              }
            />
          </ol>
          <p className="mt-6 text-sm text-text-muted">
            The checklist, posters and instructions are clinical review drafts pending approval. Downloads do not
            require registration.
          </p>
        </Container>
      </section>

      {/* ─── Shared educational foundation ────────────────────────────────── */}
      <section className="py-14 sm:py-16 border-b border-warm-gray" aria-labelledby="library-heading">
        <Container>
          <div className="bg-white border border-warm-gray p-7 sm:p-10 grid gap-8 lg:grid-cols-[1fr,auto] lg:items-center">
            <div>
              <span className="text-steel" aria-hidden="true">
                <Library size={30} strokeWidth={1.6} />
              </span>
              <p className="eyebrow text-steel mt-4 mb-2">Shared educational foundation</p>
              <h2 id="library-heading" className="font-serif text-3xl sm:text-4xl text-navy leading-tight mb-3">
                Explore the Clinical Protocol Library
              </h2>
              <p className="text-text-muted leading-relaxed max-w-2xl">
                {protocols.length} protocols with detailed methodology, clinical rationale and scientific evidence,
                plus five concise{" "}
                <Link href="/procedures" className="text-steel underline underline-offset-2">
                  procedure sheets
                </Link>
                . The checklist, posters and instructions all link here when you need more depth.
              </p>
            </div>
            <Link
              href="/protocols"
              className="inline-flex items-center justify-center gap-2 border border-navy text-navy px-6 py-3 text-sm font-medium hover:bg-navy hover:text-white transition-colors"
            >
              Open the library
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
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
              The initial clinical scope is clean orthopedic surgery in dogs and cats, particularly implant
              procedures.
            </p>
            <p className="text-text-muted">
              The procedure sheets and checklist are adapted from procedures developed at Clinica Vezzoni. The
              procedure sheets, checklist, posters and sequential instructions are drafts pending clinical approval,
              and the legacy protocols are under clinical review.{" "}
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
