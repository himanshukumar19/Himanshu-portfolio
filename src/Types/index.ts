export type Theme = "light" | "dark";

export interface ThemeStore {
  theme: Theme;
  toggleTheme: () => void;
  initializeTheme: () => void;
}

export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: "website" | "article";
}

export interface ArchitectureDecision {
  title: string;
  detail: string;
}

export interface ChallengeSolution {
  challenge: string;
  solution: string;
}

export interface ProjectCaseStudy {
  slug: "glowguide" | "raahigo" | "pixel-ui" | "droply";
  title: string;
  shortTitle: string;
  category: string;
  role: string;
  tagline: string;
  summary: string;
  screenshot: string;
  screenshotAlt: string;
  accentLabel: string;
  technologies: string[];
  highlights: string[];
  links: {
    live?: string;
    github: string;
    video?: string;
  };
  caseStudy: {
    overview: string;
    problemStatement: string;
    goals: string[];
    features: { group: string; items: string[] }[];
    architectureSummary: string;
    technicalDecisions: ArchitectureDecision[];
    challenges: ChallengeSolution[];
    keyEndpointsOrEvents?: { label: string; value: string; note: string }[];
  };
}

export interface AdditionalProject {
  id: string;
  title: string;
  summary: string;
  technologies: string[];
  github: string;
  live: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface JourneyItem {
  phase: string;
  title: string;
  description: string;
  tags: string[];
}
