"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { dashboards } from "@/data/platforms";

export function Dashboards() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <SectionWrapper
      id="dashboards"
      subtitle="Dashboards & Reports"
      title="Interactive Visual Analytics"
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {dashboards.map((dashboard, index) => (
          <motion.article
            key={dashboard.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="group overflow-hidden rounded-xl border border-border bg-white/5 backdrop-blur transition-colors duration-200 hover:border-primary/50"
          >
            <div className="relative aspect-video overflow-hidden bg-surface">
              <Image
                src={dashboard.thumbnail}
                alt={`${dashboard.title} dashboard preview`}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-background/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <Dialog>
                  <DialogTrigger asChild>
                    <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground cursor-pointer">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      View Details
                    </button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{dashboard.title}</DialogTitle>
                    </DialogHeader>
                    <div className="relative aspect-video overflow-hidden rounded-lg bg-surface">
                      <Image
                        src={dashboard.thumbnail}
                        alt={dashboard.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <p className="text-sm text-muted">{dashboard.description}</p>
                    {dashboard.liveDemo && dashboard.embedUrl ? (
                      <iframe
                        src={dashboard.embedUrl}
                        title={dashboard.title}
                        className="aspect-video w-full rounded-lg border border-border"
                      />
                    ) : (
                      <p className="rounded-lg border border-border bg-surface p-4 text-sm text-muted">
                        Live embed coming soon. Add your Power BI or Tableau embed URL in{" "}
                        <code className="font-mono text-primary">src/data/platforms.ts</code>
                      </p>
                    )}
                  </DialogContent>
                </Dialog>
              </div>
              {dashboard.liveDemo && (
                <span className="absolute left-3 top-3 rounded-full bg-success/20 px-3 py-1 text-xs font-medium text-success">
                  Live Demo
                </span>
              )}
            </div>

            <div className="p-5">
              <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs text-muted">
                {dashboard.tool}
              </span>
              <h3 className="mt-3 font-heading text-lg font-semibold text-foreground">
                {dashboard.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {dashboard.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}
