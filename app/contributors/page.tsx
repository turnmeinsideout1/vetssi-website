import PageHeader from "@/components/PageHeader";
import ContributorCard from "@/components/ContributorCard";
import { getFoundingContributors, getContributingExperts } from "@/data/contributors";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Expert Contributors",
  description:
    "The veterinary surgeons and specialists who contribute to VETSSI's evidence-based SSI prevention protocols.",
  alternates: { canonical: "/contributors" },
  openGraph: { title: "Expert Contributors | VETSSI", url: "/contributors" },
};

export default function ContributorsPage() {
  const founding = getFoundingContributors();
  const contributing = getContributingExperts();

  return (
    <>
      <PageHeader
        title="Expert Contributors"
        subtitle="VETSSI is built on the expertise of leading veterinary surgeons worldwide"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Founding contributors — stacked, each rendered with the featured card treatment */}
        {founding.length > 0 && (
          <div className="mb-12">
            <p className="nav-link text-steel mb-4">Founding Contributors</p>
            <div className="space-y-6">
              {founding.map((contributor) => (
                <ContributorCard key={contributor.id} contributor={contributor} featured />
              ))}
            </div>
          </div>
        )}

        {/* Contributing experts */}
        <div className="mb-16">
          <p className="nav-link text-steel mb-4">Contributing Experts</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contributing.map((contributor) => (
              <ContributorCard key={contributor.id} contributor={contributor} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
