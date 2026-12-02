import Link from "next/link";
import { legacyProtocols } from "@/content/protocol-library.mjs";
import { getClinicalProtocol } from "@/lib/clinical-protocols";

/**
 * Archive notice for the 47 legacy (V1) protocols. With a slug it says whether
 * a revised protocol replaces this one (content/protocol-library.mjs). Shown on
 * every legacy page and on the archive index, and it prints.
 */
export default function LegacyProtocolNotice({ slug }: { slug?: string }) {
  const entry = slug ? legacyProtocols[slug] : undefined;
  const replacement = entry?.replacement ? getClinicalProtocol(entry.replacement) : undefined;
  const nearest = entry?.nearest ? getClinicalProtocol(entry.nearest) : undefined;

  let detail: React.ReactNode;
  if (!slug) {
    detail = (
      <>
        These protocols are archived for reference while the revised protocols are under clinical review. Where a
        revised protocol replaces one, its page says so.
      </>
    );
  } else if (replacement) {
    detail = (
      <>
        {entry!.status === "superseded" ? "Replaced by" : "Largely replaced by"} the revised protocol{" "}
        <Link href={`/protocols/${replacement.slug}`} className="underline underline-offset-2">
          {replacement.title}
        </Link>
        {entry!.status === "partially superseded"
          ? ". Parts of this protocol are not yet covered by the revised collection and remain under review."
          : "."}
      </>
    );
  } else {
    detail = (
      <>
        Not yet covered by the revised protocol collection; retained for reference and clinical review.
        {nearest ? (
          <>
            {" "}
            Closest revised protocol:{" "}
            <Link href={`/protocols/${nearest.slug}`} className="underline underline-offset-2">
              {nearest.title}
            </Link>
            .
          </>
        ) : null}
      </>
    );
  }

  return (
    <p
      role="note"
      className="sheet-draft-banner flex items-start gap-2 text-sm border border-[#E2C596] bg-[#FAF0E2] text-[#6B4A12] px-4 py-3"
    >
      <span aria-hidden="true" className="font-semibold leading-tight">
        !
      </span>
      <span>
        <strong className="font-semibold">Archived legacy protocol — not clinically approved.</strong> {detail}
      </span>
    </p>
  );
}
