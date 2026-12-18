import Link from "next/link";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Portrait } from "@/components/ui/Portrait";
import { Reindeer } from "@/components/fx/Reindeer";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

const stats = [
  { value: "2+", label: "Years of professional experience" },
  { value: "DevOps · SecOps", label: "Engineering focus" },
  { value: "AWS", label: "Cloud platform" },
];

export function AboutTeaser() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24 md:py-32">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <SectionLabel index="01">About</SectionLabel>
            <div className="relative">
              <Portrait className="w-full max-w-xs" />
              <Reindeer className="absolute -top-6 right-0 size-14 animate-swing text-ink" />
            </div>
            <div className="mt-5">
              <p className="font-display text-sm font-bold uppercase tracking-wide">
                {site.name}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                {site.role}
              </p>
            </div>
          </Reveal>
        </div>
        <div className="md:col-span-8">
          <Reveal delay={0.1}>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight md:text-5xl">
              Engineering is the discipline of
              <br />
              <span className="text-accent">making hard things reliable.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-muted">
              <p>
                I&apos;m a software engineer graduate from FPT University (2026), focused on
                DevOps and SecOps. I currently work at Luvina Software building large-scale web
                scraping and booking-automation systems on AWS — Python/FastAPI services on
                Lambda, Playwright bots on ECS Fargate, Dockerized deploys through CodeBuild,
                and Next.js portals on top. Before that, I did a Java internship at FPT Software
                working with Spring Boot.
              </p>
              <p>
                My direction is making systems not just work, but run well — CI/CD pipelines,
                infrastructure on AWS, IAM and secrets management, and the security details most
                people skip. I care about boring reliable infrastructure, clear trade-offs, and
                code the next person can actually operate.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <dl className="mt-12 grid gap-px overflow-hidden rounded border border-line bg-line sm:grid-cols-3">
              {stats.map((s) => (
                <div key={s.label} className="bg-paper p-6">
                  <dd className="font-display text-3xl font-bold text-ink">{s.value}</dd>
                  <dt className="mt-2 block text-xs leading-snug text-muted">{s.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.3}>
            <Link
              href="/#skills"
              className="group mt-8 inline-flex items-center gap-2 border-b-2 border-line pb-1 text-sm font-semibold uppercase tracking-wide transition-colors hover:border-accent hover:text-accent"
            >
              Skills &amp; tools
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
