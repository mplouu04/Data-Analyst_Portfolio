export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  verificationUrl: string;
  featured: boolean;
}

export const certifications: Certification[] = [
  {
    id: "google-data-analytics",
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google / Coursera",
    date: "2024-11-21",
    description:
      "Comprehensive program covering data cleaning, analysis, visualization, and capstone project using R and SQL.",
    verificationUrl: "https://coursera.org/verify/example",
    featured: true,
  },
  {
    id: "microsoft-power-platform",
    title: "Microsoft Certified: Power Platform Fundamentals",
    issuer: "Microsoft",
    date: "2024-01-21",
    description:
      "Demonstrates knowledge of Power Platform components including Power BI, Power Apps, and Power Automate.",
    verificationUrl: "https://learn.microsoft.com/en-us/credentials/example",
    featured: true,
  },
  {
    id: "pwc-power-bi",
    title: "Power BI in Data Analytics Virtual Case Experience",
    issuer: "PwC Switzerland / Forage",
    date: "2023-12-12",
    description:
      "Completed virtual case experience building dashboards for call center trends and customer churn analysis.",
    verificationUrl: "https://forage.com/example",
    featured: true,
  },
  {
    id: "accenture-analytics",
    title: "Data Analytics and Visualization Virtual Experience",
    issuer: "Accenture / Forage",
    date: "2023-12-02",
    description:
      "Hands-on experience analyzing content categories and delivering data-driven recommendations for a social media company.",
    verificationUrl: "https://forage.com/example",
    featured: false,
  },
  {
    id: "microsoft-career-essentials",
    title: "Career Essentials in Data Analysis",
    issuer: "Microsoft & LinkedIn",
    date: "2023-12-11",
    description:
      "Foundation courses covering data analytics career skills, core concepts, and applied knowledge.",
    verificationUrl: "https://linkedin.com/learning/example",
    featured: false,
  },
];

export const learningProgress = [
  { month: "Jul", hours: 20 },
  { month: "Aug", hours: 35 },
  { month: "Sep", hours: 45 },
  { month: "Oct", hours: 60 },
  { month: "Nov", hours: 75 },
  { month: "Dec", hours: 90 },
];
