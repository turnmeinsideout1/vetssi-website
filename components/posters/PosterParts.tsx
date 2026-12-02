import { ArrowRight, CheckCircle2, Download, ExternalLink } from "lucide-react";
import { posters, type Poster, type AdditionalActivity } from "@/content/posters";
import { topicBySlug, topicPath, protocolControlPoints, isExternal } from "@/lib/catalog";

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

export function DownloadLink({ href, label, ariaLabel }: { href: string; label: string; ariaLabel?: string }) {
  return (
    <a
      href={href}
      download
      aria-label={ariaLabel}
      className="no-print inline-flex items-center gap-2 bg-navy text-white px-4 py-2.5 text-sm font-medium hover:bg-navy-mid transition-colors"
    >
      <Download size={15} aria-hidden="true" />
      {label}
    </a>
  );
}

/**
 * One clinical activity card: title, check-marked actions and a single
 * View Protocol link. Mapping status, destinations and internal notes are
 * kept for /review and never shown here.
 */
function ActivityCard({
  id,
  heading,
  checks,
  index,
  href,
  externalHost,
  publicNote,
}: {
  id: string;
  heading: string;
  checks: string[];
  index: number | null;
  /** null: no protocol exists yet ("Protocol in development"). */
  href: string | null;
  /** Set when the link leads to an approved external resource. */
  externalHost?: string;
  publicNote?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 border border-warm-gray bg-white">
      <div className="p-5 sm:p-6">
        <h3 id={`${id}-h`} className="font-serif text-2xl text-navy leading-tight flex items-baseline gap-3">
          {index !== null ? (
            <span className="font-sans text-sm font-semibold text-white bg-navy w-7 h-7 inline-flex items-center justify-center shrink-0">
              {index}
            </span>
          ) : null}
          <span>{heading}</span>
        </h3>
        <ul className="mt-4 space-y-2.5">
          {checks.map((c) => (
            <li key={c} className="flex gap-2.5 leading-relaxed">
              <CheckCircle2 size={18} aria-hidden="true" className="text-steel shrink-0 mt-[3px]" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="no-print border-t border-warm-gray bg-cream/60 px-5 sm:px-6 py-3.5 text-sm">
        {href ? (
          // Plain <a>: /t/ links are server redirects and must stay identical to the QR destination.
          <a
            href={href}
            className="inline-flex items-center gap-1.5 font-medium text-steel hover:text-navy underline underline-offset-2"
          >
            View Protocol
            {externalHost ? <span className="font-normal text-text-muted">{" "}({externalHost})</span> : null}
            {externalHost ? (
              <ExternalLink size={14} aria-hidden="true" />
            ) : (
              <ArrowRight size={14} aria-hidden="true" />
            )}
            <span className="sr-only">: {heading}</span>
          </a>
        ) : (
          <p className="font-medium text-[#6B4A12]">Protocol in development</p>
        )}
        {publicNote ? <p className="mt-1.5 text-text-muted">{publicNote}</p> : null}
      </div>
    </section>
  );
}

/** An activity printed on the poster; its link is the same /t/ route as the QR code. */
export function PosterActivity({
  activity,
  index,
}: {
  activity: Poster["activities"][number];
  index: number | null;
}) {
  const topic = activity.topic ? topicBySlug[activity.topic] : undefined;
  return (
    <ActivityCard
      id={activity.id}
      heading={activity.heading}
      checks={activity.checks}
      index={index}
      href={topic && topic.status !== "gap" ? topicPath(topic.slug) : null}
      externalHost={topic && isExternal(topic.href) ? new URL(topic.href).host : undefined}
      publicNote={topic?.publicNote}
    />
  );
}

/**
 * An online-only activity; its actions are the Critical Control Points of its
 * library protocol. It links to that protocol, or to an approved external resource.
 */
export function AdditionalActivityCard({ activity }: { activity: AdditionalActivity }) {
  return (
    <ActivityCard
      id={activity.id}
      heading={activity.heading}
      checks={protocolControlPoints(activity.protocol)}
      index={null}
      href={activity.external ?? `/protocols/${activity.protocol}`}
      externalHost={activity.external ? new URL(activity.external).host : undefined}
      publicNote={activity.publicNote}
    />
  );
}
