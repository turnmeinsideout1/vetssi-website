import type { Metadata } from "next";
import { checklist } from "@/lib/sheets";
import { Breadcrumbs, Container } from "@/components/v2/ui";
import SafetyChecklist from "@/components/v2/SafetyChecklist";
import { ReleaseMeta, SheetDraftBanner } from "@/components/v2/SheetParts";

export const metadata: Metadata = {
  title: checklist.title,
  description: `${checklist.title}: Sign In, Time Out and Sign Out. ${checklist.statusLine}.`,
  alternates: { canonical: "/checklist" },
  openGraph: { title: checklist.title, url: "/checklist", type: "article" },
};

export default function ChecklistPage() {
  return (
    <div className="checklist-page">
      <section className="bg-white border-b border-warm-gray checklist-header">
        <Container className="py-10 sm:py-12">
          <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Checklist" }]} />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr,auto] lg:items-end">
            <div>
              <p className="eyebrow text-steel mb-3">
                {checklist.statusLine} · {checklist.attribution}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl text-navy leading-tight">
                {checklist.title}
              </h1>
            </div>
            <ReleaseMeta
              revision={checklist.revision}
              revisionDate={checklist.revisionDate}
              status={checklist.status}
              approval={checklist.approval}
            />
          </div>
        </Container>
      </section>

      <Container className="py-8 sm:py-10">
        <div className="mb-6">
          <SheetDraftBanner status={checklist.status} statusLine={checklist.statusLine} />
        </div>
        <SafetyChecklist stages={checklist.stages} printableFields={checklist.printableFields} />
      </Container>
    </div>
  );
}
