import { AboutSection } from "@/components/about/AboutSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { EducationSection } from "@/components/education/EducationSection";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { HeroSection } from "@/components/hero/HeroSection";
import { SiteNavigation } from "@/components/navigation/SiteNavigation";
import { ProjectExplorer } from "@/components/projects/ProjectExplorer";
import { SkillTicker } from "@/components/skills/SkillTicker";
import { SkillsSection } from "@/components/skills/SkillsSection";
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

export function PortfolioPage() {
  return (
    <>
      <SiteNavigation links={navigation} />
      <main id="main-content">
        <HeroSection />
        <SkillTicker skills={tickerSkills} />
        <AboutSection paragraphs={aboutParagraphs} />
        <ExperienceSection entries={experiences} />
        <ProjectExplorer projects={projects} />
        <SkillsSection groups={skillGroups} />
        <EducationSection education={education} certifications={certifications} />
        <ContactSection email={contact.email} phone={contact.phone} socials={socials} />
      </main>
      <footer className="site-footer">
        <div className="site-container">
          <span>Prajwal H Rao</span>
          <span>Built in Bengaluru</span>
          <a href="#main-content">Back to top</a>
        </div>
      </footer>
    </>
  );
}
