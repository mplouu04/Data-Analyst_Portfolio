"use client";

import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  const isComingSoon = project.status === "coming-soon";
  const sparklineData =
    project.kpiTrend?.map((value, index) => ({ index, value })) ?? [];

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-white/5 backdrop-blur transition-colors duration-200 hover:border-primary/50",
        isComingSoon && "opacity-75",
        className
      )}
    >
      <div className="relative aspect-video overflow-hidden bg-surface">
        <Image
          src={project.thumbnail}
          alt={`${project.title} project thumbnail`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {isComingSoon && (
          <span className="absolute right-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-muted">
            Coming Soon
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap gap-2">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs text-muted"
            >
              {tool}
            </span>
          ))}
        </div>

        <h3 className="font-heading text-lg font-semibold text-foreground">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-secondary">{project.impact}</p>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        {project.kpi && sparklineData.length > 0 && (
          <div className="mt-4 rounded-lg border border-border bg-background/50 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-xs text-muted">KPI Trend</span>
              <span className="text-xs font-medium text-success">{project.kpi}</span>
            </div>
            <div className="h-12 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sparklineData}>
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#10B981"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#111827",
                      border: "1px solid #1E293B",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {project.methodology.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-xs text-primary"
            >
              {tag}
            </span>
          ))}
        </div>

        {!isComingSoon && (
          <div className="mt-5 flex gap-3">
            <Link
              href={project.caseStudyUrl}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors duration-200 hover:bg-primary/90 cursor-pointer"
            >
              Case Study
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-white/5 cursor-pointer"
              aria-label={`View ${project.title} on GitHub`}
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
