"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectDonutChart } from "@/components/ui/ChartPreview";
import { projects, projectFilters, type ProjectTool } from "@/data/projects";

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectTool | "All">("All");
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((p) => p.tools.includes(activeFilter));
  }, [activeFilter]);

  return (
    <SectionWrapper
      id="projects"
      subtitle="Portfolio"
      title="Featured Analytics Projects"
    >
      <div className="mb-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <FilterTabs
            filters={projectFilters}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
        </div>
        <ProjectDonutChart />
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
