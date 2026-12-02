import Link from "next/link";
import type { Metadata } from "next";
import { clinicalProtocols } from "@/lib/clinical-protocols";
import { posters } from "@/content/posters";

const activityCount = posters.reduce((n, p) => n + p.activities.length + (p.additional?.length ?? 0), 0);
import {
  Breadcrumbs,
  Container,
  SectionHeading,
} from "@/components/v2/ui";

export const metadata: Metadata = {
  title: "About VetSSI",
  description:
    "VetSSI is an independent educational resource that helps veterinary surgical teams translate surgical site infection prevention evidence into consistent everyday practice.",
  alternates: { canonical: "https://vetssi.com/about" },
  openGraph: {
    title: "About VetSSI",
    url: "https://vetssi.com/about",
    type: "article",
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-white border-b border-warm-gray">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs
            trail={[{ label: "Home", href: "/" }, { label: "About VetSSI" }]}
          />
          <div className="mt-8 max-w-3xl">
            <p className="eyebrow text-steel mb-3">About</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-navy leading-tight mb-5">
              About VetSSI
            </h1>
            <p className="text-lg text-text-muted leading-relaxed">
              An independent educational resource that helps veterinary surgical
              teams translate surgical site infection prevention evidence into
              consistent everyday practice.
            </p>
          </div>
        </Container>
      </section>

      <Container size="narrow" className="py-14 sm:py-20">
        {/* Prominent prototype disclaimer */}
        <div className="border-l-[3px] border-[#E2C596] bg-[#FAF0E2] px-6 py-5 mb-14">
          <p className="font-serif text-xl text-[#6B4A12] leading-snug">
            VetSSI Version 2 is currently under expert review. Clinical content
            should not yet be treated as a finalized guideline.
          </p>
        </div>

        <div className="space-y-14">
          <section>
            <SectionHeading
              eyebrow="Purpose"
              title="What this resource is for"
              as="h2"
            />
            <div className="space-y-4 leading-relaxed">
              <p>
                There is no shortage of information about surgical site
                infection prevention. What is harder to find is a way of holding
                it together &mdash; something that tells a surgical team what
                the standard should be, who does what, how to tell whether it is
                actually happening, and how much confidence each recommendation
                deserves.
              </p>
              <p>
                VetSSI is an attempt at that. It is educational, independent,
                and not affiliated with any commercial entity. It is aimed at
                veterinary surgeons and the whole perioperative team rather than
                at a general audience.
              </p>
            </div>
          </section>

          <section>
            <SectionHeading
              eyebrow="Framework"
              title="The Mosaic"
              as="h2"
            />
            <div className="space-y-4 leading-relaxed">
              <p>
                Surgical site infection prevention is not one intervention. It
                is a series of protective barriers applied consistently
                throughout surgical care, and every individual practice is one
                tile in that Mosaic. No tile is sufficient by itself.
              </p>
              <p>
                VetSSI follows the patient&rsquo;s path through the hospital.{" "}
                <Link href="/posters" className="text-steel underline underline-offset-2">
                  {posters.length} clinical posters
                </Link>
                , one for each location from instrument processing to postoperative
                care, set out {activityCount} clinical activities. The{" "}
                <Link href="/checklist" className="text-steel underline underline-offset-2">
                  Surgical Safety Checklist
                </Link>{" "}
                carries the same principles to each individual patient.
              </p>
              <p>
                Every activity links to one of {clinicalProtocols.length} clinical
                protocols in the{" "}
                <Link href="/protocols" className="text-steel underline underline-offset-2">
                  Clinical Protocol Library
                </Link>
                . Each protocol explains the clinical objective, why it matters,
                the critical control points, the step-by-step method, the common
                pitfalls and the supporting evidence. They replace a previous
                library of 47 separate topics, which is archived for reference
                during clinical review.
              </p>
            </div>
          </section>

          <section>
            <SectionHeading
              eyebrow="Approach"
              title="Built for implementation"
              as="h2"
            />
            <div className="space-y-4 leading-relaxed">
              <p>
                A recommendation that cannot be implemented is not much use. So
                each tool is designed for the place and moment it is used. The
                posters belong in the locations they describe, and each activity
                on them links to the protocol that explains how to carry it
                out. The checklist is completed for
                every patient at Sign In, Time Out and Sign Out.
              </p>
              <p>
                Every protocol names its hospital location, perioperative phase
                and responsible personnel. It sets out the critical control
                points first, then the method in sequential stages, so a team
                can see quickly what matters most and who is responsible for it.
              </p>
              <p>
                The emphasis throughout is on finding the gap between what a
                hospital has written down and what actually happens. That gap is
                usually larger than expected, and closing it tends to matter
                more than adopting anything new.
              </p>
            </div>
          </section>

          <section>
            <SectionHeading
              eyebrow="Teamwork"
              title="A multidisciplinary responsibility"
              as="h2"
            />
            <div className="space-y-4 leading-relaxed">
              <p>
                Surgical site infection prevention is not a surgical
                responsibility with nursing support. Prep, anaesthesia, scrub,
                recovery and ward teams each own steps that no one else can
                cover, and practice leadership owns the protocols, training and
                measurement that hold the rest together.
              </p>
              <p>
                Each clinical protocol names the personnel responsible for it,
                and each poster is organised around the location where that
                part of the team works, from instrument processing to
                postoperative care. The{" "}
                <Link
                  href="/checklist"
                  className="text-steel underline underline-offset-2"
                >
                  Surgical Safety Checklist
                </Link>{" "}
                brings the whole team together for each patient at Sign In,
                Time Out and Sign Out.
              </p>
              <p>
                One practice underpins all the others: that anybody in the room,
                at any level of seniority, can declare a break in asepsis and
                expect it to be acted on without reference to who caused it.
              </p>
            </div>
          </section>

          <section>
            <SectionHeading
              eyebrow="Review"
              title="Expert review"
              as="h2"
            />
            <div className="space-y-4 leading-relaxed">
              <p>
                The clinical content in this version has not completed expert
                review. Every protocol is labelled accordingly, on the page
                itself rather than in a footnote, and the labels will be removed
                protocol by protocol as review is completed rather than all at
                once.
              </p>
              <p>
                The SSI Definitions Framework is the exception in one respect:
                its consensus content derives from a published international
                expert consensus and is attributed to that source throughout,
                with VetSSI&rsquo;s own clinical interpretation clearly
                distinguished from it within the module.
              </p>
              <p>
                People who have contributed to VetSSI are listed on the{" "}
                <Link
                  href="/contributors"
                  className="text-steel underline underline-offset-2"
                >
                  contributors page
                </Link>
                . Listing a contributor is not an endorsement by them of the
                draft content in this version.
              </p>
            </div>
          </section>

          <section>
            <SectionHeading
              eyebrow="Scope"
              title="What this resource does not do"
              as="h2"
            />
            <div className="border border-warm-gray bg-white px-6 py-6 space-y-4 leading-relaxed">
              <p>
                VetSSI does not replace patient-specific clinical judgment. Every
                recommendation here has to be weighed against the patient in
                front of you, and there will be cases where the right decision
                departs from it.
              </p>
              <p>
                It does not override applicable regulatory requirements,
                national or regional guidance, licensing conditions, or a
                hospital&rsquo;s own protocols. Where this site and any of those
                differ, they take precedence.
              </p>
              <p>
                It does not recommend specific commercial products. Where a
                hospital uses one, that product&rsquo;s own instructions govern
                its use, and the general principles here should be kept distinct
                from them.
              </p>
              <p>
                It does not claim that following these protocols eliminates
                surgical site infection. Skin cannot be sterilised, gloves
                perforate, and no protocol reduces risk to zero.
              </p>
            </div>
          </section>
        </div>
      </Container>
    </>
  );
}
