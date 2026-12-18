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
};

export function getTechIcon(name: string): SimpleIcon | null {
  return byName[name] ?? null;
}

/** Brand icons not available in simple-icons, served as local SVG files. */
export const customIcons: Record<string, string> = {
  Java: "/icons/java.svg",
  AWS: "/icons/aws.svg",
  DynamoDB: "/icons/dynamodb.svg",
  Playwright: "/icons/playwright.svg",
};

export type TechIconAsset =
  | { kind: "si"; icon: SimpleIcon }
  | { kind: "img"; src: string };

export function getTechIconAsset(name: string): TechIconAsset | null {
  const custom = customIcons[name];
  if (custom) return { kind: "img", src: custom };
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

const customEntries = Object.keys(customIcons).map((name) => ({
  name,
  src: customIcons[name],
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
  for (const { name, src, pattern } of customEntries) {
    if (pattern.test(lower)) return { kind: "img", src };
  }
  return null;
}
