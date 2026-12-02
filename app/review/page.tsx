import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { checklist, formatRevisionDate, getReviewNotes, procedures, statusLabel } from "@/lib/sheets";
import { isPublicRelease } from "@/lib/site";
import { Breadcrumbs, Container } from "@/components/v2/ui";
import { posters } from "@/content/posters";
import { topics } from "@/content/topics.mjs";
import { destinationLabel, topicPath } from "@/lib/catalog";

/**
 * Preview-only page for the clinical reviewer: approval status per sheet and
 * the targeted review questions from content/sheets/clinical-review.md.
 * The questions are not clinical instructions. This route does not exist on a
 * public release build.
 */
export const metadata: Metadata = {
  title: "Clinical review",
  robots: { index: false, follow: false },
};

export default function ReviewPage() {
  if (isPublicRelease) notFound();

  const notes = getReviewNotes();
  const sheets = [
    ...procedures.map((p) => ({ number: p.number, title: p.title, href: `/procedures/${p.slug}`, release: p })),
    { number: checklist.number, title: checklist.title, href: "/checklist", release: checklist },
  ];
  const questionFor = (n: string) => notes.rows.find((r) => r.sheet === n)?.question;

  return (
    <>
      <section className="bg-white border-b border-warm-gray">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Clinical review" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="eyebrow text-steel mb-3">Review preview only — not part of the public site</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-navy leading-tight mb-5">
              Clinical review
            </h1>
            <div className="space-y-3 text-text-muted leading-relaxed">
              <p>
                Please review the working preview and the targeted changes
                below, rather than re-reviewing the evidence.
              </p>
              {/* The source note's "Ask Aldo…" sentence is an internal
                  instruction, reworded above for the reviewer. */}
              {notes.intro.map((t, i) => (
                <p key={i}>
                  {t
                    .split(/(?<=\.)\s+/)
                    .filter((s) => !s.startsWith("Ask "))
                    .join(" ")}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-12 sm:py-16">
        <p className="mb-8 max-w-3xl text-sm border-l-[3px] border-[#E2C596] bg-[#FAF0E2] text-[#6B4A12] px-4 py-3">
          The questions below are reviewer notes about proposed changes. They are
          not approved clinical instructions.
        </p>

        <div className="overflow-x-auto border border-warm-gray bg-white">
          <table className="w-full text-sm text-left">
            <caption className="sr-only">Approval status and review questions per sheet</caption>
            <thead className="bg-cream text-text-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Sheet</th>
                <th scope="col" className="px-4 py-3 font-medium">Revision</th>
                <th scope="col" className="px-4 py-3 font-medium">Status</th>
                <th scope="col" className="px-4 py-3 font-medium">Proposed change / question</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warm-gray align-top">
              {sheets.map((s) => (
                <tr key={s.number}>
                  <th scope="row" className="px-4 py-4 font-normal">
                    <span className="text-text-muted tabular-nums mr-2">{s.number}</span>
                    <Link href={s.href} className="text-steel underline underline-offset-2">
                      {s.title}
                    </Link>
                  </th>
                  <td className="px-4 py-4 whitespace-nowrap">
                    {s.release.revision}
                    <span className="block text-xs text-text-muted">{formatRevisionDate(s.release.revisionDate)}</span>
                  </td>
                  <td className="px-4 py-4">{statusLabel(s.release.status)}</td>
                  <td className="px-4 py-4 leading-relaxed min-w-[20rem]">{questionFor(s.number) ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 max-w-3xl space-y-3 text-sm leading-relaxed">
          {notes.closing.map((t, i) => (
            <p key={i}>{t}</p>
          ))}
        </div>
        <section aria-labelledby="poster-review" className="mt-16">
          <h2 id="poster-review" className="font-serif text-3xl text-navy mb-3">Posters and topic links</h2>
          <div className="max-w-3xl space-y-3 text-sm leading-relaxed text-text-muted mb-6">
            <p>
              The poster text on each poster page is transcribed from the supplied drafts. Please confirm it matches
              the artwork.{" "}
              {posters.map((p) => `Poster ${p.number}: revision ${p.revision}, ${statusLabel(p.status).toLowerCase()}.`).join(" ")}
            </p>
            <p>
              Each QR label has a stable topic link. The destinations below are interim and can change without
              reprinting a poster. Rows marked partial or gap have no complete supporting content yet.
            </p>
          </div>
          <div className="overflow-x-auto border border-warm-gray bg-white">
            <table className="w-full text-sm text-left">
              <caption className="sr-only">Poster topic links, destinations and gaps</caption>
              <thead className="bg-cream text-text-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">Topic link</th>
                  <th scope="col" className="px-4 py-3 font-medium">Currently leads to</th>
                  <th scope="col" className="px-4 py-3 font-medium">Status</th>
                  <th scope="col" className="px-4 py-3 font-medium">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-gray align-top">
                {topics.map((t) => (
                  <tr key={t.slug}>
                    <th scope="row" className="px-4 py-3 font-normal whitespace-nowrap">
                      <a href={topicPath(t.slug)} className="text-steel underline underline-offset-2">
                        {topicPath(t.slug)}
                      </a>
                      <span className="block text-xs text-text-muted">
                        {t.label}
                        {t.qr ? " (QR)" : ""}
                      </span>
                    </th>
                    <td className="px-4 py-3">{destinationLabel(t.href)}</td>
                    <td className="px-4 py-3 capitalize">{t.status}</td>
                    <td className="px-4 py-3 leading-relaxed min-w-[16rem]">{t.note ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </Container>
    </>
  );
}
