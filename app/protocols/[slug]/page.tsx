import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ExternalLink, Mail } from "lucide-react";
import { clinicalProtocols, getClinicalProtocol, SECTIONS, summary } from "@/lib/clinical-protocols";
import { legacyProtocols, legacyProtocolPath } from "@/content/protocol-library.mjs";
import { getProtocolBySlug } from "@/data/protocols";
import { sheetLinks, usedIn } from "@/lib/catalog";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs, Container } from "@/components/v2/ui";
import PrintButton from "@/components/v2/PrintButton";
import CalloutBox from "@/components/protocols/CalloutBox";
import CollapsibleSection from "@/components/CollapsibleSection";
import ClinicalReviewNotice from "@/components/protocols/ClinicalReviewNotice";
import { ProtocolBlocks } from "@/components/protocols/ProtocolBlocks";

// The 22 revised clinical protocols (docs/VetSSI-Protocols-V2), in the agreed
// seven-section structure. The text is rendered as supplied; the internal
// handoff notes in each source file are never parsed into the site.

export const dynamicParams = false;

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return clinicalProtocols.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const protocol = getClinicalProtocol(params.slug);
  if (!protocol) return {};
  const path = `/protocols/${protocol.slug}`;
  const description = summary(protocol);
  return {
    title: protocol.title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${protocol.title} | VetSSI`, description, url: path, type: "article" },
    twitter: { card: "summary_large_image", title: `${protocol.title} | VetSSI`, description },
  };
}

const heading = (id: (typeof SECTIONS)[number]["id"]) => SECTIONS.find((s) => s.id === id)!.heading;

function SidebarBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card bg-white border border-warm-gray p-5">
      <h2 className="text-xs font-medium text-navy nav-link mb-4">{title}</h2>
      {children}
    </div>
  );
}

export default function ClinicalProtocolPage({ params }: Props) {
  const protocol = getClinicalProtocol(params.slug);
  if (!protocol) notFound();

  const uses = usedIn(protocol.slug);
  const sheets = sheetLinks(protocol.slug);
  const predecessors = Object.entries(legacyProtocols)
    .filter(([, e]) => e.replacement === protocol.slug)
    .map(([slug]) => ({ slug, title: getProtocolBySlug(slug)!.title }));
  const editSubject = encodeURIComponent(`Suggest edit: ${protocol.title}`);
  const url = `${SITE_URL}/protocols/${protocol.slug}`;
  const meta = [
    { label: "Hospital location", value: protocol.meta.location },
    { label: "Perioperative phase", value: protocol.meta.phase },
    { label: "Responsible personnel", value: protocol.meta.personnel },
    { label: "Associated clinical activities", value: protocol.meta.activities },
  ];

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Protocols", item: `${SITE_URL}/protocols` },
        { "@type": "ListItem", position: 3, name: protocol.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: protocol.title,
      description: summary(protocol),
      url,
      publisher: { "@type": "Organization", name: "VetSSI", url: SITE_URL },
    },
  ];

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="bg-white border-b border-warm-gray">
        <Container className="py-10 sm:py-12">
          <Breadcrumbs
            trail={[
              { label: "Home", href: "/" },
              { label: "Protocol Library", href: "/protocols" },
              { label: protocol.title },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <p className="eyebrow text-steel mb-3">Protocol {protocol.number}</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-navy leading-tight mb-6">{protocol.title}</h1>
            <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2 text-sm">
              {meta.map((m) => (
                <div key={m.label}>
                  <dt className="text-text-muted">{m.label}</dt>
                  <dd className="text-text-primary leading-snug">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </header>

      <Container className="py-10 sm:py-14">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="flex-1 min-w-0 max-w-3xl">
            <ClinicalReviewNotice
              status={protocol.meta.status}
              version={protocol.meta.version}
              date={protocol.meta.date}
            />

            {protocol.externalResources?.map((r) => (
              <p key={r.href} className="mt-4 text-sm border border-warm-gray bg-white px-4 py-3 leading-relaxed">
                <span className="text-text-muted">Instructional resource: </span>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-steel underline underline-offset-2 hover:text-navy"
                >
                  {r.label}
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
                <span className="text-text-muted"> — {r.description}</span>
              </p>
            ))}

            <section id="clinical-objective" className="mt-10 mb-8 scroll-mt-24">
              <h2 className="font-serif text-2xl text-navy mb-3">{heading("clinical-objective")}</h2>
              <ProtocolBlocks blocks={protocol.clinicalObjective} />
            </section>

            <section id="why-this-matters" className="mb-8 scroll-mt-24">
              <h2 className="font-serif text-2xl text-navy mb-3">{heading("why-this-matters")}</h2>
              <ProtocolBlocks blocks={protocol.whyThisMatters} />
            </section>

            <hr className="border-warm-gray mb-8" />

            <section id="critical-control-points" className="mb-8 scroll-mt-24">
              <h2 className="font-serif text-2xl text-navy mb-4">{heading("critical-control-points")}</h2>
              <ul className="space-y-2.5 list-disc pl-5 marker:text-steel">
                {protocol.criticalControlPoints.map((c, i) => (
                  <li key={i} className="text-sm leading-relaxed text-text-primary">
                    {c}
                  </li>
                ))}
              </ul>
            </section>

            <section id="steps" className="mb-8 scroll-mt-24">
              <h2 className="font-serif text-2xl text-navy mb-5">{heading("steps")}</h2>
              <div className="space-y-7">
                {protocol.stages.map((stage) => (
                  <section key={stage.id} id={stage.id} aria-labelledby={`${stage.id}-h`} className="scroll-mt-24">
                    {Object.entries(protocol.legacyAnchors)
                      .filter(([, to]) => to === stage.id)
                      .map(([from]) => (
                        // Old links (/protocols/instrument-sterility#step-N) keep their fragment through the redirect.
                        <span key={from} id={from} className="block scroll-mt-24" aria-hidden="true" />
                      ))}
                    <h3 id={`${stage.id}-h`} className="font-serif text-lg font-medium text-navy mb-3 border-l-2 border-steel pl-3">
                      {stage.heading}
                    </h3>
                    <ProtocolBlocks blocks={stage.blocks} compact />
                  </section>
                ))}
              </div>
            </section>

            <section id="key-pitfalls" className="mb-8 scroll-mt-24">
              <h2 className="font-serif text-2xl text-navy mb-4">{heading("key-pitfalls")}</h2>
              <ProtocolBlocks blocks={protocol.pitfalls} compact />
            </section>

            <div id="what-actually-matters" className="scroll-mt-24">
              <CalloutBox title={heading("what-actually-matters")} headingLevel="h2">
                <ProtocolBlocks blocks={protocol.whatActuallyMatters} compact />
              </CalloutBox>
            </div>

            <div id="supporting-evidence" className="mt-8 scroll-mt-24">
              <CollapsibleSection title={heading("supporting-evidence")} headingLevel="h2">
                <div className="pt-3">
                  <ProtocolBlocks blocks={protocol.supportingEvidence} compact />
                </div>
              </CollapsibleSection>
            </div>
          </div>

          <aside className="lg:w-80 flex-shrink-0 no-print" aria-label="Protocol tools and related content">
            <div className="lg:sticky lg:top-24 space-y-6">
              <PrintButton />

              {uses.length > 0 && (
                <SidebarBox title="Clinical activities">
                  <ul className="space-y-2">
                    {uses.map((u) => (
                      <li key={u.href}>
                        <Link href={u.href} className="text-sm text-steel hover:text-navy leading-snug">
                          {u.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </SidebarBox>
              )}

              {sheets.length > 0 && (
                <SidebarBox title={sheets.length > 1 ? "Draft procedure sheets" : "Draft procedure sheet"}>
                  <p className="text-xs text-text-muted leading-relaxed mb-3">
                    Concise draft guidance adapted from Clinica Vezzoni procedures, also pending clinical approval.
                  </p>
                  <ul className="space-y-2">
                    {sheets.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} className="text-sm text-steel hover:text-navy leading-snug">
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </SidebarBox>
              )}

              {predecessors.length > 0 && (
                <SidebarBox title="Legacy protocols replaced">
                  <p className="text-xs text-text-muted leading-relaxed mb-3">
                    Earlier library versions, archived for reference during clinical review.
                  </p>
                  <ul className="space-y-2">
                    {predecessors.map((p) => (
                      <li key={p.slug}>
                        <Link href={legacyProtocolPath(p.slug)} className="text-sm text-steel hover:text-navy leading-snug">
                          {p.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </SidebarBox>
              )}

              <div className="card bg-white border border-warm-gray p-5">
                <a
                  href={`mailto:info@vetssi.com?subject=${editSubject}`}
                  className="flex items-center gap-2 text-sm text-text-muted hover:text-navy transition-colors"
                >
                  <Mail size={14} className="text-steel" aria-hidden="true" />
                  Suggest an edit
                </a>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </article>
  );
}
