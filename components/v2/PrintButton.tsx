"use client";

import { Printer } from "lucide-react";

/** Browser print / save as PDF. No PDF generation infrastructure. */
export default function PrintButton({ label = "Print or save as PDF" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 bg-navy text-white px-4 py-2.5 text-sm font-medium hover:bg-navy-mid transition-colors"
    >
      <Printer size={15} aria-hidden="true" />
      {label}
    </button>
  );
}
