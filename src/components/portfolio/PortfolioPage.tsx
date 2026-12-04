import { AboutSection } from "@/components/about/AboutSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { EducationSection } from "@/components/education/EducationSection";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { HeroSection } from "@/components/hero/HeroSection";
import { SiteNavigation } from "@/components/navigation/SiteNavigation";
import { LazyProjectExplorer } from "@/components/projects/LazyProjectExplorer";
import { SkillTicker } from "@/components/skills/SkillTicker";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import Image from "next/image";
import Link from "next/link";
import {
  aboutParagraphs,
  certifications,
  contact,
  education,
  experiences,
  navigation,
  projects,
  skillGroups,
  socials,
  tickerSkills,
} from "@/data/portfolio";
import styles from "./PortfolioPage.module.css";

export function PortfolioPage() {
  return (
    <div>
      <SiteNavigation links={navigation} />
      <ScrollProgress />
      <main id="main-content">
        <div className={`${styles.sectionBand} ${styles.greenBand}`}>
          <HeroSection />
        </div>
        <div className={`${styles.sectionBand} ${styles.orangeBand}`}>
          <SkillTicker skills={tickerSkills} />
        </div>
        <div className={`${styles.sectionBand} ${styles.greenBand}`}>
          <AboutSection paragraphs={aboutParagraphs} />
        </div>
        <div className={`${styles.sectionBand} ${styles.orangeBand}`}>
          <ExperienceSection entries={experiences} />
        </div>
        <div className={`${styles.sectionBand} ${styles.greenBand}`}>
          <LazyProjectExplorer projects={projects} />
        </div>
        <div className={`${styles.sectionBand} ${styles.orangeBand}`}>
          <SkillsSection groups={skillGroups} />
        </div>
        <div className={`${styles.sectionBand} ${styles.greenBand}`}>
          <EducationSection education={education} certifications={certifications} />
        </div>
        <div className={`${styles.sectionBand} ${styles.orangeBand}`}>
          <ContactSection email={contact.email} phone={contact.phone} socials={socials} />
        </div>
      </main>
      <footer className="site-footer">
        <div className="site-container">
          <div className="site-footer__identity">
            <Image
              className="site-footer__bike-animation"
              src="/footer-logo.gif"
              alt=""
              width={120}
              height={90}
              unoptimized
            />
          </div>
          <span>Built in Bengaluru</span>
          <Link href="#main-content">Back to top</Link>
        </div>
      </footer>
    </div>
  );
}
