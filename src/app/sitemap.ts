import type { MetadataRoute } from "next";
import { FEATURED_PROJECTS } from "@/lib/projects-data";
import { getCanonicalUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectEntries: MetadataRoute.Sitemap = FEATURED_PROJECTS.map(
    (project) => ({
      url: getCanonicalUrl(`/projects/${project.slug}`),
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  return [
    {
      url: getCanonicalUrl("/"),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectEntries,
  ];
}
