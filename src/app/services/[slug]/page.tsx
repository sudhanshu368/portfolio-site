import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BRAND_IDENTITY } from "@/lib/design-system";
import { SERVICE_OFFERINGS, getServiceBySlug } from "@/lib/services-data";
import {
  getAssetAbsoluteUrl,
  getBreadcrumbJsonLd,
  getCanonicalUrl,
  getServiceJsonLd,
} from "@/lib/seo";
import { ServiceDetailExperience } from "@/components/services/ServiceDetailExperience";

interface ServiceRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICE_OFFERINGS.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return {
      title: `Service Not Found | ${BRAND_IDENTITY.name}`,
    };
  }

  const canonical = getCanonicalUrl(`/services/${service.slug}`);
  const ogImage = getAssetAbsoluteUrl(BRAND_IDENTITY.portraitPath);

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: service.keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      url: canonical,
      title: service.seoTitle,
      description: service.seoDescription,
      images: [
        {
          url: ogImage,
          alt: `${service.title} — ${BRAND_IDENTITY.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.seoDescription,
      images: [ogImage],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServiceRouteProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const serviceJsonLd = getServiceJsonLd(service);
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.shortTitle, path: `/services/${service.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([serviceJsonLd, breadcrumbJsonLd]),
        }}
      />
      <ServiceDetailExperience service={service} />
    </>
  );
}
