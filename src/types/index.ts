export interface Project {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  year: string;
  stack: string[];
  image?: string;
  gallery?: string[];
  github?: string;
  live?: string;
  featured: boolean;
  problem: string;
  overview: string;
  objectives: string[];
  features: { title: string; description: string }[];
  architecture: {
    summary: string;
    layers: { name: string; items: string[] }[];
  };
  challenges: { title: string; detail: string }[];
  decisions: { title: string; detail: string }[];
  database?: { summary: string; entities: { name: string; fields: string[] }[] };
  results: string[];
  lessons: string[];
  accent?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  org: string;
  logo?: string;
  period: string;
  location?: string;
  summary: string;
  points: string[];
  stack: string[];
  kind: "work" | "internship" | "education" | "certification";
}

export interface Interest {
  title: string;
  description: string;
}
