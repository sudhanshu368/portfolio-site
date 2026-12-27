import type { Metadata } from "next";
import { BRAND_IDENTITY } from "@/lib/design-system";
import { SERVICE_OFFERINGS } from "@/lib/services-data";
import {
  getAssetAbsoluteUrl,
  getBreadcrumbJsonLd,
  getCanonicalUrl,
  getPersonId,
  getWebSiteId,
} from "@/lib/seo";
import { ServicesHubExperience } from "@/components/services/ServicesHubExperience";

export const metadata: Metadata = {
  title: `Software Engineering Services | ${BRAND_IDENTITY.name} — Bengaluru & India`,
  description:
    "Explore software engineering services by Sudhanshu Shekhar: Mobile App Development, Flutter, React & Next.js Web Platforms, E-Commerce, Custom ERP/CRM Software, AI Automation, and Game Development.",
  keywords: [
    "Software Development Services India",
    "Freelance Software Engineer Bengaluru",
    "Mobile App Development India",
    "Flutter App Development",
    "Website Development Services",
    "ERP Software Development",
    "CRM Software Development",
    "Custom Software Development",
    "Sudhanshu Shekhar Services",
  ],
  alternates: {
    canonical: getCanonicalUrl("/services"),
  },
  openGraph: {
    type: "website",
    url: getCanonicalUrl("/services"),
    title: `Software Engineering Services | ${BRAND_IDENTITY.name}`,
    description:
      "Mobile apps, web platforms, e-commerce, custom ERP/CRM software, AI integrations, and 2D/3D game engineering across India and remote.",
    images: [
      {
        url: getAssetAbsoluteUrl(BRAND_IDENTITY.portraitPath),
        alt: `${BRAND_IDENTITY.name} — Software Engineering Services`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Software Engineering Services | ${BRAND_IDENTITY.name}`,
    description:
      "Mobile apps, web applications, e-commerce, ERP/CRM, and custom software services by Sudhanshu Shekhar.",
    images: [getAssetAbsoluteUrl(BRAND_IDENTITY.portraitPath)],
  },
};

export default function ServicesPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  const catalogJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${getCanonicalUrl("/services")}#collection`,
    url: getCanonicalUrl("/services"),
    name: `Software Engineering Services — ${BRAND_IDENTITY.name}`,
    isPartOf: { "@id": getWebSiteId() },
    about: { "@id": getPersonId() },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: SERVICE_OFFERINGS.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: service.title,
        url: getCanonicalUrl(`/services/${service.slug}`),
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbJsonLd, catalogJsonLd]),
        }}
      />
      <ServicesHubExperience />
    </>
  );
}
