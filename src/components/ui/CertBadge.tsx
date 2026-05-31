import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Certification } from "@/data/certifications";

interface CertBadgeProps {
  cert: Certification;
  className?: string;
}

export function CertBadge({ cert, className }: CertBadgeProps) {
  return (
    <article
      className={cn(
        "relative rounded-xl border border-border bg-white/5 p-6 backdrop-blur transition-colors duration-200 hover:border-primary/50",
        cert.featured && "border-primary/30",
        className
      )}
    >
      {cert.featured && (
        <span className="mb-3 inline-flex rounded-full bg-primary/20 px-2.5 py-0.5 text-xs font-medium text-primary">
          Featured
        </span>
      )}
      <time
        dateTime={cert.date}
        className="font-mono text-xs uppercase tracking-wide text-muted"
      >
        {new Date(cert.date).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </time>
      <h3 className="mt-2 font-heading text-lg font-semibold text-foreground">
        {cert.title}
      </h3>
      <p className="mt-1 text-sm font-medium text-secondary">{cert.issuer}</p>
      <p className="mt-3 text-sm leading-relaxed text-muted">{cert.description}</p>
      {cert.verificationUrl !== "#" && (
        <a
          href={cert.verificationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-sm text-primary transition-colors duration-200 hover:text-primary/80 cursor-pointer"
        >
          Verify credential
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      )}
    </article>
  );
}
