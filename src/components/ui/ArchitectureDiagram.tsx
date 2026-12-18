import { ChevronDown } from "lucide-react";
import { getTechIconAssetFuzzy } from "@/lib/tech-icons";

interface Layer {
  name: string;
  items: string[];
}

export function ArchitectureDiagram({
  layers,
  accent,
}: {
  layers: Layer[];
  accent: string;
}) {
  return (
    <div className="mt-8">
      {layers.map((layer, i) => (
        <div key={layer.name}>
          {i > 0 && (
            <div className="flex justify-center py-1" aria-hidden="true">
              <ChevronDown className="size-5" style={{ color: accent }} />
            </div>
          )}
          <div className="overflow-hidden rounded border border-line bg-paper">
            <div
              className="border-b border-line px-5 py-2.5 font-mono text-xs uppercase tracking-[0.2em] text-paper"
              style={{ backgroundColor: accent }}
            >
              {layer.name}
            </div>
            <div className="grid gap-2 p-4 sm:grid-cols-2 lg:grid-cols-3">
              {layer.items.map((item) => {
                const asset = getTechIconAssetFuzzy(item);
                return (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded border border-line bg-paper px-3 py-2.5"
                  >
                    {asset?.kind === "img" ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={asset.src} alt="" aria-hidden="true" className="size-4 shrink-0" />
                    ) : asset?.kind === "si" ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill={`#${asset.icon.hex}`}
                        aria-hidden="true"
                        className="size-4 shrink-0"
                      >
                        <path d={asset.icon.path} />
                      </svg>
                    ) : (
                      <span
                        className="size-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: accent }}
                      />
                    )}
                    <span className="text-xs leading-snug text-ink">{item}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
