import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { clinicalProtocols, summary, type ClinicalProtocol } from "@/lib/clinical-protocols";
import { posters } from "@/content/posters";
import { protocolPosters } from "@/lib/catalog";
import { protocols as legacyProtocols } from "@/data/protocols";
import { Breadcrumbs, Container } from "@/components/v2/ui";
import ClinicalReviewNotice from "@/components/protocols/ClinicalReviewNotice";

export const metadata: Metadata = {
  title: "Clinical Protocol Library",
  description:
    "Clinical protocols for SSI prevention in veterinary orthopaedic surgery, organised by hospital location and linked from the clinical posters.",
  alternates: { canonical: "/protocols" },
  openGraph: { title: "Clinical Protocol Library | VetSSI", url: "/protocols" },
};

/** Each protocol is listed under the first poster whose activities lead to it. */
function groups() {
  const out = posters.map((poster) => ({ poster, items: [] as ClinicalProtocol[] }));
  for (const p of clinicalProtocols) {
    const first = protocolPosters(p.slug)[0];
    const group = out.find((g) => g.poster.slug === first);
    if (!group) throw new Error(`Protocol ${p.slug} is not linked from any poster`);
    group.items.push(p);
  }
  return out.filter((g) => g.items.length > 0);
}

function ProtocolRow({ protocol, wide }: { protocol: ClinicalProtocol; wide: boolean }) {
  return (
    <li className={`bg-white ${wide ? "md:col-span-2" : ""}`}>
      <Link href={`/protocols/${protocol.slug}`} className="group flex gap-5 p-5 sm:p-6 hover:bg-cream transition-colors h-full">
        <span className="font-sans text-xs font-semibold text-white bg-navy w-8 h-8 inline-flex items-center justify-center shrink-0">
          {protocol.number}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-serif text-xl text-navy leading-snug group-hover:text-steel transition-colors">
            {protocol.title}
          </span>
          <span className="block text-sm text-text-muted leading-relaxed mt-1.5">{summary(protocol)}</span>
          <span className="block text-xs text-text-muted mt-2">
            {protocol.meta.phase} · {protocol.meta.location}
          </span>
        </span>
        <ArrowRight size={16} aria-hidden="true" className="text-steel shrink-0 mt-1.5" />
      </Link>
    </li>
  );
}

export default function ProtocolsPage() {
  return (
    <>
      <header className="bg-white border-b border-warm-gray">
        <Container className="py-10 sm:py-12">
          <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Protocol Library" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="eyebrow text-steel mb-3">Shared educational foundation</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-navy leading-tight mb-5">Clinical Protocol Library</h1>
            <p className="text-lg text-text-muted leading-relaxed">
              {clinicalProtocols.length} clinical protocols, organised by hospital location. Every activity on the
              clinical posters links to the protocol that explains how to implement it.
            </p>
          </div>
        </Container>
      </header>

      <Container className="pt-8">
        <ClinicalReviewNotice />
      </Container>

      <Container className="py-10 space-y-12">
        {groups().map(({ poster, items }) => (
          <section key={poster.slug} aria-labelledby={`loc-${poster.slug}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 mb-4">
              <h2 id={`loc-${poster.slug}`} className="font-serif text-2xl text-navy">
                {poster.title}
              </h2>
              <Link href={`/posters/${poster.slug}`} className="text-sm text-steel hover:text-navy underline underline-offset-2">
                Poster {poster.number} activities
              </Link>
            </div>
            <ul className="grid gap-px bg-warm-gray border border-warm-gray md:grid-cols-2">
              {items.map((p, i) => (
                <ProtocolRow key={p.slug} protocol={p} wide={i === items.length - 1 && items.length % 2 === 1} />
              ))}
            </ul>
          </section>
        ))}

        <section aria-labelledby="legacy-heading" className="border-t border-warm-gray pt-10">
          <h2 id="legacy-heading" className="font-serif text-2xl text-navy mb-2">
            Legacy protocol archive
          </h2>
          <p className="text-text-muted leading-relaxed max-w-3xl mb-4">
            The {legacyProtocols.length} protocols of the previous library, archived unchanged for reference during
            clinical review. Some cover topics not yet included in the revised collection, such as patient risk
            assessment and quality improvement.
          </p>
          <Link
            href="/protocols/legacy"
            className="inline-flex items-center gap-2 border border-navy text-navy px-5 py-2.5 text-sm font-medium hover:bg-navy hover:text-white transition-colors"
          >
            Open the archive
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </section>
      </Container>
    </>
  );
}
