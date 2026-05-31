"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatCounter } from "@/components/ui/StatCounter";
import { heroStats } from "@/data/platforms";
import { scrollToSection } from "@/lib/utils";
import { siteConfig } from "@/lib/metadata";

const roles = ["Data Analyst", "BI Developer", "SQL Engineer", "Visualization Specialist"];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden scroll-mt-24 pt-24"
    >
      <div className="absolute inset-0 bg-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(6, 182, 212, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 40% 80%, rgba(16, 185, 129, 0.1) 0%, transparent 50%)
            `,
            backgroundSize: "200% 200%",
            animation: shouldReduceMotion ? "none" : "gradient-shift 8s ease infinite",
          }}
        />
      </div>

      <div className="absolute right-10 top-1/3 hidden opacity-20 lg:block">
        <svg
          width="200"
          height="120"
          viewBox="0 0 200 120"
          fill="none"
          aria-hidden="true"
          className={shouldReduceMotion ? "" : "animate-float"}
        >
          <polyline
            points="0,100 40,60 80,80 120,30 160,50 200,10"
            stroke="#3B82F6"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="120" cy="30" r="4" fill="#06B6D4" />
          <circle cx="200" cy="10" r="4" fill="#10B981" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-sm uppercase tracking-widest text-secondary"
        >
          Data-Driven & Dedicated
        </motion.p>

        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 font-heading text-4xl font-bold text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {siteConfig.name}
        </motion.h1>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 h-10"
        >
          <p className="text-xl text-muted md:text-2xl">
            Aspiring{" "}
            <span className="font-semibold text-primary" aria-live="polite">
              {roles[roleIndex]}
            </span>
          </p>
        </motion.div>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg"
        >
          Turning complex data into clear, actionable insights. Passionate about SQL,
          Python, and building dashboards that drive business decisions.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button size="lg" onClick={() => scrollToSection("projects")}>
            View Projects
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => window.open("/cv.pdf", "_blank")}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download CV
          </Button>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 grid grid-cols-3 gap-8 border-t border-border pt-8"
        >
          <StatCounter value={heroStats.projects} suffix="+" label="Projects" />
          <StatCounter value={heroStats.tools} label="Tools Mastered" />
          <StatCounter value={heroStats.certifications} label="Certifications" />
        </motion.div>

        <motion.button
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          onClick={() => scrollToSection("about")}
          className="mt-12 inline-flex flex-col items-center gap-2 text-muted transition-colors duration-200 hover:text-foreground cursor-pointer"
          aria-label="Scroll to about section"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown className="h-5 w-5 animate-bounce" aria-hidden="true" />
        </motion.button>
      </div>
    </section>
  );
}
