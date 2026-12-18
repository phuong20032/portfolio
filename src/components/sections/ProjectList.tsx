import Image from "next/image";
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

      {/* Editorial list — image left, content right, hairline dividers */}
      <div className="mt-16 border-t border-ink/10">
        {list.map((project, i) => (
          <Reveal key={project.slug} delay={i * 0.06}>
            <Link
              href={`/projects/${project.slug}`}
              className="group grid gap-6 border-b border-ink/10 py-10 md:grid-cols-12 md:gap-10 md:py-14"
            >
              {/* Cover */}
              <div className="relative aspect-[4/3] overflow-hidden rounded bg-pastel md:col-span-5">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.name} — project screenshot`}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    sizes="(min-width: 768px) 40vw, 100vw"
                  />
                ) : (
                  <div
                    className="absolute inset-0 flex items-end"
                    style={{
                      background: `linear-gradient(135deg, color-mix(in srgb, ${project.accent ?? "#FF5C00"} 16%, #FAFAF7), #FAFAF7 75%)`,
                    }}
                  >
                    <div
                      className="absolute inset-0 opacity-60"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, rgb(20 20 20 / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(20 20 20 / 0.05) 1px, transparent 1px)",
                        backgroundSize: "48px 48px",
                      }}
                    />
                    <span className="absolute right-5 top-5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50">
                      {project.category}
                    </span>
                    <span className="absolute left-5 top-4 select-none font-display text-5xl font-bold text-ink/[0.07] md:text-6xl">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                )}
                {project.image && (
                  <span className="absolute left-5 top-5 z-10 rounded bg-paper/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70 backdrop-blur-sm">
                    {project.category}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center md:col-span-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-bold tracking-tight transition-colors group-hover:text-accent md:text-4xl">
                    {project.name}
                  </h3>
                  <span className="shrink-0 font-mono text-xs text-muted">
                    {project.year}
                  </span>
                </div>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted md:text-base">
                  {project.tagline}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {project.stack.slice(0, 5).map((s) => (
                    <TechTag key={s} name={s} />
                  ))}
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  Case study
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
