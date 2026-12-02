import Link from "next/link";
import { CheckCircle2, Download } from "lucide-react";
import { posters, type Poster } from "@/content/posters";
import { topicBySlug, topicPath, protocolLinks, destinationLabel } from "@/lib/catalog";
import { SITE_URL } from "@/lib/site";

/** Draft notice for posters; it disappears per poster when approval is recorded. */
export function PosterDraftBanner({ poster }: { poster?: Poster }) {
  const approved = poster ? poster.status === "approved" : posters.every((p) => p.status === "approved");
  if (approved) return null;
  return (
    <p
      role="note"
      className="sheet-draft-banner flex items-start gap-2 text-sm border border-[#E2C596] bg-[#FAF0E2] text-[#6B4A12] px-4 py-3"
    >
      <span aria-hidden="true" className="font-semibold leading-tight">
        !
      </span>
      <span>
        <strong className="font-semibold">Clinical review draft — not for clinical use.</strong>{" "}
        {poster ? "This poster is" : "These posters are"} preliminary and pending clinical approval. QR codes
        shown in the artwork are placeholders and are not functional.
      </span>
    </p>
  );
}

export function DownloadLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      download
      className="no-print inline-flex items-center gap-2 bg-navy text-white px-4 py-2.5 text-sm font-medium hover:bg-navy-mid transition-colors"
    >
      <Download size={15} aria-hidden="true" />
      {label}
    </a>
  );
}

const statusText = {
  direct: null,
  partial: "Supporting content partly available",
  gap: "Detailed guidance in development",
} as const;

/** One poster activity as native, searchable page content. */
export function PosterActivity({
  activity,
  index,
}: {
  activity: Poster["activities"][number];
  index: number | null;
}) {
  const topic = activity.topic ? topicBySlug[activity.topic] : undefined;
  return (
    <section id={activity.id} aria-labelledby={`${activity.id}-h`} className="scroll-mt-24 border border-warm-gray bg-white">
      <div className="p-5 sm:p-6">
        <h2 id={`${activity.id}-h`} className="font-serif text-2xl text-navy leading-tight flex items-baseline gap-3">
          {index !== null ? (
            <span className="font-sans text-sm font-semibold text-white bg-navy w-7 h-7 inline-flex items-center justify-center shrink-0">
              {index}
            </span>
          ) : null}
          <span>{activity.heading}</span>
        </h2>
        <ul className="mt-4 space-y-2.5">
          {activity.checks.map((c) => (
            <li key={c} className="flex gap-2.5 leading-relaxed">
              <CheckCircle2 size={18} aria-hidden="true" className="text-steel shrink-0 mt-[3px]" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </div>
      {topic ? (
        <div className="border-t border-warm-gray bg-cream/60 px-5 sm:px-6 py-4 text-sm space-y-2">
          <p>
            {/* Plain <a>: /t/ links are server redirects and must stay identical to the QR destination. */}
            <a href={topicPath(topic.slug)} className="font-medium text-steel hover:text-navy underline underline-offset-2">
              Learn more: {topic.qr ? topic.label : activity.heading}
            </a>
            <span className="text-text-muted"> · {destinationLabel(topic.href)}</span>
          </p>
          {topic.protocols.length > 0 ? (
            <p className="text-text-muted">
              Further reading:{" "}
              {protocolLinks(topic.protocols).map((p, i) => (
                <span key={p.slug}>
                  {i > 0 ? ", " : ""}
                  <Link href={p.href} className="text-steel hover:text-navy underline-offset-2 hover:underline">
                    {p.title}
                  </Link>
                </span>
              ))}
            </p>
          ) : null}
          {statusText[topic.status] ? (
            <p className="text-[#6B4A12]">
              <strong className="font-semibold">{statusText[topic.status]}.</strong> {topic.note}
            </p>
          ) : null}
          {topic.qr ? (
            <p className="eyebrow text-text-muted pt-1">
              QR topic link: {new URL(SITE_URL).host}{topicPath(topic.slug)}
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
