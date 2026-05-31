export type ProjectTool = "Power BI" | "Python" | "SQL" | "Excel" | "Tableau";

export type ProjectStatus = "complete" | "coming-soon";

export interface Project {
  id: string;
  title: string;
  impact: string;
  tools: ProjectTool[];
  description: string;
  thumbnail: string;
  caseStudyUrl: string;
  githubUrl: string;
  featured: boolean;
  status: ProjectStatus;
  methodology: string[];
  kpi?: string;
  kpiTrend?: number[];
}

export const projectFilters: Array<ProjectTool | "All"> = [
  "All",
  "Power BI",
  "Python",
  "SQL",
  "Excel",
  "Tableau",
];

export const projects: Project[] = [
  {
    id: "customer-churn-analysis",
    title: "Customer Churn Analysis",
    impact: "Identified top 3 churn drivers reducing retention risk by 15%",
    tools: ["Power BI", "SQL"],
    description:
      "Built an interactive dashboard analyzing telecom customer churn patterns across demographics, contract types, and service usage to guide retention strategy.",
    thumbnail: "/images/projects/churn-analysis.svg",
    caseStudyUrl: "#case-studies",
    githubUrl: "https://github.com/yourusername",
    featured: true,
    status: "complete",
    methodology: ["EDA", "Data Cleaning", "Visualization", "Statistical Testing"],
    kpi: "15% churn reduction",
    kpiTrend: [12, 14, 13, 15, 15, 16],
  },
  {
    id: "sales-forecasting",
    title: "Store Sales — Time Series Forecasting",
    impact: "Forecasted 3-month sales with 92% accuracy using ARIMA models",
    tools: ["Python"],
    description:
      "Applied time series forecasting techniques on retail sales data to predict future demand and support inventory planning decisions.",
    thumbnail: "/images/projects/sales-forecast.svg",
    caseStudyUrl: "#case-studies",
    githubUrl: "https://github.com/yourusername",
    featured: true,
    status: "complete",
    methodology: ["Feature Engineering", "Statistical Testing", "Visualization"],
    kpi: "92% forecast accuracy",
    kpiTrend: [85, 87, 89, 90, 91, 92],
  },
  {
    id: "customer-segmentation",
    title: "Customer Mall Segmentation",
    impact: "Segmented 200K customers into 5 clusters for targeted marketing",
    tools: ["Python"],
    description:
      "Used K-Means clustering on mall customer data to identify high-value segments based on income and spending score patterns.",
    thumbnail: "/images/projects/segmentation.svg",
    caseStudyUrl: "#case-studies",
    githubUrl: "https://github.com/yourusername",
    featured: true,
    status: "complete",
    methodology: ["EDA", "Feature Engineering", "Statistical Testing"],
    kpi: "5 customer segments",
    kpiTrend: [2, 3, 4, 4, 5, 5],
  },
  {
    id: "ecommerce-analysis",
    title: "E-Commerce Sales Analysis",
    impact: "Analyzed 100K orders to uncover top revenue drivers",
    tools: ["SQL", "Power BI"],
    description:
      "End-to-end analysis of e-commerce order data including customer geography, payment methods, and product category performance.",
    thumbnail: "/images/projects/ecommerce.svg",
    caseStudyUrl: "#case-studies",
    githubUrl: "https://github.com/yourusername",
    featured: false,
    status: "complete",
    methodology: ["Data Cleaning", "Visualization", "EDA"],
    kpi: "100K orders analyzed",
    kpiTrend: [60, 70, 80, 90, 95, 100],
  },
  {
    id: "hr-analytics-dashboard",
    title: "HR Analytics Dashboard",
    impact: "Coming soon — workforce attrition and diversity insights",
    tools: ["Tableau"],
    description:
      "Placeholder for an HR analytics dashboard covering employee attrition, department performance, and diversity metrics.",
    thumbnail: "/images/projects/placeholder.svg",
    caseStudyUrl: "#",
    githubUrl: "#",
    featured: false,
    status: "coming-soon",
    methodology: ["Visualization", "EDA"],
  },
  {
    id: "marketing-campaign-roi",
    title: "Marketing Campaign ROI Analysis",
    impact: "Coming soon — multi-channel campaign performance tracking",
    tools: ["Excel", "SQL"],
    description:
      "Placeholder for a marketing ROI analysis comparing channel performance, cost per acquisition, and conversion rates.",
    thumbnail: "/images/projects/placeholder.svg",
    caseStudyUrl: "#",
    githubUrl: "#",
    featured: false,
    status: "coming-soon",
    methodology: ["Statistical Testing", "Visualization"],
  },
];

export const projectCategoryBreakdown = [
  { name: "Business Intelligence", value: 35, color: "#3B82F6" },
  { name: "Machine Learning", value: 25, color: "#06B6D4" },
  { name: "Statistical Analysis", value: 20, color: "#10B981" },
  { name: "Data Engineering", value: 20, color: "#8B5CF6" },
];
