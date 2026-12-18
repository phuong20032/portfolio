import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { SkillCard, SkillMini } from "@/components/ui/SkillCard";
import { skillCategories } from "@/data/skills";

// Short one-line descriptions — Jesse-style expertise cards
const blurbs: Record<string, string> = {
  Java: "Object-oriented programming",
  Python: "Scripting & automation",
  JavaScript: "Dynamic web scripting",
  TypeScript: "Typed JavaScript",
  SQL: "Relational data querying",
  "Spring Boot": "Enterprise Java framework",
  FastAPI: "Modern Python API framework",
  "Node.js": "Server-side JavaScript runtime",
  "REST APIs": "HTTP service design",
  "JSP/Servlet": "Java server-rendered pages",
  GraphQL: "Typed query language for APIs",
  "Next.js": "React framework & SSR",
  React: "Component-based UI library",
  "Ant Design": "Enterprise UI component library",
  "Tailwind CSS": "Utility-first CSS framework",
  "JSP/JSTL": "Java template engine",
  "HTML/CSS": "Semantic markup & styling",
  MySQL: "Open-source relational database",
  "SQL Server": "Microsoft relational database",
  DynamoDB: "Serverless NoSQL database",
  Redis: "In-memory data store",
  PostgreSQL: "Advanced open-source SQL database",
  AWS: "Cloud infrastructure & services",
  Lambda: "Serverless function compute",
  "ECS/Fargate": "Container orchestration",
  SQS: "Managed message queue",
  EC2: "Virtual servers & instances",
  Docker: "Containerization platform",
  "CI/CD": "Automated build & deploy pipelines",
  "GitHub Actions": "Workflow automation on GitHub",
  CodeBuild: "Managed CI/CD build service",
  CloudWatch: "Monitoring & observability",
  CloudFormation: "Infrastructure as code",
  Linux: "Server & shell environments",
  IAM: "Identity & access management",
  "Secrets Manager": "Credential storage & rotation",
  "Certificate Manager": "TLS certificate lifecycle",
  "Cost Explorer": "Cloud cost analysis",
  "Security Fundamentals": "Secure design & hardening",
  "System Design": "Scalable architecture planning",
  "Web Scraping": "Automated data extraction",
  Playwright: "Cross-browser test & automation",
  "Code Review": "Quality & knowledge sharing",
  Agile: "Iterative delivery methodology",
  "Git Flow": "Branching strategy",
};

const items = skillCategories.flatMap((c) =>
  c.skills.map((name) => ({ name, description: blurbs[name] ?? c.title })),
);

export function SkillsMarquee() {

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-y border-paper/10 bg-ink py-20 text-paper md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionLabel index="03" className="text-paper/50">
            Capabilities
          </SectionLabel>
          <h2 className="font-display text-3xl font-bold tracking-tight text-paper md:text-4xl">
            Tools &amp; technologies
          </h2>
        </Reveal>
      </div>

      {/* Infinite marquee — Jesse-style expertise cards */}
      <Reveal delay={0.15} className="mt-10 overflow-hidden">
        <div className="animate-marquee flex w-max [animation-duration:80s] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 gap-3 pr-3" aria-hidden={copy === 1}>
              {items.map((item, i) => (
                <Reveal
                  key={`${item.name}-${copy}-${i}`}
                  delay={Math.min(i, 24) * 0.03}
                  className="shrink-0"
                >
                  <SkillCard name={item.name} description={item.description} />
                </Reveal>
              ))}
            </div>
          ))}
        </div>
      </Reveal>

      {/* Grouped by category */}
      <div className="mx-auto mt-16 grid max-w-6xl gap-x-10 gap-y-10 px-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat) => (
          <Reveal key={cat.title}>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-paper/50">
              {cat.title}
            </h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {cat.skills.map((s) => (
                <SkillMini key={s} name={s} />
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
