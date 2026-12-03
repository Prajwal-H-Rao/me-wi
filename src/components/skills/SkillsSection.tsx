import { Badge } from "@prajwalrao/me-wi";
import type { SkillsSectionProps } from "@portfolio-types/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import styles from "./SkillsSection.module.css";

export function SkillsSection({ groups }: SkillsSectionProps) {
  return (
    <section id="toolkit" className={`site-container site-section ${styles.skills}`}>
      <SectionHeading
        eyebrow="Toolkit"
        title="The tools I use to build and ship."
        intro="A practical mix of interface work, backend development, operations, and agent integration."
      />
      <div className={styles.groups}>
        {groups.map((group) => (
          <article className={styles.group} key={group.title}>
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            <ul className={styles.badges}>
              {group.skills.map((skill) => (
                <li key={skill}>
                  <Badge color="secondary" variant="outline" theme="portfolio">
                    {skill}
                  </Badge>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
