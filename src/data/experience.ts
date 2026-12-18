import type { ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    role: "Software Engineer",
    org: "Example Tech Company",
    period: "2023 — Present",
    location: "Ho Chi Minh City",
    kind: "work",
    summary:
      "Full-stack engineer on a B2B SaaS platform serving 50k+ daily users.",
    points: [
      "Led migration of a monolithic REST API to a modular NestJS + PostgreSQL architecture, cutting p95 latency by ~40%.",
      "Designed and shipped a real-time collaboration feature using WebSockets and Redis pub/sub.",
      "Mentored two junior engineers and drove adoption of typed API contracts across the frontend.",
    ],
    stack: ["TypeScript", "NestJS", "PostgreSQL", "Redis", "React", "AWS"],
  },
  {
    role: "Backend Engineering Intern",
    org: "Example Startup",
    period: "2022",
    location: "Remote",
    kind: "internship",
    summary: "Built internal tooling and core API services for a logistics startup.",
    points: [
      "Implemented order-processing workers with idempotent retry semantics.",
      "Built an internal dashboard for ops teams, reducing manual reporting time by 60%.",
    ],
    stack: ["Node.js", "PostgreSQL", "Docker", "React"],
  },
  {
    role: "B.Sc. Computer Science",
    org: "University of Science, VNU-HCM",
    period: "2019 — 2023",
    kind: "education",
    summary: "Focus on distributed systems, databases, and software engineering.",
    points: [
      "GPA 3.6/4.0 — graduated with honors.",
      "Capstone: real-time collaborative code editor with CRDT-based sync.",
    ],
    stack: [],
  },
  {
    role: "AWS Certified Solutions Architect — Associate",
    org: "Amazon Web Services",
    period: "2024",
    kind: "certification",
    summary: "Certification covering resilient, cost-optimized cloud architectures.",
    points: [],
    stack: [],
  },
];
