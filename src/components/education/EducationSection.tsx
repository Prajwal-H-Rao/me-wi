import { Accordion } from "@prajwalrao/me-wi";
import type { EducationSectionProps } from "@portfolio-types/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import styles from "./EducationSection.module.css";

export function EducationSection({ education, certifications }: EducationSectionProps) {
  return (
    <section id="education" className={`site-container site-section ${styles.education}`}>
      <SectionHeading eyebrow="Learning" title="Education and continued practice." />
      <div className={styles.degree}>
        <div>
          <h3>{education.degree}</h3>
          <p>{education.institution}</p>
        </div>
        <div className={styles.details}>
          <span>{education.period}</span>
          <span>{education.location}</span>
          <span>{education.result}</span>
        </div>
      </div>
      <Accordion
        name="certifications"
        theme="portfolio"
        className={styles.certifications}
        items={[
          {
            title: "Certifications and training",
            content: (
              <ul className={styles.certificateList}>
                {certifications.map((certification) => <li key={certification}>{certification}</li>)}
              </ul>
            ),
          },
        ]}
      />
    </section>
  );
}
