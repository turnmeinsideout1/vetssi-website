import Link from "next/link";
import type { Metadata } from "next";
import { SOURCE } from "@/data/ssi-definitions";
import { Breadcrumbs, Container, SectionHeading } from "@/components/v2/ui";

export const metadata: Metadata = {
  title: "About VetSSI",
  description:
    "VetSSI is a noncommercial educational initiative helping veterinary surgical teams put surgical site infection prevention into practice.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About VetSSI", url: "/about", type: "article" },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-white border-b border-warm-gray">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "About VetSSI" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="eyebrow text-steel mb-3">About</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-navy leading-tight mb-5">
              About VetSSI
            </h1>
            <p className="text-lg text-text-muted leading-relaxed">
              A noncommercial educational initiative focused on implementation:
              helping veterinary surgical teams put surgical site infection
              prevention into consistent everyday practice.
            </p>
          </div>
        </Container>
      </section>

      <Container size="narrow" className="py-14 sm:py-20">
        <div className="border-l-[3px] border-[#E2C596] bg-[#FAF0E2] px-6 py-5 mb-14">
          <p className="font-serif text-xl text-[#6B4A12] leading-snug">
            The procedure sheets and the surgical safety checklist are drafts
            pending clinical approval. They should not yet be treated as
            finalized clinical procedures.
          </p>
        </div>

        <div className="space-y-14">
          <section>
            <SectionHeading eyebrow="Purpose" title="What this resource is for" as="h2" />
            <div className="space-y-4 leading-relaxed">
              <p>
                VetSSI provides practical procedure sheets and a surgical safety
                checklist that a surgical team can print, adopt and adapt. It is
                not a literature review: each sheet gives concise instructions
                grouped by task, and names the team proposed as responsible for
                them.
              </p>
              <p>
                The initial clinical scope is clean orthopedic surgery in dogs
                and cats, particularly implant procedures.
              </p>
            </div>
          </section>

          <section>
            <SectionHeading eyebrow="Sources" title="Where the procedures come from" as="h2" />
            <div className="space-y-4 leading-relaxed">
              <p>
                The five{" "}
                <Link href="/procedures" className="text-steel underline underline-offset-2">
                  procedure sheets
                </Link>{" "}
                and the{" "}
                <Link href="/checklist" className="text-steel underline underline-offset-2">
                  Surgical Safety Checklist
                </Link>{" "}
                are adapted from the clinical procedures and surgical safety
                checklist developed at Clinica Vezzoni. Each sheet states the
                section of the Mosaic manuscript it corresponds to.
              </p>
              <p>
                Role assignments and the grouping of instructions on each sheet
                are editorial proposals, and are part of the clinical review.
              </p>
            </div>
          </section>

          <section>
            <SectionHeading eyebrow="Terminology" title="SSI definitions" as="h2" />
            <div className="space-y-4 leading-relaxed">
              <p>
                The{" "}
                <Link href="/ssi-definitions" className="text-steel underline underline-offset-2">
                  SSI Definitions
                </Link>
                ,{" "}
                <Link href="/ssi-definitions/wound-classification" className="text-steel underline underline-offset-2">
                  Wound Classification
                </Link>{" "}
                and{" "}
                <Link href="/ssi-definitions/surveillance" className="text-steel underline underline-offset-2">
                  Surveillance
                </Link>{" "}
                pages derive from a published international expert consensus (
                {SOURCE.shortCitation}) and are attributed to it throughout, with
                VetSSI&rsquo;s own clinical interpretation distinguished from the
                consensus text.
              </p>
            </div>
          </section>

          <section>
            <SectionHeading eyebrow="Review" title="Clinical review and versions" as="h2" />
            <div className="space-y-4 leading-relaxed">
              <p>
                Every sheet shows its revision and review status, on screen and
                when printed. Draft status is removed sheet by sheet, only after
                explicit clinical approval of that revision.
              </p>
            </div>
          </section>

          <section>
            <SectionHeading eyebrow="Scope" title="What this resource does not do" as="h2" />
            <div className="border border-warm-gray bg-white px-6 py-6 space-y-4 leading-relaxed">
              <p>
                VetSSI does not replace patient-specific clinical judgment. Every
                instruction here has to be weighed against the patient in front
                of you.
              </p>
              <p>
                It does not override applicable regulatory requirements,
                national or regional guidance, or a hospital&rsquo;s own
                protocols. Where this site and any of those differ, they take
                precedence.
              </p>
              <p>
                It does not recommend or promote commercial products. Where a
                sheet refers to manufacturer or product instructions, those
                instructions govern the product&rsquo;s use.
              </p>
              <p>
                It does not claim that following these procedures, or completing
                the checklist, eliminates surgical site infection or guarantees
                patient safety.
              </p>
            </div>
          </section>
        </div>
      </Container>
    </>
  );
}
