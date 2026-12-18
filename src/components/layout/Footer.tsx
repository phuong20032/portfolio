import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { site } from "@/data/site";

async function copyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await copyrightYear();

  return (
    <footer id="contact" className="scroll-mt-20 border-t border-line bg-dark text-paper">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md">
            <p className="font-display text-3xl font-bold leading-tight md:text-4xl">
              Let&apos;s build something
              <br />
              worth shipping.
            </p>
            <p className="mt-4 text-sm text-paper/60">{site.availability}</p>
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-2 text-paper/80 transition-colors hover:text-accent"
            >
              <Mail className="size-4" /> {site.email}
            </a>
            <div className="flex gap-4 pt-1">
              <a
                href={site.social.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-paper/60 transition-colors hover:text-accent"
              >
                <GithubIcon light className="size-5" />
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-paper/60 transition-colors hover:text-accent"
              >
                <LinkedinIcon light className="size-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-paper/10 pt-6 font-mono text-xs text-paper/40 sm:flex-row sm:justify-between">
          <span>© {year} {site.name}</span>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/#about" className="transition-colors hover:text-paper">
              About
            </Link>
            <Link href="/#skills" className="transition-colors hover:text-paper">
              Skills
            </Link>
            <Link href="/#experience" className="transition-colors hover:text-paper">
              Experience
            </Link>
            <Link href="/#work" className="transition-colors hover:text-paper">
              Work
            </Link>
            <a href={`mailto:${site.email}`} className="transition-colors hover:text-paper">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
