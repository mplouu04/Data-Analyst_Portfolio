"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Github, BookOpen, BarChart3, Linkedin } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { platforms } from "@/data/platforms";

const platformIcons: Record<string, React.ElementType> = {
  github: Github,
  kaggle: BookOpen,
  medium: BookOpen,
  tableau: BarChart3,
  linkedin: Linkedin,
  novypro: BarChart3,
  powerbi: BarChart3,
};

export function Platforms() {
  const shouldReduceMotion = useReducedMotion();
  const sortedPlatforms = [...platforms].sort((a, b) => a.order - b.order);

  return (
    <SectionWrapper
      id="platforms"
      subtitle="Find My Work"
      title="Platforms & Profiles"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sortedPlatforms.map((platform, index) => {
          const Icon = platformIcons[platform.icon] || ExternalLink;
          return (
            <motion.div
              key={platform.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Link
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-xl border border-border bg-white/5 p-6 backdrop-blur transition-colors duration-200 hover:border-primary/50 cursor-pointer"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-muted">
                    {String(platform.order).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-200">
                  {platform.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {platform.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs font-medium text-secondary">
                    {platform.itemCount}
                  </span>
                  <ExternalLink
                    className="h-4 w-4 text-muted group-hover:text-primary transition-colors duration-200"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
