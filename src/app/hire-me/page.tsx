import type { Metadata } from "next";
import { BRAND_IDENTITY } from "@/lib/design-system";
import {
  getAssetAbsoluteUrl,
  getBreadcrumbJsonLd,
  getCanonicalUrl,
  getPersonId,
  getWebSiteId,
} from "@/lib/seo";
import { HireMeExperience } from "@/components/hire/HireMeExperience";

export const metadata: Metadata = {
  title: `Hire ${BRAND_IDENTITY.name} — Software Engineer & Freelance Product Builder`,
  description:
    "Hire Sudhanshu Shekhar, a Software Engineer based in Bengaluru, Karnataka (from Muzaffarpur, Bihar) for mobile apps, Flutter, React/Next.js web platforms, custom ERP/CRM software, or engineering roles.",
  keywords: [
    "Hire Software Engineer",
    "Hire Freelance Software Engineer",
    "Hire Software Engineer India",
    "Hire Software Engineer Bengaluru",
    "Hire Mobile App Developer",
    "Hire Flutter Developer",
    "Hire Next.js Developer",
    "Sudhanshu Shekhar Contact",
    "Er. Sudhanshu Shekhar",
  ],
  alternates: {
    canonical: getCanonicalUrl("/hire-me"),
  },
  openGraph: {
    type: "website",
    url: getCanonicalUrl("/hire-me"),
    title: `Hire ${BRAND_IDENTITY.name} — Software Engineer`,
    description:
      "Discuss freelance software development, startup MVP builds, ERP/CRM systems, or Software Engineer hiring opportunities.",
    images: [
      {
        url: getAssetAbsoluteUrl(BRAND_IDENTITY.portraitPath),
        alt: `Hire ${BRAND_IDENTITY.name} — Software Engineer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Hire ${BRAND_IDENTITY.name} — Software Engineer`,
    description:
      "Available for freelance app/software projects and Software Engineer roles across India & remote.",
    images: [getAssetAbsoluteUrl(BRAND_IDENTITY.portraitPath)],
  },
};

export default function HireMePage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Hire Me", path: "/hire-me" },
  ]);

  const contactPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${getCanonicalUrl("/hire-me")}#contact-page`,
    url: getCanonicalUrl("/hire-me"),
    name: `Hire ${BRAND_IDENTITY.name} — Software Engineer`,
    isPartOf: { "@id": getWebSiteId() },
    about: { "@id": getPersonId() },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbJsonLd, contactPageJsonLd]),
        }}
      />
      <HireMeExperience />
    </>
  );
}
