import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { experience } from "@/data/experience";

export function ExperienceTeaser() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-line bg-pastel py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionLabel index="04">Career</SectionLabel>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Experience
          </h2>
        </Reveal>

        <div className="mt-14">
          {experience.map((item, i) => (
            <Reveal key={`${item.org}-${item.period}`} delay={i * 0.05}>
              <div className="grid gap-2 border-t border-line py-6 last:border-b md:grid-cols-12 md:gap-8">
                <span className="font-mono text-sm text-muted md:col-span-3">{item.period}</span>
                <div className="md:col-span-9">
                  <h3 className="font-display text-xl font-bold">{item.role}</h3>
                  <p className="mt-0.5 text-sm text-muted">
                    {item.org}
                    {item.location ? ` — ${item.location}` : ""}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
