import type { CSSProperties } from "react";
import { getTechIconAsset } from "@/lib/tech-icons";

/**
 * Jesse-style expertise item: dark card, icon tile with a 15% brand-color
 * wash (no border), uppercase name + short description. No hover chrome.
 */
export function SkillCard({
  name,
  description,
}: {
  name: string;
  description?: string;
}) {
  const asset = getTechIconAsset(name);
  const brand =
    asset?.kind === "si" ? `#${asset.icon.hex}` : asset?.kind === "img" ? asset.color : null;
  // Whole-card glow on hover — brand color washed over the section bg
  const brandSoft = brand
    ? `color-mix(in srgb, ${brand} 22%, #141414)`
    : "rgb(250 250 247 / 0.05)";

  return (
    <div
      className="group flex w-[280px] shrink-0 items-center gap-5 rounded border border-transparent bg-ink px-7 py-6 transition-all duration-300 hover:border-[var(--brand)] hover:bg-[var(--brand-soft)]"
      style={
        {
          "--brand": brand ?? "transparent",
          "--brand-soft": brandSoft,
        } as CSSProperties
      }
    >
      {/* Logo — no frame, larger size */}
      <span className="flex size-12 shrink-0 items-center justify-center">
        {asset?.kind === "img" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={asset.src}
            alt=""
            aria-hidden="true"
            className="size-10"
          />
        ) : asset?.kind === "si" ? (
          <svg
            viewBox="0 0 24 24"
            fill={`#${asset.icon.hex}`}
            aria-hidden="true"
            className="size-10"
          >
            <path d={asset.icon.path} />
          </svg>
        ) : (
          <span className="px-1 text-center font-mono text-[9px] uppercase leading-tight text-paper/60">
            {name}
          </span>
        )}
      </span>

      <div className="min-w-0">
        <p className="text-[13px] font-semibold uppercase leading-tight tracking-wide text-paper">
          {name}
        </p>
        {description && (
          <p className="mt-1 text-xs leading-snug text-paper/60">{description}</p>
        )}
      </div>
    </div>
  );
}

/** Compact Jesse-style item for the grouped-by-category grid. */
export function SkillMini({ name }: { name: string }) {
  const asset = getTechIconAsset(name);

  return (
    <span className="inline-flex items-center gap-2.5 rounded border border-paper/10 bg-paper/[0.04] py-2 pl-2 pr-4">
      {asset?.kind === "img" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset.src} alt="" aria-hidden="true" className="size-6" />
      ) : asset?.kind === "si" ? (
        <svg
          viewBox="0 0 24 24"
          fill={`#${asset.icon.hex}`}
          aria-hidden="true"
          className="size-6"
        >
          <path d={asset.icon.path} />
        </svg>
      ) : (
        <span className="px-0.5 text-center font-mono text-[8px] uppercase leading-tight text-paper/60">
          {name}
        </span>
      )}
      <span className="text-xs font-medium text-paper/80">{name}</span>
    </span>
  );
}
