import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { TechTag } from "@/components/ui/TechTag";
import type { Project } from "@/types";

export function ProjectList({
  projects,
  showAll = false,
  index = "05",
}: {
  projects: Project[];
  showAll?: boolean;
  index?: string;
}) {
  const list = showAll ? projects : projects.filter((p) => p.featured);

  return (
    <section
      id="work"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-28 md:py-40"
    >
      <Reveal>
        <SectionLabel index={index}>Selected work</SectionLabel>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl font-display text-4xl font-bold leading-[1.02] tracking-tight md:text-6xl">
            Projects &amp; case studies
          </h2>
          {!showAll && (
            <Link
              href="/#work"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
            >
              All projects
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      </Reveal>

      <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-x-8 md:gap-y-16">
        {list.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 2) * 0.08}>
            <Link href={`/projects/${project.slug}`} className="group block">
              {/* Visual block — abstract stand-in until real screenshots exist */}
              <div
                className="relative flex aspect-[16/10] items-end overflow-hidden border border-line transition-colors duration-500 group-hover:border-ink/30"
                style={{
                  background: `linear-gradient(135deg, color-mix(in srgb, ${project.accent ?? "#FF5C00"} 14%, #FAFAF7), #FAFAF7 70%)`,
                }}
              >
                <div
                  className="bg-grid absolute inset-0 opacity-60"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgb(20 20 20 / 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgb(20 20 20 / 0.06) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                  }}
                />
                <span
                  className="absolute right-6 top-6 font-mono text-xs uppercase tracking-[0.2em] text-ink/50"
                  style={{ color: "rgb(20 20 20 / 0.5)" }}
                >
                  {project.category}
                </span>
                <span
                  className="absolute left-6 top-6 font-display text-6xl font-bold md:text-7xl"
                  style={{ color: "rgb(20 20 20 / 0.08)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className="absolute bottom-6 right-6 flex size-11 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:rotate-45"
                >
                  <ArrowUpRight className="size-5" />
                </span>
              </div>

              <div className="mt-6 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight transition-colors group-hover:text-accent md:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                    {project.tagline}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {project.stack.slice(0, 4).map((s) => (
                  <TechTag key={s} name={s} />
                ))}
                <span className="ml-auto font-mono text-xs text-muted">{project.year}</span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
