"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toolsByProjectCount } from "@/data/skills";
import { learningProgress } from "@/data/certifications";
import { projectCategoryBreakdown } from "@/data/projects";
import { activityHeatmap } from "@/data/platforms";

const tooltipStyle = {
  background: "#111827",
  border: "1px solid #1E293B",
  borderRadius: "8px",
  fontSize: "12px",
  color: "#F1F5F9",
};

export function ToolsBarChart() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="rounded-xl border border-border bg-white/5 p-6 backdrop-blur"
    >
      <h3 className="font-heading text-lg font-semibold text-foreground">
        Tools by Project Count
      </h3>
      <p className="mt-1 text-sm text-muted">Distribution across portfolio projects</p>
      <div className="mt-6 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={toolsByProjectCount}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
            <XAxis dataKey="tool" stroke="#94A3B8" fontSize={12} />
            <YAxis stroke="#94A3B8" fontSize={12} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="count" fill="#3B82F6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

export function LearningLineChart() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="rounded-xl border border-border bg-white/5 p-6 backdrop-blur"
    >
      <h3 className="font-heading text-lg font-semibold text-foreground">
        Learning Progress
      </h3>
      <p className="mt-1 text-sm text-muted">Study hours over time</p>
      <div className="mt-6 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={learningProgress}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
            <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} />
            <YAxis stroke="#94A3B8" fontSize={12} />
            <Tooltip contentStyle={tooltipStyle} />
            <Line
              type="monotone"
              dataKey="hours"
              stroke="#06B6D4"
              strokeWidth={3}
              dot={{ fill: "#06B6D4", r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

export function ProjectDonutChart() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="rounded-xl border border-border bg-white/5 p-6 backdrop-blur"
    >
      <h3 className="font-heading text-lg font-semibold text-foreground">
        Project Categories
      </h3>
      <p className="mt-1 text-sm text-muted">Breakdown by analysis type</p>
      <div className="mt-6 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={projectCategoryBreakdown}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={4}
              dataKey="value"
              nameKey="name"
            >
              {projectCategoryBreakdown.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        {projectCategoryBreakdown.map((item) => (
          <div key={item.name} className="flex items-center gap-2 text-xs text-muted">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: item.color }}
              aria-hidden="true"
            />
            {item.name}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function ActivityHeatmap() {
  const intensityColors = [
    "bg-border",
    "bg-primary/30",
    "bg-primary/50",
    "bg-primary/70",
    "bg-primary",
  ];

  return (
    <div className="rounded-xl border border-border bg-white/5 p-6 backdrop-blur">
      <h3 className="font-heading text-lg font-semibold text-foreground">
        Learning Activity
      </h3>
      <p className="mt-1 text-sm text-muted">Weekly study and project activity</p>
      <div
        className="mt-6 overflow-x-auto"
        role="img"
        aria-label="Activity heatmap showing weekly learning intensity"
      >
        <div className="inline-flex gap-1">
          {activityHeatmap.map((week, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-1">
              {week.map((level, dayIndex) => (
                <div
                  key={`${weekIndex}-${dayIndex}`}
                  className={`h-3 w-3 rounded-sm ${intensityColors[level]}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
