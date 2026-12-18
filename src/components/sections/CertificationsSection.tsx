import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { certifications } from "@/data/certifications";

export function CertificationsSection() {
  if (certifications.length === 0) return null;

  return (
    <section
      id="certifications"
      className="scroll-mt-20 border-t border-line py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionLabel index="05">Certifications</SectionLabel>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Certifications
          </h2>
        </Reveal>

        <div className="mt-14">
          {certifications.map((cert, i) => (
            <Reveal key={`${cert.name}-${cert.year}`} delay={i * 0.05}>
              <article className="grid gap-3 border-t border-line py-8 last:border-b md:grid-cols-12 md:gap-8">
                <span className="font-mono text-sm text-muted md:col-span-3">
                  {cert.year}
                </span>
                <div className="md:col-span-9">
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-display text-xl font-bold transition-colors hover:text-accent md:text-2xl"
                    >
                      {cert.name}
                    </a>
                  ) : (
                    <p className="font-display text-xl font-bold md:text-2xl">
                      {cert.name}
                    </p>
                  )}
                  <p className="mt-1 text-sm font-medium text-muted">{cert.issuer}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
