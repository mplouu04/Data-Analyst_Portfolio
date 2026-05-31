export type SkillLevel = "Beginner" | "Intermediate" | "Advanced";

export type SkillCategory =
  | "Spreadsheets"
  | "Databases"
  | "Programming"
  | "Visualization"
  | "Statistics";

export interface Skill {
  name: string;
  icon: string;
  level: SkillLevel;
  category: SkillCategory;
  tags: string[];
}

export const skills: Skill[] = [
  {
    name: "Excel",
    icon: "microsoftexcel",
    level: "Advanced",
    category: "Spreadsheets",
    tags: ["Pivot Tables", "XLOOKUP", "Power Query"],
  },
  {
    name: "SQL",
    icon: "postgresql",
    level: "Advanced",
    category: "Databases",
    tags: ["Joins", "CTEs", "Window Functions"],
  },
  {
    name: "Python",
    icon: "python",
    level: "Intermediate",
    category: "Programming",
    tags: ["Pandas", "NumPy", "Scikit-learn"],
  },
  {
    name: "Power BI",
    icon: "powerbi",
    level: "Advanced",
    category: "Visualization",
    tags: ["DAX", "Data Modeling", "Dashboards"],
  },
  {
    name: "Tableau",
    icon: "tableau",
    level: "Intermediate",
    category: "Visualization",
    tags: ["Calculated Fields", "LOD", "Storytelling"],
  },
  {
    name: "Statistics",
    icon: "chartdot",
    level: "Intermediate",
    category: "Statistics",
    tags: ["Hypothesis Testing", "Regression", "A/B Testing"],
  },
];

export const skillCategories: SkillCategory[] = [
  "Spreadsheets",
  "Databases",
  "Programming",
  "Visualization",
  "Statistics",
];

export const toolsByProjectCount = [
  { tool: "SQL", count: 8 },
  { tool: "Power BI", count: 6 },
  { tool: "Python", count: 5 },
  { tool: "Excel", count: 4 },
  { tool: "Tableau", count: 2 },
];
