import type { SectionHeadingProps } from "@portfolio-types/portfolio";

export function SectionHeading({ eyebrow, title, intro }: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {intro ? <p className="section-intro">{intro}</p> : null}
    </header>
  );
}
