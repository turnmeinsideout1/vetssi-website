import { Lightbulb } from "lucide-react";

interface CalloutBoxProps {
  title?: string;
  children: React.ReactNode;
  /** Render the title as a heading (for pages where the callout is a section). */
  headingLevel?: "h2" | "h3";
}

export default function CalloutBox({ title = "What Actually Matters", children, headingLevel }: CalloutBoxProps) {
  const Title = headingLevel ?? "span";
  return (
    <div className="callout-box my-6">
      <div className="flex items-center gap-2 mb-3">
        <Lightbulb size={16} aria-hidden="true" className="text-steel flex-shrink-0" />
        <Title className="text-xs font-medium text-steel nav-link">{title}</Title>
      </div>
      <div className="text-sm text-text-primary leading-relaxed">{children}</div>
    </div>
  );
}
