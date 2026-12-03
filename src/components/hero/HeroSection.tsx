import { Badge } from "@prajwalrao/me-wi";
import Image from "next/image";
import Link from "next/link";
import { heroContent } from "@/data/portfolio";
import styles from "./HeroSection.module.css";

const buildLayers = [
  { name: "Interface", detail: "React · TypeScript · Flutter · Redux · Material UI" },
  { name: "Backend", detail: "Node.js · Express · Flask · Python · REST APIs" },
  { name: "Agents", detail: "Agent development · Context engineering · Ollama" },
  { name: "Delivery", detail: "AWS · Docker · Kubernetes · Terraform · Linux" },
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
          <Link href="#projects" className={styles.primaryAction}>
            View selected work
          </Link>
          <Link href="#contact" className={styles.secondaryAction}>
            Contact me
          </Link>
        </div>
      </div>
      <div className={styles.visual}>
        <figure className={styles.portraitStage}>
          <div className={styles.portraitArch} aria-hidden="true" />
          <Image
            src="/logo.png"
            alt="Portrait of Prajwal H Rao"
            width={960}
            height={1280}
            sizes="(max-width: 760px) 72vw, 36vw"
            loading="eager"
            className={styles.portrait}
          />
        </figure>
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
      </div>
    </section>
  );
}
