"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Database,
  BarChart3,
  Code2,
  Sheet,
  LineChart,
  Sigma,
} from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SkillBadge } from "@/components/ui/SkillBadge";
import { ToolsBarChart } from "@/components/ui/ChartPreview";
import { skills, skillCategories } from "@/data/skills";

const categoryIcons: Record<string, React.ElementType> = {
  Spreadsheets: Sheet,
  Databases: Database,
  Programming: Code2,
  Visualization: BarChart3,
  Statistics: Sigma,
};

const toolIconMap: Record<string, React.ElementType> = {
  microsoftexcel: Sheet,
  postgresql: Database,
  python: Code2,
  powerbi: BarChart3,
  tableau: LineChart,
  chartdot: Sigma,
};

export function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <SectionWrapper
      id="skills"
      subtitle="Technical Skills"
      title="Tools & Technologies"
    >
      <div className="mb-12 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill, index) => {
              const Icon = toolIconMap[skill.icon] || Code2;
              return (
                <motion.article
                  key={skill.name}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group rounded-xl border border-border bg-white/5 p-5 backdrop-blur transition-colors duration-200 hover:border-primary/50 cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                    </div>
                    <SkillBadge level={skill.level} />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                    {skill.name}
                  </h3>
                  <p className="mt-1 text-xs font-mono uppercase tracking-wide text-muted">
                    {skill.category}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {skill.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-surface px-2 py-0.5 text-xs text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        <ToolsBarChart />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {skillCategories.map((category) => {
          const Icon = categoryIcons[category] || Code2;
          const count = skills.filter((s) => s.category === category).length;
          return (
            <div
              key={category}
              className="flex items-center gap-3 rounded-lg border border-border bg-surface p-4"
            >
              <Icon className="h-5 w-5 text-secondary" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-foreground">{category}</p>
                <p className="text-xs text-muted">{count} tools</p>
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
