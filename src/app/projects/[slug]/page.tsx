import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { projects, getProject } from "@/data/projects";
import { TechTag } from "@/components/ui/TechTag";
import { Reveal } from "@/components/ui/Reveal";
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";
import { ProjectCover } from "@/components/ui/ProjectCover";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.tagline,
    openGraph: {
      title: `${project.name} — ${project.category}`,
      description: project.tagline,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const accent = project.accent ?? "#FF5C00";
  const index = projects.indexOf(project) + 1;

  return (
    <article className="mx-auto max-w-6xl px-6 pb-24 pt-12 md:pt-16">
      <Reveal>
        <Link
          href="/#work"
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
          All projects
        </Link>
      </Reveal>

      <header className="mt-10 border-b border-line pb-12">
        <Reveal delay={0.05}>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            {project.category} — {project.year}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.02] tracking-tight md:text-6xl">
            {project.name}
          </h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{project.tagline}</p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <TechTag key={s} name={s} />
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-6">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 border-b-2 border-ink pb-1 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
              >
                <GithubIcon className="size-4" />
                GitHub repository
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 border-b-2 border-ink pb-1 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
              >
                Live demo
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
          </div>
        </Reveal>
      </header>

      <Reveal delay={0.1} className="mt-12">
        <ProjectCover
          image={project.image}
          name={project.name}
          category={project.category}
          index={index}
          accent={accent}
        />
      </Reveal>

      {project.gallery && project.gallery.length > 0 && (
        <Reveal delay={0.15} className="mt-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {project.gallery.map((src) => (
              <div
                key={src}
                className="relative aspect-[16/10] overflow-hidden rounded border border-line"
              >
                <Image
                  src={src}
                  alt={`${project.name} — screenshot`}
                  fill
                  className="object-cover"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
            ))}
          </div>
        </Reveal>
      )}

      <div className="mt-16 grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-8 lg:col-start-1">
          <CaseSection number="01" title="Overview">
            <p className="text-base leading-relaxed text-muted">{project.overview}</p>
          </CaseSection>

          <CaseSection number="02" title="Problem">
            <p className="text-base leading-relaxed text-muted">{project.problem}</p>
          </CaseSection>

          <CaseSection number="03" title="Objectives">
            <ul className="space-y-3">
              {project.objectives.map((o) => (
                <li key={o} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full" style={{ backgroundColor: accent }} />
                  {o}
                </li>
              ))}
            </ul>
          </CaseSection>

          <CaseSection number="04" title="Key features">
            <div className="grid gap-px overflow-hidden rounded border border-line bg-line sm:grid-cols-2">
              {project.features.map((f) => (
                <div key={f.title} className="bg-paper p-6">
                  <h3 className="font-display text-base font-bold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.description}</p>
                </div>
              ))}
            </div>
          </CaseSection>

          <CaseSection number="05" title="System architecture">
            <p className="text-base leading-relaxed text-muted">{project.architecture.summary}</p>
            <ArchitectureDiagram layers={project.architecture.layers} accent={accent} />
          </CaseSection>

          <CaseSection number="06" title="Technical challenges">
            <div className="space-y-6">
              {project.challenges.map((c) => (
                <div key={c.title} className="border-l-2 pl-5" style={{ borderColor: accent }}>
                  <h3 className="font-display text-lg font-bold">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{c.detail}</p>
                </div>
              ))}
            </div>
          </CaseSection>

          <CaseSection number="07" title="Engineering decisions">
            <div className="space-y-6">
              {project.decisions.map((d) => (
                <div key={d.title}>
                  <h3 className="font-display text-lg font-bold">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{d.detail}</p>
                </div>
              ))}
            </div>
          </CaseSection>

          {project.database && (
            <CaseSection number="08" title="Data model">
              <p className="text-base leading-relaxed text-muted">{project.database.summary}</p>
              <div className="mt-6 space-y-4">
                {project.database.entities.map((e) => (
                  <div key={e.name} className="overflow-hidden rounded border border-line">
                    <div className="border-b border-line bg-ink/[0.03] px-4 py-2 font-mono text-sm font-semibold">
                      {e.name}
                    </div>
                    <div className="flex flex-wrap gap-x-6 gap-y-1 px-4 py-3 font-mono text-xs text-muted">
                      {e.fields.map((f) => (
                        <span key={f}>{f}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CaseSection>
          )}

          <CaseSection number={project.database ? "09" : "08"} title="Results">
            <ul className="space-y-3">
              {project.results.map((r) => (
                <li key={r} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full" style={{ backgroundColor: accent }} />
                  {r}
                </li>
              ))}
            </ul>
          </CaseSection>

          <CaseSection number={project.database ? "10" : "09"} title="Lessons learned">
            <ul className="space-y-3">
              {project.lessons.map((l) => (
                <li key={l} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-1.5 font-mono text-accent">—</span>
                  {l}
                </li>
              ))}
            </ul>
          </CaseSection>
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-28 space-y-8">
            <div className="rounded border border-line p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                Tech stack
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <TechTag key={s} name={s} />
                ))}
              </div>
            </div>
            <div className="rounded border border-line p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                Links
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                {project.github && (
                  <li>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                    >
                      GitHub <ArrowUpRight className="size-3.5" />
                    </a>
                  </li>
                )}
                {project.live && (
                  <li>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                    >
                      Live demo <ArrowUpRight className="size-3.5" />
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}

function CaseSection({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal className="mt-16 first:mt-0">
      <div className="flex items-baseline gap-4 border-b border-line pb-4">
        <span className="font-mono text-sm text-accent">{number}</span>
        <h2 className="font-display text-2xl font-bold tracking-tight">{title}</h2>
      </div>
      <div className="mt-6">{children}</div>
    </Reveal>
  );
}
