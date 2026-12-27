import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BRAND_IDENTITY } from "@/lib/design-system";
import { TECHNICAL_INSIGHTS, getInsightBySlug } from "@/lib/insights-data";
import {
  getAssetAbsoluteUrl,
  getBreadcrumbJsonLd,
  getCanonicalUrl,
  getInsightJsonLd,
} from "@/lib/seo";
import { InsightDetailExperience } from "@/components/insights/InsightDetailExperience";

interface InsightRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return TECHNICAL_INSIGHTS.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: InsightRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) {
    return {
      title: `Article Not Found | ${BRAND_IDENTITY.name}`,
    };
  }

  const canonical = getCanonicalUrl(`/insights/${article.slug}`);
  const ogImage = getAssetAbsoluteUrl(BRAND_IDENTITY.portraitPath);

  return {
    title: article.seoTitle,
    description: article.seoDescription,
    keywords: article.keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "article",
      url: canonical,
      title: article.seoTitle,
      description: article.seoDescription,
      publishedTime: article.publishedAt,
      authors: [BRAND_IDENTITY.name],
      images: [
        {
          url: ogImage,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description: article.seoDescription,
      images: [ogImage],
    },
  };
}

export default async function InsightDetailPage({ params }: InsightRouteProps) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) {
    notFound();
  }

  const articleJsonLd = getInsightJsonLd(article);
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Insights", path: "/insights" },
    { name: article.category, path: `/insights/${article.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([articleJsonLd, breadcrumbJsonLd]),
        }}
      />
      <InsightDetailExperience article={article} />
    </>
  );
}
