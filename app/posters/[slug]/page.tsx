import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { posters, getPoster } from "@/content/posters";
import { formatRevisionDate, statusLabel } from "@/lib/sheets";
import { Breadcrumbs, Container } from "@/components/v2/ui";
import {
  AdditionalActivityCard,
  DownloadLink,
  PosterActivity,
  PosterDraftBanner,
} from "@/components/posters/PosterParts";

export const dynamicParams = false;

export function generateStaticParams() {
  return posters.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPoster(params.slug);
  if (!p) return {};
  return {
    title: `${p.title} poster`,
    description: `Clinical poster ${p.number} for the ${p.location.toLowerCase()}: ${p.objective}`,
    alternates: { canonical: `/posters/${p.slug}` },
  };
}

export default function PosterPage({ params }: { params: { slug: string } }) {
  const poster = getPoster(params.slug);
  if (!poster) notFound();

  const i = posters.indexOf(poster);
  const prev = posters[i - 1];
  const next = posters[i + 1];
  let n = poster.leadNumbered ? 1 : 0;

  return (
    <article>
      <header className="bg-white border-b border-warm-gray">
        <Container className="py-10 sm:py-12">
          <Breadcrumbs
            trail={[
              { label: "Home", href: "/" },
              { label: "Clinical Posters", href: "/posters" },
              { label: poster.title },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <p className="eyebrow text-steel mb-3">
              Poster {poster.number} of {posters.length} · {poster.location}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-navy leading-tight mb-4">{poster.title}</h1>
            <p className="text-xl text-text-muted leading-relaxed mb-6">{poster.objective}</p>
            <p className="sheet-meta text-sm text-text-muted mb-8">
              Revision {poster.revision} · {formatRevisionDate(poster.revisionDate)} · {statusLabel(poster.status)}
            </p>
            <DownloadLink href={poster.image.src} label="Download Poster" />
          </div>
        </Container>
      </header>

      <Container className="py-10 sm:py-14">
        <PosterDraftBanner poster={poster} />

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,5fr),minmax(0,6fr)] items-start">
          <figure className="lg:sticky lg:top-24">
            <a href={poster.image.src} className="block border border-warm-gray bg-white" title="Open full size">
              <Image
                src={poster.image.src}
                width={poster.image.width}
                height={poster.image.height}
                alt={`Poster ${poster.number}: ${poster.title}. The poster's text is reproduced on this page.`}
                sizes="(min-width: 1024px) 480px, 100vw"
                priority
                className="w-full h-auto"
              />
            </a>
            <figcaption className="mt-3 text-xs text-text-muted">
              Draft artwork. Select the image to open it at full size. The poster&rsquo;s QR code leads to this
              page.
            </figcaption>
          </figure>

          <div className="space-y-5">
            <h2 className="eyebrow text-steel">Activities on the poster</h2>
            {poster.lead ? (
              <p className="font-serif text-2xl sm:text-3xl text-navy leading-snug border-l-[3px] border-steel pl-5 py-1 flex items-baseline gap-3">
                {poster.leadNumbered ? (
                  <span className="font-sans text-sm font-semibold text-white bg-navy w-7 h-7 inline-flex items-center justify-center shrink-0">
                    1
                  </span>
                ) : null}
                <span>{poster.lead}</span>
              </p>
            ) : null}
            {poster.activities.map((a) => (
              <PosterActivity key={a.id} activity={a} index={a.numbered ? ++n : null} />
            ))}
            {poster.closing ? (
              <p className="font-serif text-xl text-navy leading-snug border-l-[3px] border-steel pl-5 py-1">
                {poster.closing}
              </p>
            ) : null}
            {poster.additional?.length ? (
              <section aria-labelledby="additional-h" className="pt-8 space-y-5">
                <div>
                  <h2 id="additional-h" className="font-serif text-3xl text-navy leading-tight">
                    Additional Clinical Activities
                  </h2>
                  <p className="mt-2 text-text-muted leading-relaxed">
                    Also performed in this location but not shown on the printed poster. The key points are the
                    critical control points of the related protocol in the Clinical Protocol Library.
                  </p>
                </div>
                {poster.additional.map((a) => (
                  <AdditionalActivityCard key={a.id} activity={a} />
                ))}
              </section>
            ) : null}
          </div>
        </div>

        <nav aria-label="Other posters" className="no-print mt-14 grid gap-4 sm:grid-cols-2">
          {prev ? (
            <Link href={`/posters/${prev.slug}`} className="border border-warm-gray bg-white p-5 hover:border-steel transition-colors">
              <span className="eyebrow text-text-muted block mb-1">← Previous · Poster {prev.number}</span>
              <span className="font-serif text-xl text-navy">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/posters/${next.slug}`} className="border border-warm-gray bg-white p-5 hover:border-steel transition-colors sm:text-right">
              <span className="eyebrow text-text-muted block mb-1">Next · Poster {next.number} →</span>
              <span className="font-serif text-xl text-navy">{next.title}</span>
            </Link>
          ) : (
            <Link href="/posters" className="border border-warm-gray bg-white p-5 hover:border-steel transition-colors sm:text-right">
              <span className="eyebrow text-text-muted block mb-1">All posters →</span>
              <span className="font-serif text-xl text-navy">Clinical Posters</span>
            </Link>
          )}
        </nav>
      </Container>
    </article>
  );
}
