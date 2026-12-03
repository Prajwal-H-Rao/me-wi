import { Link } from "@prajwalrao/me-wi";
import type { ContactSectionProps } from "@portfolio-types/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import styles from "./ContactSection.module.css";

export function ContactSection({ email, phone, socials }: ContactSectionProps) {
  return (
    <section id="contact" className={`site-container site-section ${styles.contact}`}>
      <SectionHeading
        eyebrow="Contact"
        title="Have a project or role in mind?"
        intro="I’m open to conversations about product engineering, full-stack work, and practical agent development."
      />
      <div className={styles.details}>
        <Link href={`mailto:${email}`} color="primary" variant="solid" theme="portfolio" className={styles.email}>
          {email}
        </Link>
        <Link href={`tel:${phone.replaceAll(" ", "")}`} color="secondary" variant="outline" theme="portfolio">
          {phone}
        </Link>
        <nav className={styles.socials} aria-label="Social profiles">
          {socials.map((social) => (
            <Link key={social.label} href={social.href} target="_blank" rel="noreferrer" hover theme="portfolio">
              {social.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
