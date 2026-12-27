import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FEATURED_PROJECTS, getProjectBySlug } from "@/lib/projects-data";
import { BRAND_IDENTITY } from "@/lib/design-system";
import {
  getAssetAbsoluteUrl,
  getBreadcrumbJsonLd,
  getCanonicalUrl,
  getProjectJsonLd,
} from "@/lib/seo";
import { CaseStudyExperience } from "@/components/projects/CaseStudyExperience";

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: `Case Study — ${BRAND_IDENTITY.title}`,
      robots: { index: false, follow: false },
    };
  }

  const canonical = getCanonicalUrl(`/projects/${project.slug}`);
  const ogImage = getAssetAbsoluteUrl(project.image);
  const fullTitle = `${project.name} — ${project.subtitle}`;

  return {
    title: fullTitle,
    description: project.shortDescription,
    alternates: {
      canonical,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "article",
      url: canonical,
      title: `${project.name} — Case Study | ${BRAND_IDENTITY.name}`,
      description: project.shortDescription,
      images: [
        {
          url: ogImage,
          alt: `${project.name} visual showcase`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} — Case Study | ${BRAND_IDENTITY.name}`,
      description: project.shortDescription,
      images: [ogImage],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const projectJsonLd = getProjectJsonLd(project);
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/#projects" },
    { name: project.name, path: `/projects/${project.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([projectJsonLd, breadcrumbJsonLd]),
        }}
      />
      <CaseStudyExperience project={project} />
    </>
  );
}
