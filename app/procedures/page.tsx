import Link from "next/link";
import type { Metadata } from "next";
import { procedures } from "@/lib/sheets";
import { Breadcrumbs, Container } from "@/components/v2/ui";
import ProcedureCards from "@/components/v2/ProcedureCards";

export const metadata: Metadata = {
  title: "Procedures",
  description:
    "Five procedure sheets covering instrument processing, patient preparation, surgical team preparation, intraoperative and postoperative measures.",
  alternates: { canonical: "/procedures" },
};

export default function ProceduresPage() {
  return (
    <>
      <section className="bg-white border-b border-warm-gray">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Procedures" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="eyebrow text-steel mb-3">Procedure sheets</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-navy leading-tight mb-5">
              Procedures
            </h1>
            <p className="text-lg text-text-muted leading-relaxed">
              Five printable procedure sheets. Each names the team proposed as
              responsible for it. Use
              them alongside the{" "}
              <Link href="/checklist" className="text-steel underline underline-offset-2">
                Surgical Safety Checklist
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>
      <Container className="py-12 sm:py-16">
        <ProcedureCards sheets={procedures} headingLevel="h2" />
      </Container>
    </>
  );
}
