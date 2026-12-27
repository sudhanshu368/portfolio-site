import type { MetadataRoute } from "next";
import { TECHNICAL_INSIGHTS } from "@/lib/insights-data";
import { FEATURED_PROJECTS } from "@/lib/projects-data";
import { getCanonicalUrl } from "@/lib/seo";
import { SERVICE_OFFERINGS } from "@/lib/services-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-28T00:00:00.000Z");

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: getCanonicalUrl("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: getCanonicalUrl("/services"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: getCanonicalUrl("/hire-me"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: getCanonicalUrl("/insights"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const serviceEntries: MetadataRoute.Sitemap = SERVICE_OFFERINGS.map((service) => ({
    url: getCanonicalUrl(`/services/${service.slug}`),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const projectEntries: MetadataRoute.Sitemap = FEATURED_PROJECTS.map((project) => ({
    url: getCanonicalUrl(`/projects/${project.slug}`),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const insightEntries: MetadataRoute.Sitemap = TECHNICAL_INSIGHTS.map((article) => ({
    url: getCanonicalUrl(`/insights/${article.slug}`),
    lastModified: new Date(`${article.publishedAt}T00:00:00.000Z`),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...coreRoutes, ...serviceEntries, ...projectEntries, ...insightEntries];
}
