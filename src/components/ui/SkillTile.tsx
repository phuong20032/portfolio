import { TechIcon } from "@/components/ui/TechIcon";

export function SkillTile({ name }: { name: string }) {
  return (
    <div className="flex w-24 shrink-0 flex-col items-center gap-2.5">
      <span className="flex size-14 items-center justify-center">
        <TechIcon name={name} className="size-7" />
      </span>
      <span className="text-center text-[11px] leading-tight text-paper/60">{name}</span>
    </div>
  );
}
