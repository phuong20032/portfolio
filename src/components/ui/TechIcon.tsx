import { getTechIcon } from "@/lib/tech-icons";

export function TechIcon({ name, className = "size-7" }: { name: string; className?: string }) {
  const icon = getTechIcon(name);
  if (!icon) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      fill={`#${icon.hex}`}
      aria-hidden="true"
      className={className}
    >
      <path d={icon.path} />
    </svg>
  );
}
