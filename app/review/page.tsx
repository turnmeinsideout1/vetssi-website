import Link from "next/link";
import { protocols as legacyLibrary } from "@/data/protocols";
import { legacyDestination, legacyProtocolPath, legacyProtocols } from "@/content/protocol-library.mjs";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { checklist, formatRevisionDate, getReviewNotes, procedures, statusLabel } from "@/lib/sheets";
import { isPublicRelease } from "@/lib/site";
import { Breadcrumbs, Container } from "@/components/v2/ui";
import { posters } from "@/content/posters";
import { topics } from "@/content/topics.mjs";
import { instructionTasks } from "@/content/instructions";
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
              Each poster&rsquo;s QR code leads to its poster page (https://vetssi.org/posters/&lt;poster&gt;). Each
              activity&rsquo;s View Protocol link uses a stable topic link; the destinations below can change
              without changing the poster. &ldquo;(QR)&rdquo; marks topics that had a per-activity QR code on the
              previous artwork. Each leads to a revised (V2) protocol;
              partial means a poster action is not fully addressed by it. CR numbers refer to
              docs/simplification-clinical-review.md; see also docs/VetSSI-Protocols-V2-Implementation-Report.md.
            </p>
          </div>
          <div className="overflow-x-auto border border-warm-gray bg-white">
            <table className="w-full text-sm text-left">
              <caption className="sr-only">Poster topic links, destinations and gaps</caption>
              <thead className="bg-cream text-text-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">Topic link</th>
                  <th scope="col" className="px-4 py-3 font-medium">Currently leads to</th>
                  <th scope="col" className="px-4 py-3 font-medium">Draft sheet section</th>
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
                    <td className="px-4 py-3">{t.sheet ? destinationLabel(t.sheet) : "—"}</td>
                    <td className="px-4 py-3 capitalize">{t.status}</td>
                    <td className="px-4 py-3 leading-relaxed min-w-[16rem]">{t.note ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="legacy-review" className="mt-16">
          <h2 id="legacy-review" className="font-serif text-3xl text-navy mb-3">Legacy protocols</h2>
          <p className="max-w-3xl text-sm leading-relaxed text-text-muted mb-6">
            The 47 legacy protocols are archived unchanged. Their old URLs redirect (307) to the revised protocol
            shown, or to the archived page where no revised protocol covers the topic yet. Two old URLs
            (sterile-field-maintenance, ssi-surveillance) are now served by the revised protocol of the same name.
          </p>
          <div className="overflow-x-auto border border-warm-gray bg-white">
            <table className="w-full text-sm text-left">
              <caption className="sr-only">Legacy protocols and their revised replacements</caption>
              <thead className="bg-cream text-text-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">Legacy protocol</th>
                  <th scope="col" className="px-4 py-3 font-medium">Status</th>
                  <th scope="col" className="px-4 py-3 font-medium">Old URL now leads to</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-gray align-top">
                {legacyLibrary.map((lp) => {
                  const e = legacyProtocols[lp.slug];
                  return (
                    <tr key={lp.slug}>
                      <th scope="row" className="px-4 py-3 font-normal">
                        <Link href={legacyProtocolPath(lp.slug)} className="text-steel underline underline-offset-2">
                          {lp.title}
                        </Link>
                      </th>
                      <td className="px-4 py-3 capitalize">{e.status}</td>
                      <td className="px-4 py-3">{destinationLabel(legacyDestination(lp.slug))}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="instruction-review" className="mt-16">
          <h2 id="instruction-review" className="font-serif text-3xl text-navy mb-3">
            Former sequential instructions
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-text-muted mb-6">
            The standalone Instructions page was retired. Each of its twelve tasks is now reached from a poster
            activity or an Additional Clinical Activity. Its source text is unchanged at the link shown.
          </p>
          <div className="overflow-x-auto border border-warm-gray bg-white">
            <table className="w-full text-sm text-left">
              <caption className="sr-only">Where each former sequential instruction is now reached from</caption>
              <thead className="bg-cream text-text-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">Instruction</th>
                  <th scope="col" className="px-4 py-3 font-medium">Source text</th>
                  <th scope="col" className="px-4 py-3 font-medium">Reached from</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-gray align-top">
                {instructionTasks.map((task) => {
                  const src =
                    task.source.kind === "sheet"
                      ? task.source.sections.map((id) => `/procedures/${task.source.slug}#${id}`)
                      : [`/protocols/legacy/${task.source.slug}`];
                  return (
                    <tr key={task.slug}>
                      <th scope="row" className="px-4 py-3 font-normal">{task.title}</th>
                      <td className="px-4 py-3">
                        {src.map((href) => (
                          <Link key={href} href={href} className="block text-steel underline underline-offset-2">
                            {destinationLabel(href)}
                          </Link>
                        ))}
                      </td>
                      <td className="px-4 py-3">
                        {task.reachedFrom.map((r) => {
                          const poster = posters.find((p) => p.slug === r.poster)!;
                          const extra = poster.additional?.find((a) => a.id === r.activity);
                          const heading = extra?.heading ?? poster.activities.find((a) => a.id === r.activity)!.heading;
                          return (
                            <Link
                              key={`${r.poster}#${r.activity}`}
                              href={`/posters/${r.poster}#${r.activity}`}
                              className="block text-steel underline underline-offset-2"
                            >
                              Poster {poster.number} · {heading}
                              {extra ? " (additional)" : ""}
                            </Link>
                          );
                        })}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </Container>
    </>
  );
}
