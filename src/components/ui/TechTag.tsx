import { TechIcon } from "@/components/ui/TechIcon";
import { hasTechIcon } from "@/lib/tech-icons";

export function TechTag({ name }: { name: string }) {
  const hasIcon = hasTechIcon(name);
  return (
    <span className="inline-flex items-center gap-1.5 rounded border border-line px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-muted">
      {hasIcon && <TechIcon name={name} className="size-3.5" />}
      {name}
    </span>
  );
}
