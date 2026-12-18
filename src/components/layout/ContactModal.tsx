"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { site } from "@/data/site";

export function ContactModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/50 p-6 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Contact information"
    >
      <div
        className="relative w-full max-w-md rounded border border-line bg-paper p-8 md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact popup"
          className="absolute right-4 top-4 cursor-pointer text-muted transition-colors hover:text-accent"
        >
          <X className="size-5" />
        </button>

        <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
          Get in touch
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
          Let&apos;s talk
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">{site.heroLine}</p>

        <div className="mt-8 space-y-4">
          <a
            href={`mailto:${site.email}`}
            className="group flex items-center justify-between border-b border-line pb-3 text-lg font-semibold transition-colors hover:text-accent"
          >
            {site.email}
            <span aria-hidden="true" className="text-muted transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
          <div className="flex items-center gap-3 pt-1">
            <a
              href={site.social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="text-muted transition-colors hover:text-accent"
            >
              <GithubIcon className="size-5" />
            </a>
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="text-muted transition-colors hover:text-accent"
            >
              <LinkedinIcon className="size-5" />
            </a>
          </div>
        </div>

        <dl className="mt-8 space-y-2 border-t border-line pt-6 font-mono text-xs text-muted">
          <div className="flex justify-between">
            <dt>Location</dt>
            <dd className="text-ink">{site.location}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Status</dt>
            <dd className="text-accent">{site.availability}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
