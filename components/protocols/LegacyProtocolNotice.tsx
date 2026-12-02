import Link from "next/link";

/**
 * Decision D1: the 47 V1 protocols are restored unchanged but labelled, because
 * some differ from the newer procedure sheets (docs/phase-a-audit-and-mapping.md §6).
 * Shown on every protocol page and on the library index, and it prints.
 */
export default function LegacyProtocolNotice({ compact = false }: { compact?: boolean }) {
  return (
    <p
      role="note"
      className="sheet-draft-banner flex items-start gap-2 text-sm border border-[#E2C596] bg-[#FAF0E2] text-[#6B4A12] px-4 py-3"
    >
      <span aria-hidden="true" className="font-semibold leading-tight">
        !
      </span>
      <span>
        <strong className="font-semibold">Legacy protocol — under clinical review.</strong>{" "}
        {compact
          ? "These protocols are being reviewed against the current procedure sheets."
          : "Parts of this protocol may differ from the current procedure sheets, which are also drafts pending clinical approval."}{" "}
        <Link href="/procedures" className="underline underline-offset-2 whitespace-nowrap">
          Procedure sheets
        </Link>
      </span>
    </p>
  );
}
