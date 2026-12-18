import type { ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    role: "Software Engineer",
    org: "Luvina Software",
    logo: "/images/luvina.png",
    period: "04/2025 — Present",
    kind: "work",
    summary:
      "Software engineer on a large-scale web scraping and booking-automation platform serving airline partners, built on AWS.",
    points: [
      "Develop and maintain Python FastAPI backend services and AWS Lambda functions.",
      "Work on Node.js/Playwright scraping bots running on ECS Fargate with SQS queues and DynamoDB session state.",
      "Build and maintain the Next.js + Ant Design portal frontend with TanStack Query.",
      "Participate in AWS deployments via Docker, CodeBuild, and GitOps-style release branches.",
    ],
    stack: ["Python", "FastAPI", "Node.js", "Next.js", "React", "AWS", "Docker", "MySQL", "DynamoDB"],
  },
  {
    role: "Java Intern",
    org: "FPT Software",
    logo: "/images/fpt-software.svg",
    period: "01/2025 — 04/2025",
    kind: "internship",
    summary:
      "Java internship focused on Spring Boot backend development and AWS cloud services.",
    points: [
      "Developed Spring Boot REST services and integrated them with AWS services.",
      "Practiced professional workflows: Git flow, code review, and sprint-based delivery.",
    ],
    stack: ["Java", "Spring Boot", "AWS", "Git"],
  },
  {
    role: "B.Sc. Software Engineering",
    org: "FPT University",
    logo: "/images/fpt-university.jpg",
    period: "2022 — 2026",
    kind: "education",
    summary: "Graduated 2026.",
    points: [],
    stack: [],
  },
];
