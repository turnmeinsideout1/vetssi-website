"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

interface CollapsibleSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  /** Wrap the toggle in a heading so the section appears in heading navigation. */
  headingLevel?: "h2" | "h3";
}

export default function CollapsibleSection({
  title,
  children,
  defaultOpen = false,
  headingLevel,
}: CollapsibleSectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  const button = (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-cream transition-colors"
      aria-expanded={open}
      aria-controls={panelId}
    >
      <span className="font-serif text-base font-medium text-navy">{title}</span>
      <ChevronDown
        size={18}
        aria-hidden="true"
        className={`text-steel-light flex-shrink-0 transition-transform no-print ${open ? "rotate-180" : ""}`}
      />
    </button>
  );
  const Heading = headingLevel;

  return (
    <div className="border border-warm-gray">
      {Heading ? <Heading className="m-0 font-normal">{button}</Heading> : button}

      {/* Always rendered, so the content is in the page HTML and in print; hidden on screen until opened. */}
      <div id={panelId} className={`px-5 pb-5 pt-1 border-t border-warm-gray ${open ? "" : "hidden print:block"}`}>
        {children}
      </div>
    </div>
  );
}
