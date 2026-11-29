"use client";

import { useState } from "react";
import { Printer, RotateCcw } from "lucide-react";
import type { ChecklistStage } from "@/lib/sheets";

/**
 * The surgical safety checklist.
 *
 * Tick state is React state only: never persisted, transmitted or logged, and
 * cleared on reload. Patient fields are blank lines for the printed copy, not
 * inputs, so no patient information can be entered on the page. Print always
 * shows empty boxes, so a printout is a blank checklist, not a record.
 */
export default function SafetyChecklist({
  stages,
  printableFields,
}: {
  stages: ChecklistStage[];
  printableFields: string[];
}) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const total = stages.reduce((n, s) => n + s.items.length, 0);
  const done = Object.values(checked).filter(Boolean).length;

  const toggle = (id: string) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  const reset = () => {
    if (done === 0) return;
    if (window.confirm("Clear all ticks on this checklist?")) setChecked({});
  };

  return (
    <div className="checklist-sheet">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-6">
        <p className="text-sm text-text-muted" aria-live="polite">
          {done} of {total} checks ticked
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={reset}
            disabled={done === 0}
            className="inline-flex items-center gap-2 border border-warm-gray bg-white text-text-muted px-3 py-2 text-sm hover:text-navy hover:border-navy transition-colors disabled:opacity-50 disabled:hover:text-text-muted disabled:hover:border-warm-gray"
          >
            <RotateCcw size={14} aria-hidden="true" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 bg-navy text-white px-4 py-2 text-sm font-medium hover:bg-navy-mid transition-colors"
          >
            <Printer size={14} aria-hidden="true" />
            Print blank checklist
          </button>
        </div>
      </div>

      <section aria-labelledby="patient-fields" className="checklist-fields border border-warm-gray bg-white px-5 py-5">
        <h2 id="patient-fields" className="eyebrow text-steel mb-1">
          Patient and procedure
        </h2>
        <p className="no-print text-xs text-text-muted mb-4">
          Blank fields for the printed copy. Do not enter patient information on
          this page.
        </p>
        <dl className="grid gap-x-6 gap-y-3 grid-cols-2 sm:grid-cols-3 print:grid-cols-3">
          {printableFields.map((field) => (
            <div key={field} className="flex flex-col">
              <dt className="text-xs text-text-muted">{field}</dt>
              <dd aria-hidden="true" className="checklist-blank border-b border-text-muted/60 h-7" />
            </div>
          ))}
        </dl>
      </section>

      <div className="checklist-stages mt-6 grid gap-5 lg:grid-cols-3 print:grid-cols-3">
        {stages.map((stage) => {
          const stageDone = stage.items.filter((i) => checked[i.id]).length;
          return (
            <fieldset key={stage.id} className="checklist-stage border border-warm-gray border-t-[3px] border-t-navy bg-white min-w-0">
              <legend className="sr-only">
                {stage.name}, {stage.timing}
              </legend>
              <div className="px-5 pt-4 pb-3 border-b border-warm-gray">
                <h3 className="font-serif text-2xl text-navy leading-none tracking-wide">{stage.name}</h3>
                <p className="text-sm text-text-muted mt-1.5 flex justify-between gap-2">
                  <span>{stage.timing}</span>
                  <span className="no-print tabular-nums" aria-hidden="true">
                    {stageDone}/{stage.items.length}
                  </span>
                </p>
              </div>
              <ul className="divide-y divide-warm-gray">
                {stage.items.map((item) => (
                  <li key={item.id}>
                    <label className="flex items-start gap-3 px-5 py-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(checked[item.id])}
                        onChange={() => toggle(item.id)}
                        className="print-checkbox mt-0.5 h-4 w-4 shrink-0 accent-navy cursor-pointer"
                      />
                      <span className="text-sm leading-snug text-text-primary">{item.text}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>
          );
        })}
      </div>

      <div className="checklist-notice mt-6 border border-warm-gray bg-cream/60 px-5 py-4">
        <p className="text-xs text-text-muted leading-relaxed">
          <strong className="font-semibold text-text-primary">
            This checklist supports team communication; completing it does not
            by itself guarantee patient safety or prevent infection.
          </strong>{" "}
          <span className="no-print">
            Ticks on this page are temporary: nothing is saved or sent, and they
            clear when you reload or leave the page. Using it here does not
            create a clinical record; use your hospital&rsquo;s own
            documentation for that.
          </span>
        </p>
      </div>
    </div>
  );
}
