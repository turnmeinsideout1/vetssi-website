import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { posters, POSTER_COLLECTION_ZIP } from "@/content/posters";
import { Breadcrumbs, Container } from "@/components/v2/ui";
import { DownloadLink, PosterDraftBanner } from "@/components/posters/PosterParts";

export const metadata: Metadata = {
  title: "Clinical Posters",
  description:
    "Six location-specific clinical posters that reinforce essential SSI prevention practices where they are performed. Preview and download without registration.",
  alternates: { canonical: "/posters" },
};

export default function PostersPage() {
  return (
    <>
      <header className="bg-white border-b border-warm-gray">
        <Container className="py-10 sm:py-12">
          <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Clinical Posters" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="eyebrow text-steel mb-3">Location-specific</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-navy leading-tight mb-5">Clinical Posters</h1>
            <p className="text-lg text-text-muted leading-relaxed mb-8">
              Six posters that reinforce essential practices at the locations where they are performed,
              in surgical workflow order. The poster tells you what to do; each activity links to how and why.
            </p>
            <DownloadLink href={POSTER_COLLECTION_ZIP} label="Download all six posters (ZIP)" />
          </div>
        </Container>
      </header>

      <Container className="py-10 sm:py-14">
        <PosterDraftBanner />
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posters.map((p) => (
            <li key={p.slug} className="flex flex-col border border-warm-gray bg-white">
              <Link href={`/posters/${p.slug}`} className="group block">
                <Image
                  src={p.image.src}
                  width={p.image.width}
                  height={p.image.height}
                  alt=""
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="w-full h-auto border-b border-warm-gray"
                />
                <div className="p-5">
                  <p className="eyebrow text-steel mb-1">
                    Poster {p.number} · {p.location}
                  </p>
                  <h2 className="font-serif text-2xl text-navy leading-tight group-hover:text-steel transition-colors">
                    {p.title}
                  </h2>
                  <p className="mt-2 text-sm text-text-muted leading-relaxed">{p.objective}</p>
                </div>
              </Link>
              <div className="mt-auto px-5 pb-5 flex flex-wrap gap-3">
                <Link
                  href={`/posters/${p.slug}`}
                  className="inline-flex items-center gap-2 border border-navy text-navy px-4 py-2.5 text-sm font-medium hover:bg-navy hover:text-white transition-colors"
                >
                  View activities
                </Link>
                <a
                  href={p.image.src}
                  download
                  className="inline-flex items-center gap-2 text-sm font-medium text-steel hover:text-navy underline underline-offset-2 px-1 py-2.5"
                  aria-label={`Download poster ${p.number}: ${p.title}`}
                >
                  Download
                </a>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </>
  );
}
