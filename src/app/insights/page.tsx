import type { Metadata } from "next";
import { BRAND_IDENTITY } from "@/lib/design-system";
import { TECHNICAL_INSIGHTS } from "@/lib/insights-data";
import {
  getAssetAbsoluteUrl,
  getBreadcrumbJsonLd,
  getCanonicalUrl,
  getPersonId,
  getWebSiteId,
} from "@/lib/seo";
import { InsightsExperience } from "@/components/insights/InsightsExperience";

export const metadata: Metadata = {
  title: `Technical Insights & Software Engineering Guides | ${BRAND_IDENTITY.name}`,
  description:
    "Engineering articles by Sudhanshu Shekhar on custom ERP architecture, Flutter vs React Native, PostgreSQL/Redis data design, Next.js SEO, and AI-assisted workflows.",
  keywords: [
    "Software Engineering Blog India",
    "Custom ERP Software Guide",
    "Flutter vs React Native Startups",
    "PostgreSQL vs Firebase",
    "Next.js Technical SEO Checklist",
    "Sudhanshu Shekhar Insights",
  ],
  alternates: {
    canonical: getCanonicalUrl("/insights"),
  },
  openGraph: {
    type: "website",
    url: getCanonicalUrl("/insights"),
    title: `Technical Insights | ${BRAND_IDENTITY.name} — Software Engineer`,
    description:
      "Practical software architecture, mobile engineering, ERP, database design, and SEO engineering guides.",
    images: [
      {
        url: getAssetAbsoluteUrl(BRAND_IDENTITY.portraitPath),
        alt: `${BRAND_IDENTITY.name} — Technical Insights`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Technical Insights | ${BRAND_IDENTITY.name}`,
    description:
      "Engineering guides on ERP systems, Flutter, PostgreSQL, Next.js SEO, and interactive software.",
    images: [getAssetAbsoluteUrl(BRAND_IDENTITY.portraitPath)],
  },
};

export default function InsightsPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Insights", path: "/insights" },
  ]);

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${getCanonicalUrl("/insights")}#blog`,
    url: getCanonicalUrl("/insights"),
    name: `Technical Insights — ${BRAND_IDENTITY.name}`,
    isPartOf: { "@id": getWebSiteId() },
    author: { "@id": getPersonId() },
    blogPost: TECHNICAL_INSIGHTS.map((article) => ({
      "@type": "BlogPosting",
      headline: article.title,
      url: getCanonicalUrl(`/insights/${article.slug}`),
      datePublished: article.publishedAt,
      author: { "@id": getPersonId() },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbJsonLd, blogJsonLd]),
        }}
      />
      <InsightsExperience />
    </>
  );
}
