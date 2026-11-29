import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProcedure, procedures } from "@/lib/sheets";
import { Breadcrumbs, Container } from "@/components/v2/ui";
import PrintButton from "@/components/v2/PrintButton";
import {
  ReleaseMeta,
  SheetBlocks,
  SheetDraftBanner,
  SheetMedia,
} from "@/components/v2/SheetParts";

export const dynamicParams = false;

/** Sheets with more sections than this get an "On this page" list. */
const ANCHOR_NAV_MIN_SECTIONS = 5;

export function generateStaticParams() {
  return procedures.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const sheet = getProcedure(params.slug);
  if (!sheet) return {};
  const path = `/procedures/${sheet.slug}`;
  return {
    title: sheet.title,
    description: `Procedure sheet ${sheet.number}: ${sheet.title}. ${sheet.statusLine}.`,
    alternates: { canonical: path },
    openGraph: { title: sheet.title, url: path, type: "article" },
  };
}

export default function ProcedurePage({ params }: { params: { slug: string } }) {
  const sheet = getProcedure(params.slug);
  if (!sheet) notFound();

  const index = procedures.indexOf(sheet);
  const prev = procedures[index - 1];
  const next = procedures[index + 1];
  const showAnchorNav = sheet.sections.length >= ANCHOR_NAV_MIN_SECTIONS;

  return (
    <article>
      <header className="bg-white border-b border-warm-gray">
        <Container className="py-10 sm:py-12">
          <Breadcrumbs
            trail={[
              { label: "Home", href: "/" },
              { label: "Procedures", href: "/procedures" },
              { label: sheet.title },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <p className="eyebrow text-steel mb-3">Procedure sheet {sheet.number}</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-navy leading-tight mb-8">
              {sheet.title}
            </h1>
            <ReleaseMeta
              team={sheet.team}
              revision={sheet.revision}
              revisionDate={sheet.revisionDate}
              status={sheet.status}
              approval={sheet.approval}
            />
            <div className="mt-8">
              <PrintButton />
            </div>
          </div>
        </Container>
      </header>

      <Container className="py-10 sm:py-14">
        <div className="max-w-3xl">
          <SheetDraftBanner status={sheet.status} statusLine={sheet.statusLine} />

          {showAnchorNav ? (
            <nav aria-label="On this page" className="no-print mt-10 border-l-[3px] border-steel-light pl-5">
              <p className="eyebrow text-text-muted mb-3">On this page</p>
              <ol className="grid gap-x-8 gap-y-2 sm:grid-cols-2 text-sm">
                {sheet.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-steel hover:text-navy underline-offset-2 hover:underline">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <div className="mt-12 space-y-12 sheet-sections">
            {sheet.sections.map((s) => (
              <section key={s.id} aria-labelledby={s.id} className="print-break-avoid-heading">
                <h2 id={s.id} className="font-serif text-2xl sm:text-3xl text-navy leading-tight mb-5">
                  {s.heading}
                </h2>
                <SheetBlocks blocks={s.blocks} />
              </section>
            ))}

            <SheetMedia media={sheet.media} />
          </div>

          {/* Not <footer>: the print stylesheet hides footers, and this must print. */}
          <div className="mt-14 border-t border-warm-gray pt-6 space-y-2">
            <p className="eyebrow text-text-muted">Manuscript reference and attribution</p>
            <p className="text-sm text-text-primary leading-relaxed">{sheet.source}</p>
            <p className="hidden print:block text-xs mt-4">
              VetSSI · Procedure sheet {sheet.number} · Revision {sheet.revision} ·{" "}
              {sheet.status === "approved" ? "Clinically approved" : "Draft — pending clinical approval"}
            </p>
          </div>

          <nav aria-label="Other procedure sheets" className="no-print mt-14 grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link href={`/procedures/${prev.slug}`} className="border border-warm-gray bg-white p-5 hover:border-steel transition-colors">
                <span className="eyebrow text-text-muted block mb-1">← Previous · {prev.number}</span>
                <span className="font-serif text-xl text-navy">{prev.title}</span>
              </Link>
            ) : <span />}
            {next ? (
              <Link href={`/procedures/${next.slug}`} className="border border-warm-gray bg-white p-5 hover:border-steel transition-colors sm:text-right">
                <span className="eyebrow text-text-muted block mb-1">Next · {next.number} →</span>
                <span className="font-serif text-xl text-navy">{next.title}</span>
              </Link>
            ) : (
              <Link href="/checklist" className="border border-warm-gray bg-white p-5 hover:border-steel transition-colors sm:text-right">
                <span className="eyebrow text-text-muted block mb-1">Next →</span>
                <span className="font-serif text-xl text-navy">Surgical Safety Checklist</span>
              </Link>
            )}
          </nav>
        </div>
      </Container>
    </article>
  );
}
