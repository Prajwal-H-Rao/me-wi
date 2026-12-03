import type { AboutSectionProps } from "@portfolio-types/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import styles from "./AboutSection.module.css";

export function AboutSection({ paragraphs }: AboutSectionProps) {
  return (
    <section id="about" className={`site-container site-section ${styles.about}`}>
      <SectionHeading
        eyebrow="About"
        title="Product thinking, from the first screen to the service behind it."
        intro="I care about useful interfaces, readable code, and systems that make the next change easier."
      />
      <div className={styles.copy}>
        {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </section>
  );
}
