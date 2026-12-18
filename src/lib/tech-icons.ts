import {
  siTypescript,
  siJavascript,
  siPython,
  siGo,
  siRust,
  siReact,
  siNextdotjs,
  siTailwindcss,
  siFramer,
  siHtml5,
  siNodedotjs,
  siNestjs,
  siFastapi,
  siGraphql,
  siPostgresql,
  siRedis,
  siMongodb,
  siPrisma,
  siDrizzle,
  siApachekafka,
  siDocker,
  siKubernetes,
  siGooglecloud,
  siGithubactions,
  siTerraform,
  siNginx,
  siStreamlit,
  siLangchain,
  siOllama,
  siMilvus,
  siGit,
  siApachemaven,
  siMysql,
  siSpringboot,
  siAntdesign,
  siSqlite,
  siPostman,
  siGithub,
  siJira,
  siExcalidraw,
} from "simple-icons";
import type { SimpleIcon } from "simple-icons";

const byName: Record<string, SimpleIcon> = {
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Python: siPython,
  Go: siGo,
  Rust: siRust,
  React: siReact,
  "Next.js": siNextdotjs,
  "Tailwind CSS": siTailwindcss,
  "Framer Motion": siFramer,
  "HTML/CSS": siHtml5,
  "Node.js": siNodedotjs,
  NestJS: siNestjs,
  FastAPI: siFastapi,
  GraphQL: siGraphql,
  PostgreSQL: siPostgresql,
  Redis: siRedis,
  MongoDB: siMongodb,
  Prisma: siPrisma,
  Drizzle: siDrizzle,
  Kafka: siApachekafka,
  Docker: siDocker,
  Kubernetes: siKubernetes,
  GCP: siGooglecloud,
  "CI/CD": siGithubactions,
  Terraform: siTerraform,
  Nginx: siNginx,
  Streamlit: siStreamlit,
  LangChain: siLangchain,
  Ollama: siOllama,
  Milvus: siMilvus,
  Git: siGit,
  "Apache Maven": siApachemaven,
  MySQL: siMysql,
  "Spring Boot": siSpringboot,
  "Ant Design": siAntdesign,
  SQL: siSqlite,
  "REST APIs": siPostman,
  "GitHub Actions": siGithubactions,
  "System Design": siExcalidraw,
  "Code Review": siGithub,
  Agile: siJira,
  "Git Flow": siGit,
};

export function getTechIcon(name: string): SimpleIcon | null {
  return byName[name] ?? null;
}

/** Brand icons not in simple-icons, served as local SVG files with brand color. */
export const customIcons: Record<string, { src: string; color: string }> = {
  Java: { src: "/icons/java.svg", color: "#F89820" },
  AWS: { src: "/icons/aws.svg", color: "#FF9900" },
  DynamoDB: { src: "/icons/dynamodb.svg", color: "#4053D6" },
  Playwright: { src: "/icons/playwright.svg", color: "#2EAD33" },
  "Web Scraping": { src: "/icons/playwright.svg", color: "#2EAD33" },
  Spring: { src: "/icons/spring.svg", color: "#6DB33F" },
  "JSP/Servlet": { src: "/icons/tomcat.svg", color: "#F8B500" },
  "JSP/JSTL": { src: "/icons/tomcat.svg", color: "#F8B500" },
  "SQL Server": { src: "/icons/mssql.svg", color: "#CC2927" },
  Lambda: { src: "/icons/AWSLambda.svg", color: "#ED7100" },
  "ECS/Fargate": { src: "/icons/AWSFargate.svg", color: "#ED7100" },
  SQS: { src: "/icons/AmazonSimpleQueueService.svg", color: "#E7157B" },
};

export type TechIconAsset =
  | { kind: "si"; icon: SimpleIcon }
  | { kind: "img"; src: string; color: string };

export function getTechIconAsset(name: string): TechIconAsset | null {
  const custom = customIcons[name];
  if (custom) return { kind: "img", src: custom.src, color: custom.color };
  const icon = getTechIcon(name);
  return icon ? { kind: "si", icon } : null;
}

export function hasTechIcon(name: string): boolean {
  return getTechIconAsset(name) !== null;
}

const escapeRe = (s: string) => s.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const boundary = (name: string) =>
  new RegExp(`(^|[^a-z0-9+.#])${escapeRe(name)}([^a-z0-9+.#]|$)`);

const iconEntries = Object.entries(byName).map(([name, icon]) => ({
  name,
  icon,
  pattern: boundary(name),
}));

const customEntries = Object.entries(customIcons).map(([name, c]) => ({
  name,
  src: c.src,
  color: c.color,
  pattern: boundary(name),
}));

/**
 * Resolve an icon for a free-form label like "PostgreSQL snapshot store" by
 * matching known tech names on word boundaries (case-insensitive).
 */
export function getTechIconAssetFuzzy(label: string): TechIconAsset | null {
  const exact = getTechIconAsset(label);
  if (exact) return exact;
  const lower = label.toLowerCase();
  for (const { name, icon, pattern } of iconEntries) {
    if (name.length >= 2 && pattern.test(lower)) return { kind: "si", icon };
  }
  for (const { name, src, color, pattern } of customEntries) {
    if (pattern.test(lower)) return { kind: "img", src, color };
  }
  return null;
}
