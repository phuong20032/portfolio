"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { ContactModal } from "@/components/layout/ContactModal";
import { nav, site } from "@/data/site";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [hash, setHash] = useState("");

  useEffect(() => {
    const update = () => setHash(window.location.hash);
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  return (
    <>
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-sm">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
      >
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight"
          onClick={() => setOpen(false)}
        >
          {site.name}
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            if (item.href === "/#contact") {
              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="cursor-pointer font-mono text-xs uppercase tracking-[0.15em] text-ink transition-colors hover:text-accent"
                >
                  {item.label}
                </button>
              );
            }
            const anchor = item.href.includes("#");
            const active = anchor
              ? pathname === "/" && hash === `#${item.href.split("#")[1]}`
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`font-mono text-xs uppercase tracking-[0.15em] transition-colors hover:text-accent ${
                  active ? "text-accent" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="flex items-center gap-3 border-l border-line pl-6">
            <a
              href={site.social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="text-muted transition-colors hover:text-accent"
            >
              <GithubIcon className="size-4" />
            </a>
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="text-muted transition-colors hover:text-accent"
            >
              <LinkedinIcon className="size-4" />
            </a>
          </div>
        </div>

        <button
          type="button"
          className="cursor-pointer text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-nav" className="border-t border-line px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {nav.map((item) => (
              <li key={item.href}>
                {item.href === "/#contact" ? (
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      setContactOpen(true);
                    }}
                    className="cursor-pointer font-display text-2xl font-medium"
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-2xl font-medium"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li className="flex gap-4 pt-2">
              <a href={site.social.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <GithubIcon className="size-5" />
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="size-5" />
              </a>
            </li>
          </ul>
        </div>
      )}

    </header>

    <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
