/** Minimal line-art reindeer head — Christmas accent. */
export function Reindeer({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {/* Antlers */}
      <path d="M50 46 C42 36 34 30 24 28 M48 42 C42 32 38 26 40 18 M46 50 C40 44 32 42 26 44" />
      <path d="M94 46 C102 36 110 30 120 28 M96 42 C102 32 106 26 104 18 M98 50 C104 44 112 42 118 44" />
      {/* Ears */}
      <path d="M50 52 L40 56 M94 52 L104 56" />
      {/* Head */}
      <path d="M52 56 C52 44 60 36 72 36 C84 36 92 44 92 56 C92 68 86 80 72 84 C58 80 52 68 52 56 Z" />
      {/* Muzzle */}
      <path d="M62 66 C64 74 70 78 72 78 C74 78 80 74 82 66" />
      {/* Nose */}
      <circle cx="72" cy="70" r="4.5" fill="currentColor" stroke="none" className="text-accent" />
      {/* Eyes */}
      <circle cx="62" cy="54" r="2.5" fill="currentColor" stroke="none" />
      <circle cx="82" cy="54" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
