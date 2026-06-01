import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://marlouparis-portfolio.vercel.app";

export const siteConfig = {
  name: "Marlou Paris",
  title: "Marlou Paris | Data Analyst Portfolio",
  description:
    "Data Analyst portfolio showcasing SQL, Python, Power BI, and Tableau projects. Turning data into actionable business insights.",
  url: siteUrl,
  ogImage: "/og-image.svg",
  links: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    kaggle: "https://kaggle.com/yourusername",
    email: "mptootuff@gmail.com",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  icons: {
    icon: "/favicon.svg",
  },
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Data Analyst",
    "SQL",
    "Python",
    "Power BI",
    "Tableau",
    "Data Visualization",
    "Business Intelligence",
    "Portfolio",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export function getJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: "Data Analyst",
    sameAs: [siteConfig.links.github, siteConfig.links.linkedin, siteConfig.links.kaggle],
    knowsAbout: [
      "SQL",
      "Python",
      "Power BI",
      "Tableau",
      "Excel",
      "Data Visualization",
      "Statistics",
    ],
  };
}
