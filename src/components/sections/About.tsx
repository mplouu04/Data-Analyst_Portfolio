"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MapPin, GraduationCap, Briefcase } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ActivityHeatmap, LearningLineChart } from "@/components/ui/ChartPreview";
import { aboutFacts } from "@/data/platforms";

const factIcons = {
  Location: MapPin,
  Program: GraduationCap,
  Status: Briefcase,
};

export function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <SectionWrapper id="about" subtitle="About Me" title="My Data Analytics Journey">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative mx-auto aspect-square max-w-sm overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary/20 to-secondary/20">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full border-2 border-primary/50 bg-surface font-heading text-4xl font-bold text-primary">
                  MP
                </div>
                <p className="mt-4 font-mono text-sm text-muted">Your Photo Here</p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {aboutFacts.map((fact) => {
              const Icon = factIcons[fact.label as keyof typeof factIcons] || MapPin;
              return (
                <span
                  key={fact.label}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-4 py-2 text-sm text-muted"
                >
                  <Icon className="h-4 w-4 text-secondary" aria-hidden="true" />
                  <span className="font-medium text-foreground">{fact.value}</span>
                </span>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-6"
        >
          <p className="text-lg leading-relaxed text-muted">
            Hi, I&apos;m an aspiring data analyst with a strong desire to learn and grow.
            I&apos;m excited to bring my passion and dedication to turning raw data into
            meaningful business insights.
          </p>

          <blockquote className="border-l-4 border-primary pl-4 italic text-foreground">
            &ldquo;Data is only valuable when it tells a story that drives action.&rdquo;
          </blockquote>

          <p className="leading-relaxed text-muted">
            My journey began when I discovered the power of data analytics to solve
            real-world problems. I enrolled in a comprehensive data analytics program where
            I built a solid foundation in Excel, SQL, Power BI, and Python.
          </p>

          <p className="leading-relaxed text-muted">
            Beyond formal education, I continue learning through online courses, virtual
            internships, and personal projects. I&apos;m confident that my foundation and
            eagerness to learn will enable me to excel and make valuable contributions to
            any organization.
          </p>
        </motion.div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <LearningLineChart />
        <ActivityHeatmap />
      </div>
    </SectionWrapper>
  );
}
