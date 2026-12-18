import { site } from "@/data/site";

/**
 * Cut-out portrait (transparent background).
 * Uses /images/portrait.png — replace the file to update the photo.
 */
export function Portrait({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/portrait.png"
      alt={`Portrait of ${site.name}`}
      className={className}
    />
  );
}
