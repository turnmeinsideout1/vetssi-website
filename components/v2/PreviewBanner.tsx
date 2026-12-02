import Link from "next/link";

/**
 * Site-wide notice on every non-public deploy. Each sheet also carries its own
 * draft banner, which is the one that prints.
 */
export default function PreviewBanner() {
  return (
    <div role="note" className="no-print bg-[#FAF0E2] border-b border-[#E2C596] text-[#6B4A12]">
      <p className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-2 text-xs sm:text-sm leading-snug">
        <strong className="font-semibold">Private review preview.</strong> The
        checklist, posters, instructions and procedure sheets are drafts pending
        clinical approval. Not for public release.{" "}
        <Link href="/review" className="underline underline-offset-2 whitespace-nowrap">
          Clinical review notes
        </Link>
      </p>
    </div>
  );
}
