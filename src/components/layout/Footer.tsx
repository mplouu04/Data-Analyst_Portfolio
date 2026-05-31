import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/lib/metadata";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-heading text-lg font-bold text-foreground">
              {siteConfig.name}
            </p>
            <p className="mt-1 text-sm text-muted">Data Analyst Portfolio</p>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-muted transition-colors duration-200 hover:bg-white/5 hover:text-foreground cursor-pointer"
              aria-label="GitHub profile"
            >
              <Github className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-muted transition-colors duration-200 hover:bg-white/5 hover:text-foreground cursor-pointer"
              aria-label="LinkedIn profile"
            >
              <Linkedin className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              href={`mailto:${siteConfig.links.email}`}
              className="rounded-lg p-2 text-muted transition-colors duration-200 hover:bg-white/5 hover:text-foreground cursor-pointer"
              aria-label="Send email"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center">
          <p className="text-sm text-muted">
            &copy; {currentYear} {siteConfig.name}. Built with Next.js, Tailwind CSS, and
            Recharts.
          </p>
        </div>
      </div>
    </footer>
  );
}
