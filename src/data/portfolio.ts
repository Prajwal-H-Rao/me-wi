import type {
  EducationEntry,
  ExperienceEntry,
  NavigationItem,
  PortfolioProject,
  SkillGroup,
  SocialLink,
} from "@portfolio-types/portfolio";

export const navigation: NavigationItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Toolkit", href: "#toolkit" },
  { label: "Contact", href: "#contact" },
];

export const heroContent = {
  title: "I build software from interface to infrastructure.",
  summary:
    "Software engineer in Bengaluru working across React and TypeScript interfaces, backend APIs, cloud tooling, and practical agent development with local language models.",
  location: "Bengaluru, India",
  availability: "Open to new opportunities",
};

export const aboutParagraphs = [
  "I build useful software across the stack: clear interfaces, dependable API integrations, and backend workflows that are straightforward to maintain.",
  "At Maplelabs Solutions, I have shipped features for mortgage and geospatial products, built reusable React components, and reduced repeated UI work by about 30%. I also automate parts of the design-to-code workflow.",
  "Outside client work, I am developing a Python agent framework that connects local language models to tools, runs them in a simulated environment, and records the results. My focus is practical model integration and reliable agent behavior.",
];

export const experiences: ExperienceEntry[] = [
  {
    role: "Associate Software Engineer",
    company: "Maplelabs Solutions Pvt. Ltd.",
    period: "Nov 2025 – Present",
    location: "Bengaluru, India",
    summary:
      "Frontend engineer on a production mortgage platform, covering application intake, document workflows, and approval tracking.",
    highlights: [
      "Delivered 10+ production features across application intake, processing, documents, and approvals.",
      "Built 20+ reusable React and Material UI components and integrated 15+ REST APIs.",
      "Created config-driven React and TypeScript pages with Redux and automated repetitive design-to-code tasks.",
    ],
    technologies: ["React", "TypeScript", "Redux", "Material UI", "REST APIs"],
  },
  {
    role: "Software Engineering Intern",
    company: "Maplelabs Solutions Pvt. Ltd.",
    period: "Jun 2025 – Oct 2025",
    location: "Bengaluru, India",
    summary:
      "Contributed to a production analytics dashboard and a geospatial SaaS platform.",
    highlights: [
      "Built reporting and visualization interfaces backed by REST APIs.",
      "Turned 15+ design wireframes into responsive React features.",
      "Created modular UI components and debugged third-party integrations.",
    ],
    technologies: ["React", "Material UI", "REST APIs", "Postman"],
  },
];

export const projects: PortfolioProject[] = [
  {
    id: "local-agent-lab",
    title: "Tool-using agents with local language models",
    period: "Jul 2026 – Present",
    kind: "agent",
    featured: true,
    summary:
      "A Python framework that connects local models to tools and a contained simulator, then checks and records each agent run.",
    highlights: [
      "Built a reusable loop for task parsing, action generation, tool calls, verification, and feedback.",
      "Integrated Ollama and Hugging Face model workflows with simulator tooling.",
      "Added structured outputs and logs so agent behavior is traceable.",
    ],
    technologies: ["Python", "Ollama", "Hugging Face", "GEM", "ContainerLab"],
  },
  {
    id: "mortgage-platform",
    title: "Mortgage application workflows",
    period: "Nov 2025 – Jun 2026",
    kind: "product",
    summary:
      "Production UI for a mortgage platform, spanning application intake, document upload, processing, and approval.",
    highlights: [
      "Built reusable, config-driven React interfaces for multi-step workflows.",
      "Integrated REST APIs and improved repeated UI delivery by approximately 30%.",
    ],
    technologies: ["React", "TypeScript", "Redux", "Material UI", "REST APIs"],
  },
  {
    id: "geospatial-portal",
    title: "Geospatial SaaS portal",
    period: "Jul 2025 – Sep 2025",
    kind: "product",
    summary:
      "Responsive frontend features for a SaaS platform delivering geospatial and digital services.",
    highlights: [
      "Converted 15+ design wireframes into responsive React components.",
      "Debugged API and third-party integration issues with Postman.",
    ],
    technologies: ["React", "Material UI", "HTML", "CSS", "REST APIs"],
  },
  {
    id: "analytics-dashboard",
    title: "Data analytics dashboard",
    period: "Jun 2025 – Oct 2025",
    kind: "product",
    summary:
      "A reporting dashboard that turns API data into readable reports and visualizations.",
    highlights: [
      "Built production dashboard views with React and Material UI.",
      "Connected reporting workflows to REST APIs.",
    ],
    technologies: ["React", "Material UI", "REST APIs"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "UI and mobile",
    description: "Accessible interfaces, reusable components, and cross-platform UI.",
    skills: ["React", "Next.js", "TypeScript", "Flutter", "Redux", "Material UI"],
  },
  {
    title: "Backend and data",
    description: "Services, integrations, and data workflows across the stack.",
    skills: ["Node.js", "Express", "Flask", "Python", "C++", "REST APIs", "SQL", "MongoDB"],
  },
  {
    title: "Cloud and operations",
    description: "The tools used to build, run, and ship software.",
    skills: ["AWS", "Docker", "Kubernetes", "Linux", "Terraform", "GitHub Actions"],
  },
  {
    title: "Agent development",
    description: "Practical model integration, local inference, and tool-connected agents.",
    skills: ["Ollama", "Local LLMs", "Hugging Face", "Tool calling", "Structured outputs"],
  },
];

export const tickerSkills = [
  "React",
  "TypeScript",
  "Flutter",
  "Node.js",
  "Express",
  "Flask",
  "Python",
  "C++",
  "AWS",
  "Docker",
  "Kubernetes",
  "Linux",
  "Ollama",
  "Local LLM integration",
  "Agent development",
];

export const education: EducationEntry = {
  degree: "B.E. in Information Science and Engineering",
  institution: "Acharya Institute of Technology",
  period: "2021 – 2025",
  location: "Bengaluru, India",
  result: "GPA 8.6 / 10",
};

export const certifications = [
  "Ultimate AWS Certified Developer Associate 2026 (DVA-C02)",
  "The Ultimate 2025 Fullstack Web Development Bootcamp",
  "The Complete Full-Stack Web Development Bootcamp",
  "Learn Java Programming – Beginner to Master",
];

export const contact = {
  email: "prajwalhr0803@gmail.com",
  phone: "+91 70222 65891",
};

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/Prajwal-H-Rao" },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/prajwal-h-rao-a5849825a",
  },
];
