"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const primaryNav = [
  { href: "/checklist", label: "Checklist" },
  { href: "/posters", label: "Posters" },
  { href: "/protocols", label: "Protocol Library" },
  { href: "/ssi-definitions", label: "SSI Definitions" },
  { href: "/about", label: "About" },
  { href: "/contributors", label: "Contributors" },
];

/** Shown in the mobile drawer: direct routes to each sheet and the retained tools. */
const secondaryNav = [
  { href: "/procedures", label: "Procedure sheets" },
  { href: "/procedures/instrument-cleaning-sterilization", label: "01 · Instrument Cleaning & Sterilization" },
  { href: "/procedures/patient-preparation", label: "02 · Patient Preparation" },
  { href: "/procedures/surgical-team-preparation", label: "03 · Surgical Team Preparation" },
  { href: "/procedures/intraoperative-measures", label: "04 · Intraoperative Measures" },
  { href: "/procedures/postoperative-measures", label: "05 · Postoperative Measures" },
  { href: "/ssi-definitions/wound-classification", label: "Wound Classification" },
  { href: "/ssi-definitions/surveillance", label: "Surveillance" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Close the drawer on navigation.
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Escape closes the drawer.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const isActive = (link: (typeof primaryNav)[number]) => {
    return pathname === link.href || pathname.startsWith(link.href + "/");
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-warm-gray no-print">
      <nav aria-label="Primary">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            <Link
              href="/"
              className="font-serif text-xl sm:text-2xl font-semibold text-navy shrink-0"
              style={{ letterSpacing: "0.18em" }}
            >
              VETSSI
            </Link>

            <ul className="hidden lg:flex items-center gap-5 2xl:gap-6">
              {primaryNav.map((link) => {
                const active = isActive(link);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`nav-link whitespace-nowrap transition-colors border-b-2 pb-0.5 ${
                        active
                          ? "text-navy border-steel"
                          : "text-text-muted border-transparent hover:text-navy"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-1 lg:hidden">
              <button
                ref={closeButtonRef}
                type="button"
                className="p-2 text-navy"
                onClick={() => setMobileOpen((v) => !v)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
              >
                {mobileOpen ? (
                  <X size={22} aria-hidden="true" />
                ) : (
                  <Menu size={22} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {mobileOpen ? (
          <div
            id="mobile-nav"
            className="lg:hidden bg-white border-t border-warm-gray max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <ul className="px-5 sm:px-6 py-4 flex flex-col">
              {primaryNav.map((link) => {
                const active = isActive(link);
                return (
                  <li key={link.href} className="border-b border-warm-gray/60 last:border-0">
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`block py-3.5 text-base ${
                        active ? "text-navy font-medium" : "text-text-muted"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="px-5 sm:px-6 pb-6 pt-4 border-t border-warm-gray bg-cream">
              <p className="eyebrow text-text-muted mb-3">Also in VetSSI</p>
              <ul className="flex flex-col gap-3">
                {secondaryNav.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-navy underline-offset-2 hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </nav>
    </header>
  );
}
