export type SocialLink = {
  label: "GitHub" | "LinkedIn" | "Telegram" | "Email";
  href: string;
};

export type Education = {
  degree: string;
  institution: string;
  expectedGraduation: string;
};

export type SiteContent = {
  name: string;
  role: string;
  education: Education;
  hero: {
    headline: string;
    highlight: string;
    description: string;
  };
  about: string[];
  socialLinks: SocialLink[];
  resumeUrl: string;
};

export type TechnologyFocus = "current" | "additional";

export type TechnologyGroup = {
  title: string;
  focus: TechnologyFocus;
  technologies: string[];
  description: string;
};

export type ProfessionalExperience = {
  role: string;
  company: string;
  engagement: string;
  period: string;
  summary: string;
};

export type ResumeContent = {
  summary: string;
  experience: ProfessionalExperience[];
  skillGroups: TechnologyGroup[];
  selectedProjectSlugs: string[];
  downloadUrl: string;
};

export type CoreStackItem = {
  category: "Backend" | "Database" | "Web" | "Mobile";
  technology: string;
};

export type Screenshot = {
  src: string;
  alt: string;
  caption: string;
  orientation?: "landscape" | "portrait";
};

export type FeatureGroup = {
  title: string;
  features: string[];
};

export type TechnologyRole = {
  technology: string;
  responsibility: string;
};

export type ProjectWorkflow = {
  title: string;
  steps: string[];
  note?: string;
};

export type ProjectCaseStudy = {
  overview: string;
  problem: string;
  solution: string;
  systemArchitecture: string[];
  featureGroups: FeatureGroup[];
  engineeringChallenge: string;
  technicalDecisions: string[];
  learnings: string[];
  technologyRoles?: TechnologyRole[];
  workflow?: ProjectWorkflow;
  highlightFirstScreenshot?: boolean;
  plannedFeatures?: string[];
};

export type Project = {
  status: "completed" | "testing";
  statusLabel: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  highlights: string[];
  screenshots: Screenshot[];
  githubUrl: string | null;
  githubLinks?: { label: string; href: string }[];
  liveUrl: string | null;
  caseStudyUrl: string;
  caseStudy: ProjectCaseStudy;
};

export type WritingPostMeta = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  published: boolean;
  readingTimeMinutes: number;
};

export type WritingPost = WritingPostMeta & {
  contentHtml: string;
};
