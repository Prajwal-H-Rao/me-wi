import { Badge, Link } from "@prajwalrao/me-wi";
import { heroContent } from "@/data/portfolio";
import styles from "./HeroSection.module.css";

const buildLayers = [
  { name: "Interface", detail: "React · TypeScript · Flutter" },
  { name: "Services", detail: "APIs · Python · Node.js" },
  { name: "Tools", detail: "Agents · local models" },
  { name: "Delivery", detail: "Linux · Docker · AWS" },
];

export function HeroSection() {
  return (
    <section id="home" className={`site-container ${styles.hero}`}>
      <div className={styles.copy}>
        <Badge color="primary" variant="outline" theme="portfolio" className={styles.location}>
          {heroContent.location}
        </Badge>
        <h1 className={styles.title}>{heroContent.title}</h1>
        <p className={styles.summary}>{heroContent.summary}</p>
        <p className={styles.availability}>{heroContent.availability}</p>
        <div className={styles.actions}>
          <Link href="#projects" color="primary" variant="solid" theme="portfolio" className={styles.primaryAction}>
            View selected work
          </Link>
          <Link href="#contact" color="primary" variant="outline" theme="portfolio" className={styles.secondaryAction}>
            Contact me
          </Link>
        </div>
      </div>
      <aside className={styles.buildMap} aria-label="Areas of software development">
        <p className={styles.mapHeading}>How I work across a product</p>
        <ol className={styles.layers}>
          {buildLayers.map((layer) => (
            <li className={styles.layer} key={layer.name}>
              <span>{layer.name}</span>
              <span>{layer.detail}</span>
            </li>
          ))}
        </ol>
      </aside>
    </section>
  );
}
