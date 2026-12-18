import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { experience } from "@/data/experience";

const education = experience.filter((e) => e.kind === "education");

export function EducationSection() {
  return (
    <section id="education" className="scroll-mt-20 border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionLabel index="04">Education</SectionLabel>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Education
          </h2>
        </Reveal>

        <div className="mt-14">
          {education.map((item, i) => (
            <Reveal key={`${item.org}-${item.period}`} delay={i * 0.05}>
              <article className="grid gap-3 border-t border-line py-8 last:border-b md:grid-cols-12 md:gap-8">
                <span className="font-mono text-sm text-muted md:col-span-3">
                  {item.period}
                </span>
                <div className="md:col-span-9">
                  <p className="flex items-center gap-2 font-display text-xl font-bold md:text-2xl">
                    {item.logo && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.logo}
                        alt=""
                        className="h-6 w-auto max-w-28 object-contain object-left"
                      />
                    )}
                    {item.org}
                  </p>
                  <p className="mt-1 text-sm font-medium text-muted">{item.role}</p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                    {item.summary}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
