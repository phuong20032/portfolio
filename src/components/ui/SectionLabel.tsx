export function SectionLabel({
  index,
  children,
  className = "",
}: {
  index: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted ${className}`}
    >
      <span className="text-accent">{index}</span>
      <span aria-hidden="true" className="h-px w-10 bg-line" />
      {children}
    </p>
  );
}
