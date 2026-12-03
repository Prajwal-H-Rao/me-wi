import { Badge } from "@prajwalrao/me-wi";
import type { ExperienceSectionProps } from "@portfolio-types/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import styles from "./ExperienceSection.module.css";

export function ExperienceSection({ entries }: ExperienceSectionProps) {
  return (
    <section id="experience" className={`site-container site-section ${styles.experience}`}>
      <SectionHeading
        eyebrow="Experience"
        title="Building software with product teams."
        intro="Production UI, API integrations, and repeatable delivery at Maplelabs Solutions."
      />
      <div className={styles.timeline}>
        {entries.map((entry) => (
          <article className={styles.entry} key={entry.role}>
            <div className={styles.meta}>
              <span>{entry.period}</span>
              <span>{entry.location}</span>
            </div>
            <h3>{entry.role}</h3>
            <p className={styles.company}>{entry.company}</p>
            <p className={styles.summary}>{entry.summary}</p>
            <ul className={styles.highlights}>
              {entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
            <div className={styles.technologies} aria-label="Technologies used">
              {entry.technologies.map((technology) => (
                <Badge key={technology} color="secondary" variant="soft" theme="portfolio">
                  {technology}
                </Badge>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
