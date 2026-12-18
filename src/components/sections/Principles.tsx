import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";

const principles = [
  {
    n: "01",
    title: "Correctness over cleverness",
    body: "A boring solution that is obviously right beats an elegant one that is subtly wrong. I optimize for the person debugging at 2am — often me.",
  },
  {
    n: "02",
    title: "Trade-offs, stated plainly",
    body: "Every architecture decision is a trade-off. I write them down, measure what I can, and revisit when the constraints change.",
  },
  {
    n: "03",
    title: "Security is a habit, not a phase",
    body: "Least privilege, managed secrets, and boring access controls. Security bolted on at the end is theater — I build it into the pipeline from day one.",
  },
];

export function Principles() {
  return (
    <section className="border-t border-line bg-pastel py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionLabel index="02">Principles</SectionLabel>
          <h2 className="max-w-2xl font-display text-4xl font-bold leading-[1.02] tracking-tight md:text-5xl">
            How I think about engineering
          </h2>
        </Reveal>

        <div className="mt-16">
          {principles.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.08}>
              <div className="grid gap-4 border-t border-line py-10 last:border-b md:grid-cols-12 md:gap-8">
                <span className="font-display text-5xl font-bold text-accent md:col-span-2 md:text-6xl">
                  {p.n}
                </span>
                <h3 className="font-display text-2xl font-bold tracking-tight md:col-span-4 md:text-3xl">
                  {p.title}
                </h3>
                <p className="max-w-xl text-base leading-relaxed text-muted md:col-span-6">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
