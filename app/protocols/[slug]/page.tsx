import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { protocols, getProtocolBySlug, type ProtocolStep } from "@/data/protocols";
import { getPathwayBySlug } from "@/data/pathways";
import { getRoleBySlug } from "@/data/roles";
import { sheetLinks, usedIn } from "@/lib/catalog";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs, Container } from "@/components/v2/ui";
import PrintButton from "@/components/v2/PrintButton";
import MiddleBlock from "@/components/protocols/MiddleBlock";
import AudienceStepsTabs from "@/components/protocols/AudienceStepsTabs";
import CalloutBox from "@/components/protocols/CalloutBox";
import CollapsibleSection from "@/components/CollapsibleSection";
import LinkedProtocolList from "@/components/protocols/LinkedProtocolList";
import Tag from "@/components/protocols/Tag";
import LegacyProtocolNotice from "@/components/protocols/LegacyProtocolNotice";

// The 47 V1 protocols from `main`, restored unchanged at their original live
// URLs as the Clinical Protocol Library (decision D1). The page is re-skinned
// into the current layout; the clinical content is not edited. Links to the
// retired /contamination-pathways, /roles and /videos pages are dropped
// (decision D8); pathway and role names stay as plain labels.

export const dynamicParams = false;

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return protocols.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const protocol = getProtocolBySlug(params.slug);
  if (!protocol) return {};
  const path = `/protocols/${protocol.slug}`;
  const description = protocol.clinicalObjective.split(".")[0] + ".";
  return {
    title: protocol.title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${protocol.title} | VetSSI`, description, url: path, type: "article" },
    twitter: { card: "summary_large_image", title: `${protocol.title} | VetSSI`, description },
  };
}

const phaseConfig = {
  "pre-case-planning": { label: "Pre-Case Planning", className: "badge-pre-case-planning" },
  preoperative: { label: "Preoperative", className: "badge-preoperative" },
  intraoperative: { label: "Intraoperative", className: "badge-intraoperative" },
  postoperative: { label: "Postoperative", className: "badge-postoperative" },
};

function StepItem({ step, index }: { step: ProtocolStep; index: number }) {
  const number = (
    <span className="flex-shrink-0 w-7 h-7 bg-navy text-white text-xs font-medium flex items-center justify-center">
      {index + 1}
    </span>
  );
  if (typeof step === "string") {
    return (
      <li id={`step-${index + 1}`} className="flex gap-4 scroll-mt-24">
        {number}
        <p className="text-sm leading-relaxed text-text-primary pt-1">{step}</p>
      </li>
    );
  }
  return (
    <li id={`step-${index + 1}`} className="flex gap-4 scroll-mt-24">
      {number}
      <div className="pt-0.5">
        <p className="font-serif text-base font-medium text-navy mb-2">{step.title}</p>
        <ul className="space-y-1.5 ml-1">
          {step.details.map((d, j) => (
            <li key={j} className="text-sm leading-relaxed text-text-primary flex gap-2">
              <span aria-hidden="true" className="text-steel mt-1">·</span>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function SidebarBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card bg-white border border-warm-gray p-5">
      <h2 className="text-xs font-medium text-navy nav-link mb-4">{title}</h2>
      {children}
    </div>
  );
}

export default function ProtocolPage({ params }: Props) {
  const protocol = getProtocolBySlug(params.slug);
  if (!protocol) notFound();

  const config = phaseConfig[protocol.phase];
  const pathwayObjs = protocol.pathways
    .map((slug) => getPathwayBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const roleObjs = protocol.roles
    .map((slug) => getRoleBySlug(slug))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));
  const uses = usedIn(protocol.slug);
  const sheets = sheetLinks(protocol.slug);
  const editSubject = encodeURIComponent(`Suggest edit: ${protocol.title}`);
  const url = `${SITE_URL}/protocols/${protocol.slug}`;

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
      description: protocol.clinicalObjective.split(".")[0] + ".",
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
            <span className={`inline-block text-xs font-medium px-2.5 py-1 mb-4 ${config.className}`}>
              {config.label}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl text-navy leading-tight mb-6">{protocol.title}</h1>
            <div className="flex flex-wrap gap-2">
              {pathwayObjs.map((p) => (
                <Tag key={p.slug} label={p.name} variant="pathway" size="md" />
              ))}
              {roleObjs.map((r) => (
                <Tag key={r.slug} label={r.title.split(" / ")[0]} variant="role" size="md" />
              ))}
            </div>
          </div>
        </Container>
      </header>

      <Container className="py-10 sm:py-14">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="flex-1 min-w-0 max-w-3xl">
            <LegacyProtocolNotice />

            <section className="mt-10 mb-8">
              <h2 className="font-serif text-2xl text-navy mb-3">Clinical Objective</h2>
              <p className="leading-relaxed text-text-primary">{protocol.clinicalObjective}</p>
            </section>

            {protocol.whyThisMatters && (
              <section className="mb-8">
                <h2 className="font-serif text-2xl text-navy mb-3">Why This Matters</h2>
                <p className="leading-relaxed text-text-primary">{protocol.whyThisMatters}</p>
              </section>
            )}

            <hr className="border-warm-gray mb-8" />

            {protocol.criticalControlPoints.length > 0 && (
              <section className="mb-8">
                <h2 className="font-serif text-2xl text-navy mb-4">Critical Control Points</h2>
                <ul className="space-y-2.5 list-disc pl-5 marker:text-steel">
                  {protocol.criticalControlPoints.map((c, i) => (
                    <li key={i} className="text-sm leading-relaxed text-text-primary">
                      {c}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {protocol.middleBlock && <MiddleBlock block={protocol.middleBlock} />}

            {protocol.audienceVersions ? (
              <AudienceStepsTabs
                versions={protocol.audienceVersions}
                defaultSteps={protocol.steps}
                defaultPitfalls={protocol.pitfalls}
              />
            ) : (
              <>
                <section className="mb-8" id="steps">
                  <h2 className="font-serif text-2xl text-navy mb-5">Step-by-Step Protocol</h2>
                  <ol className="space-y-4">
                    {protocol.steps.map((step, i) => (
                      <StepItem key={i} step={step} index={i} />
                    ))}
                  </ol>
                </section>
                <section className="mb-8">
                  <h2 className="font-serif text-2xl text-navy mb-4">Key Pitfalls</h2>
                  <ul className="space-y-3 list-disc pl-5 marker:text-steel">
                    {protocol.pitfalls.map((pitfall, i) => (
                      <li key={i} className="text-sm leading-relaxed text-text-primary">
                        {pitfall}
                      </li>
                    ))}
                  </ul>
                </section>
              </>
            )}

            <CalloutBox title="What Actually Matters">
              <p>{protocol.expertInsight}</p>
            </CalloutBox>

            <div className="mt-8">
              <CollapsibleSection title="Supporting Evidence">
                <div className="space-y-4 pt-2">
                  {protocol.evidence.map((item, i) => (
                    <div key={i} className="border-b border-warm-gray pb-4 last:border-b-0 last:pb-0">
                      <p className="text-sm text-text-primary leading-relaxed mb-1">{item.citation}</p>
                      {item.doi && (
                        <p className="text-xs text-text-muted">
                          DOI:{" "}
                          <a
                            href={`https://doi.org/${item.doi}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-steel hover:underline"
                          >
                            {item.doi}
                          </a>
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </CollapsibleSection>
            </div>
          </div>

          <aside className="lg:w-80 flex-shrink-0 no-print" aria-label="Protocol tools and related content">
            <div className="lg:sticky lg:top-24 space-y-6">
              <PrintButton />

              {uses.length > 0 && (
                <SidebarBox title="Used in">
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
                    Newer draft guidance adapted from Clinica Vezzoni procedures, pending clinical approval. Where it
                    differs from this protocol, the difference is under clinical review.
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

              {protocol.relatedProtocols.length > 0 && (
                <SidebarBox title="Related Protocols">
                  <LinkedProtocolList protocolSlugs={protocol.relatedProtocols} />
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
