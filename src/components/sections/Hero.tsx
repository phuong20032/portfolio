import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { Portrait } from "@/components/ui/Portrait";
import { RubikCube } from "@/components/fx/RubikCube";
import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section className="bg-warm relative flex min-h-svh flex-col overflow-hidden">
      {/* Decorative glow behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-1/4 size-[560px] rounded-full bg-accent/10 blur-3xl"
      />

      {/* Rubik's cube — spins on hover, tilts with scroll */}
      <RubikCube />

      {/* Cut-out portrait — absolute, no frame, extends to bottom/right edges */}
      <Portrait className="absolute bottom-0 right-0 z-[1] hidden h-[94%] w-auto max-w-[36vw] object-contain object-bottom xl:right-8 xl:block" />

      {/* Giant typographic headline — reference style */}
      <div className="relative z-[2] mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 pb-10 pt-28">
        <h1 className="relative font-display font-bold uppercase leading-[0.88] tracking-tight">
          {/* Echo outline layer */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 text-transparent"
            style={{ WebkitTextStroke: "1.5px rgb(20 20 20 / 0.15)" }}
          >
            {site.firstName}
            <br />
            {site.lastName}
          </span>
          <Reveal delay={0.08}>
            <span className="relative block text-[clamp(3.2rem,10vw,8rem)] xl:text-[clamp(2.8rem,5.6vw,6rem)]">{site.firstName}</span>
          </Reveal>
          <Reveal delay={0.16}>
            <span className="relative block text-[clamp(3.2rem,10vw,8rem)] text-accent xl:text-[clamp(2.8rem,5.6vw,6rem)]">
              {site.lastName}
            </span>
          </Reveal>
        </h1>

        <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal delay={0.24}>
            <p className="max-w-md text-lg leading-relaxed text-muted">{site.heroLine}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4">
              <Link
                href="/#work"
                className="group inline-flex items-center gap-2 text-base font-semibold uppercase tracking-wide text-ink transition-colors hover:text-accent"
              >
                View projects
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/#contact"
                className="group inline-flex items-center gap-2 text-base font-semibold uppercase tracking-wide text-ink transition-colors hover:text-accent">
                Let&apos;s talk
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <a
                href={site.social.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="text-muted transition-colors hover:text-accent"
              >
                <GithubIcon className="size-5" />
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="text-muted transition-colors hover:text-accent"
              >
                <LinkedinIcon className="size-5" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>

    </section>
  );
}
