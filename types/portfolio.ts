import type { ReactNode } from "react";

export type ProjectKind = "agent" | "product";
export type ProjectFilter = "all" | ProjectKind;

export interface NavigationItem {
  label: string;
  href: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  period: string;
  kind: ProjectKind;
  summary: string;
  highlights: string[];
  technologies: string[];
  featured?: boolean;
}

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  location: string;
  result: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  intro?: string;
}

export interface AboutSectionProps {
  paragraphs: readonly string[];
}

export interface SiteNavigationProps {
  links: readonly NavigationItem[];
}

export interface ExperienceSectionProps {
  entries: readonly ExperienceEntry[];
}

export interface ProjectExplorerProps {
  projects: readonly PortfolioProject[];
}

export interface ProjectExplorerFallbackProps extends ProjectExplorerProps {
  loading?: boolean;
}

export interface SkillsSectionProps {
  groups: readonly SkillGroup[];
}

export interface SkillTickerProps {
  skills: readonly string[];
}

export interface EducationSectionProps {
  education: EducationEntry;
  certifications: readonly string[];
}

export interface ContactSectionProps {
  email: string;
  phone: string;
  socials: readonly SocialLink[];
}

export interface RootLayoutProps {
  children: ReactNode;
}
