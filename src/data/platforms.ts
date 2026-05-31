export interface Platform {
  id: string;
  name: string;
  description: string;
  url: string;
  icon: string;
  itemCount: string;
  order: number;
}

export const platforms: Platform[] = [
  {
    id: "github",
    name: "GitHub",
    description: "Source code, notebooks, and project repositories for all analytics work.",
    url: "https://github.com/yourusername",
    icon: "github",
    itemCount: "12 repositories",
    order: 1,
  },
  {
    id: "kaggle",
    name: "Kaggle",
    description: "Datasets, notebooks, and competition submissions.",
    url: "https://kaggle.com/yourusername",
    icon: "kaggle",
    itemCount: "5 notebooks",
    order: 2,
  },
  {
    id: "medium",
    name: "Medium",
    description: "Project documentation, case study write-ups, and learning notes.",
    url: "https://medium.com/@yourusername",
    icon: "medium",
    itemCount: "8 articles",
    order: 3,
  },
  {
    id: "tableau",
    name: "Tableau Public",
    description: "Interactive dashboards and visual analytics published for public viewing.",
    url: "https://public.tableau.com/app/profile/yourusername",
    icon: "tableau",
    itemCount: "Coming soon",
    order: 4,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    description: "Professional profile, certifications, and career updates.",
    url: "https://linkedin.com/in/yourusername",
    icon: "linkedin",
    itemCount: "Connect",
    order: 5,
  },
  {
    id: "novypro",
    name: "novyPro",
    description: "Power BI dashboards shared and published for portfolio showcase.",
    url: "https://novypro.com/example",
    icon: "powerbi",
    itemCount: "4 dashboards",
    order: 6,
  },
];

export interface Dashboard {
  id: string;
  title: string;
  description: string;
  tool: "Power BI" | "Tableau";
  embedUrl: string;
  thumbnail: string;
  liveDemo: boolean;
}

export const dashboards: Dashboard[] = [
  {
    id: "churn-dashboard",
    title: "Customer Churn Dashboard",
    description:
      "Interactive Power BI dashboard tracking churn rates by contract type, tenure, and service usage.",
    tool: "Power BI",
    embedUrl: "",
    thumbnail: "/images/projects/churn-analysis.svg",
    liveDemo: false,
  },
  {
    id: "sales-dashboard",
    title: "Supermarket Sales Dashboard",
    description:
      "Comprehensive sales performance overview with revenue, profit margins, and customer segmentation.",
    tool: "Power BI",
    embedUrl: "",
    thumbnail: "/images/projects/ecommerce.svg",
    liveDemo: false,
  },
  {
    id: "hr-dashboard",
    title: "HR Analytics Dashboard",
    description: "Workforce analytics covering attrition, department metrics, and diversity KPIs.",
    tool: "Tableau",
    embedUrl: "",
    thumbnail: "/images/projects/placeholder.svg",
    liveDemo: false,
  },
];

export interface CaseStudy {
  id: string;
  title: string;
  situation: string;
  task: string;
  analysis: string;
  result: string;
  dataset: string;
  tools: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: "customer-churn-analysis",
    title: "Customer Churn Analysis",
    situation:
      "A telecommunications company was losing customers at an accelerating rate, impacting monthly recurring revenue.",
    task:
      "Identify the primary drivers of customer churn and recommend targeted retention strategies.",
    analysis:
      "Performed EDA on 7,000+ customer records, analyzed churn by contract type, tenure, and service bundles. Built logistic regression model and Power BI dashboard for stakeholder reporting.",
    result:
      "Identified month-to-month contracts and lack of online security as top churn drivers. Recommended retention campaigns projected to reduce churn by 15%.",
    dataset: "7,043 customer records with 21 features",
    tools: ["SQL", "Power BI", "Python"],
  },
  {
    id: "sales-forecasting",
    title: "Store Sales Time Series Forecasting",
    situation:
      "A retail chain needed accurate sales forecasts to optimize inventory across 54 store locations.",
    task:
      "Build a forecasting model to predict store-level sales for the next 3 months.",
    analysis:
      "Cleaned and aggregated daily sales data, decomposed seasonality trends, and compared ARIMA vs Prophet models using walk-forward validation.",
    result:
      "Delivered 92% accurate 3-month forecasts enabling inventory planners to reduce overstock by an estimated 8%.",
    dataset: "3 years of daily sales across 54 stores",
    tools: ["Python", "Pandas", "Statsmodels"],
  },
];

export const heroStats = {
  projects: 10,
  tools: 6,
  certifications: 5,
};

export const aboutFacts = [
  { label: "Location", value: "Your City, Country" },
  { label: "Program", value: "Data Analytics Bootcamp" },
  { label: "Status", value: "Open to Work" },
];

export const activityHeatmap = Array.from({ length: 52 }, (_, weekIndex) =>
  Array.from({ length: 7 }, (_, dayIndex) => {
    const seed = (weekIndex * 7 + dayIndex) % 11;
    if (seed < 4) return 0;
    return (seed % 4) + 1;
  })
);
