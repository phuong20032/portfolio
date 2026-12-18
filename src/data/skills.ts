import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "Go", "Rust", "SQL"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "React Native", "HTML/CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "NestJS", "FastAPI", "REST APIs", "GraphQL", "WebSockets"],
  },
  {
    title: "Data & Storage",
    skills: ["PostgreSQL", "Redis", "MongoDB", "Prisma", "Drizzle", "Kafka"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["Docker", "Kubernetes", "AWS", "GCP", "CI/CD", "Terraform", "Nginx"],
  },
  {
    title: "Engineering Practices",
    skills: ["System Design", "TDD", "Code Review", "Observability", "Agile", "Technical Writing"],
  },
];
