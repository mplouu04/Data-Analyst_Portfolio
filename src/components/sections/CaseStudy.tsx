"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { caseStudies } from "@/data/platforms";

export function CaseStudy() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <SectionWrapper
      id="case-studies"
      subtitle="Case Studies"
      title="Analytical Problem Solving"
    >
      <div className="space-y-8">
        {caseStudies.map((study, index) => (
          <motion.article
            key={study.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="rounded-xl border border-border bg-white/5 p-6 backdrop-blur md:p-8"
          >
            <h3 className="font-heading text-xl font-semibold text-foreground md:text-2xl">
              {study.title}
            </h3>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-secondary">
                  Situation
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{study.situation}</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-secondary">
                  Task
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{study.task}</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-secondary">
                  Analysis
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{study.analysis}</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-secondary">
                  Result
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{study.result}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-border pt-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-muted">
                  Dataset
                </span>
                <p className="mt-1 text-sm text-foreground">{study.dataset}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {study.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}
