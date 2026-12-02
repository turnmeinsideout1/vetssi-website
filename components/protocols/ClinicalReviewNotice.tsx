/**
 * Draft status of a revised protocol. Every revised protocol shows it until
 * clinical approval is recorded; the status wording comes from the source file.
 * Uses the existing draft-banner style, and it prints.
 */
export default function ClinicalReviewNotice({
  status,
  version,
  date,
}: {
  status?: string;
  version?: string;
  date?: string;
}) {
  return (
    <div
      role="note"
      className="sheet-draft-banner flex items-start gap-2 text-sm border border-[#E2C596] bg-[#FAF0E2] text-[#6B4A12] px-4 py-3"
    >
      <span aria-hidden="true" className="font-semibold leading-tight">
        !
      </span>
      <div className="space-y-1">
        <p>
          <strong className="font-semibold">Draft for clinical review — not clinically approved.</strong>{" "}
          {status
            ? "This revised protocol is under review by Dr Aldo Vezzoni and the clinical contributors."
            : "The revised protocols are under review by Dr Aldo Vezzoni and the clinical contributors."}
        </p>
        {status ? (
          <p>
            Status: {status}.{version ? ` Version ${version}${date ? `, ${date}` : ""}.` : ""}
          </p>
        ) : null}
      </div>
    </div>
  );
}
