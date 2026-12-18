import Image from "next/image";

/**
 * Cover visual for a project case study.
 * Renders `project.image` when provided; otherwise a stylized
 * blueprint-style placeholder tinted with the project accent.
 */
export function ProjectCover({
  image,
  name,
  category,
  index,
  accent,
}: {
  image?: string;
  name: string;
  category: string;
  index: number;
  accent: string;
}) {
  if (image) {
    return (
      <div className="relative aspect-[21/9] w-full overflow-hidden rounded border border-line">
        <Image
          src={image}
          alt={`${name} — project cover`}
          fill
          className="object-cover"
          sizes="(min-width: 1152px) 1056px, 100vw"
          priority
        />
      </div>
    );
  }

  return (
    <div
      className="relative flex aspect-[21/9] w-full items-end overflow-hidden rounded border border-line"
      style={{
        background: `linear-gradient(120deg, ${accent}14 0%, ${accent}05 45%, transparent 100%)`,
      }}
      aria-hidden="true"
    >
      {/* blueprint grid */}
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(20 20 20 / 0.05) 1px, transparent 1px), linear-gradient(90deg, rgb(20 20 20 / 0.05) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      {/* accent glow */}
      <div
        className="absolute -right-24 -top-24 size-96 rounded-full blur-3xl"
        style={{ backgroundColor: `${accent}1f` }}
      />
      {/* watermark index */}
      <span
        className="pointer-events-none absolute -bottom-8 right-6 select-none font-display text-[10rem] font-bold leading-none text-transparent md:text-[13rem]"
        style={{ WebkitTextStroke: `1.5px ${accent}33` }}
      >
        {String(index).padStart(2, "0")}
      </span>
      {/* label strip */}
      <div className="relative flex w-full items-center justify-between px-6 py-4">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
          {category}
        </span>
        <span
          className="font-mono text-xs uppercase tracking-[0.25em]"
          style={{ color: accent }}
        >
          {name}
        </span>
      </div>
    </div>
  );
}
