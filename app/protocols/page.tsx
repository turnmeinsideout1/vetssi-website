import { Suspense } from "react";
import type { Metadata } from "next";
import { protocols } from "@/data/protocols";
import { Breadcrumbs, Container } from "@/components/v2/ui";
import LegacyProtocolNotice from "@/components/protocols/LegacyProtocolNotice";
import ProtocolCard from "@/components/protocols/ProtocolCard";
import ProtocolsClient from "./ProtocolsClient";

export const metadata: Metadata = {
  title: "Clinical Protocol Library",
  description:
    "SSI prevention protocols for veterinary surgery, filterable by phase of care, contamination pathway, or clinical role.",
  alternates: { canonical: "/protocols" },
  openGraph: { title: "Clinical Protocol Library | VetSSI", url: "/protocols" },
};

export default function ProtocolsPage() {
  return (
    <>
      <header className="bg-white border-b border-warm-gray">
        <Container className="py-10 sm:py-12">
          <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Protocol Library" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="eyebrow text-steel mb-3">Shared educational foundation</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-navy leading-tight mb-5">
              Clinical Protocol Library
            </h1>
            <p className="text-lg text-text-muted leading-relaxed">
              {protocols.length} protocols with detailed methodology, clinical rationale and supporting
              evidence. Filter by phase of care, contamination pathway or role.
            </p>
          </div>
        </Container>
      </header>
      <Container className="pt-8">
        <LegacyProtocolNotice compact />
      </Container>
      {/* The filters read the query string, so they render on the client. The
          fallback is the full unfiltered list, so the prerendered HTML (and any
          visitor or crawler without JavaScript) still gets every protocol. */}
      <Suspense
        fallback={
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {protocols.map((p) => (
                <ProtocolCard key={p.slug} protocol={p} />
              ))}
            </div>
          </div>
        }
      >
        <ProtocolsClient />
      </Suspense>
    </>
  );
}
