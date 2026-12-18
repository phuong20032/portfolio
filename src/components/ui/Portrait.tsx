import { site } from "@/data/site";

/**
 * Cut-out portrait (background removed). Uses /images/avatar.svg as a
 * sample avatar — replace with a real transparent-background photo later.
 */
export function Portrait({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/avatar.svg"
      alt={`Portrait of ${site.name}`}
      className={className}
    />
  );
}
