import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Java", "Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Backend",
    skills: ["Spring Boot", "FastAPI", "Node.js", "REST APIs", "JSP/Servlet", "GraphQL"],
  },
  {
    title: "Frontend",
    skills: ["Next.js", "React", "Ant Design", "Tailwind CSS", "JSP/JSTL", "HTML/CSS"],
  },
  {
    title: "Data & Storage",
    skills: ["MySQL", "SQL Server", "DynamoDB", "Redis", "PostgreSQL"],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      "AWS",
      "Lambda",
      "ECS/Fargate",
      "EC2",
      "SQS",
      "Docker",
      "CI/CD",
      "GitHub Actions",
      "CodeBuild",
      "CloudWatch",
      "CloudFormation",
      "Linux",
    ],
  },
  {
    title: "Security (SecOps)",
    skills: [
      "IAM",
      "Secrets Manager",
      "Certificate Manager",
      "Cost Explorer",
      "Security Fundamentals",
    ],
  },
  {
    title: "Engineering Practices",
    skills: ["System Design", "Web Scraping", "Playwright", "Code Review", "Agile", "Git Flow"],
  },
];
