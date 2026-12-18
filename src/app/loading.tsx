export default function Loading() {
  return (
    <div
      className="flex min-h-svh flex-col items-center justify-center gap-6 bg-paper px-6"
      role="status"
      aria-label="Loading"
    >
      <div className="flex gap-1.5" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-2 animate-pulse rounded-full bg-accent"
            style={{ animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
        Loading
      </p>
    </div>
  );
}
