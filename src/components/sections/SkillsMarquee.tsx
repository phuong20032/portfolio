import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { SkillTile } from "@/components/ui/SkillTile";
import { TechIcon } from "@/components/ui/TechIcon";
import { hasTechIcon } from "@/lib/tech-icons";
import { skillCategories } from "@/data/skills";

const withIcons = skillCategories
  .flatMap((c) => c.skills)
  .filter((s) => hasTechIcon(s));

export function SkillsMarquee() {
  const row = [...withIcons, ...withIcons];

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

      {/* Infinite logo marquee */}
      <Reveal delay={0.15} className="mt-10 overflow-hidden">
        <div className="animate-marquee flex w-max items-start gap-10 pr-10 motion-reduce:animate-none">
          {row.map((skill, i) => (
            <SkillTile key={`${skill}-${i}`} name={skill} />
          ))}
        </div>
      </Reveal>

      <div className="mx-auto mt-16 grid max-w-6xl gap-10 px-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat) => (
          <div key={cat.title}>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-paper/50">
              {cat.title}
            </h3>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-4">
              {cat.skills.map((s) =>
                hasTechIcon(s) ? (
                  <span key={s} className="flex items-center gap-2 text-sm text-paper/70">
                    <TechIcon name={s} className="size-4" />
                    {s}
                  </span>
                ) : (
                  <span key={s} className="text-sm text-paper/50">
                    {s}
                  </span>
                ),
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
