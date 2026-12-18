import { getTechIconAsset } from "@/lib/tech-icons";

export function TechIcon({ name, className = "size-7" }: { name: string; className?: string }) {
  const asset = getTechIconAsset(name);
  if (!asset) return null;
  if (asset.kind === "img") {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={asset.src} alt="" aria-hidden="true" className={className} />;
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill={`#${asset.icon.hex}`}
      aria-hidden="true"
      className={className}
    >
      <path d={asset.icon.path} />
    </svg>
  );
}
