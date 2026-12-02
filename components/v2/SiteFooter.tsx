import Link from "next/link";

const practiceLinks = [
  { href: "/checklist", label: "Surgical Safety Checklist" },
  { href: "/posters", label: "Clinical Posters" },
  { href: "/instructions", label: "Sequential Instructions" },
  { href: "/protocols", label: "Clinical Protocol Library" },
  { href: "/procedures", label: "Procedure Sheets" },
];

const terminologyLinks = [
  { href: "/ssi-definitions", label: "SSI Definitions" },
  { href: "/ssi-definitions/wound-classification", label: "Wound Classification" },
  { href: "/ssi-definitions/surveillance", label: "Surveillance" },
];

const aboutLinks = [
  { href: "/about", label: "About VetSSI" },
  { href: "/contributors", label: "Contributors" },
];

function LinkColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="eyebrow text-white/40 mb-4 font-sans">{title}</h2>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm text-white/70 hover:text-white transition-colors">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteFooter() {
  return (
    <footer className="bg-navy text-white no-print mt-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="font-serif text-2xl font-semibold mb-3" style={{ letterSpacing: "0.18em" }}>
              VETSSI
            </div>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Practical procedures and checklists for surgical site infection
              prevention in veterinary surgery.
            </p>
          </div>
          <LinkColumn title="Practice" links={practiceLinks} />
          <LinkColumn title="Terminology" links={terminologyLinks} />
          <LinkColumn title="About" links={aboutLinks} />
        </div>

        <div className="border-t border-white/10 pt-8 space-y-4">
          {/* Scoped deliberately: the sheets are draft; the SSI Definitions
              derive from a published consensus. */}
          <div className="max-w-3xl space-y-2">
            <p className="text-sm text-[#F0C98A] leading-relaxed">
              The procedure sheets and the surgical safety checklist are drafts
              pending clinical approval and should not yet be treated as
              finalized clinical procedures.
            </p>
            <p className="text-sm text-white/60 leading-relaxed">
              The SSI Definitions are derived from a published international
              expert consensus and are attributed to it throughout.
            </p>
          </div>
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <p className="text-xs text-white/40 leading-relaxed max-w-2xl">
              This resource provides educational content for veterinary
              professionals. It does not replace patient-specific clinical
              judgment, and it does not override applicable regulatory
              requirements or a hospital&rsquo;s own protocols. VetSSI is a
              noncommercial initiative and does not promote commercial products.
            </p>
            <p className="text-xs text-white/30 whitespace-nowrap">© {new Date().getFullYear()} VetSSI</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
