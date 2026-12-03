import { Badge } from "@prajwalrao/me-wi";
import type { SkillTickerProps } from "@portfolio-types/portfolio";
import styles from "./SkillTicker.module.css";

export function SkillTicker({ skills }: SkillTickerProps) {
  return (
    <section id="technology-areas" className={styles.ticker} aria-label="Technology areas">
      <ul className="sr-only">
        {skills.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
      <div className={styles.viewport} aria-hidden="true">
        <div className={styles.track}>
          {[0, 1].map((copy) => (
            <ul className={styles.sequence} key={copy}>
              {skills.map((skill) => (
                <li key={`${copy}-${skill}`}>
                  <Badge color="secondary" variant="outline" theme="portfolio">
                    {skill}
                  </Badge>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
