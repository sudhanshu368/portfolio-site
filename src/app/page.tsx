import React from "react";
import type { Metadata } from "next";
import { BRAND_IDENTITY } from "@/lib/design-system";
import {
  getCanonicalUrl,
  getPersonJsonLd,
  getProfilePageJsonLd,
  getWebSiteJsonLd,
} from "@/lib/seo";
import { HeroSection } from "@/components/hero/HeroSection";
import { AboutIdentitySection } from "@/components/about/AboutIdentitySection";
import { ProjectsExposureSection } from "@/components/about/ProjectsExposureSection";
import { EngineeringPhilosophySection } from "@/components/about/EngineeringPhilosophySection";
import { CapabilitiesSection } from "@/components/capabilities/CapabilitiesSection";
import { EcosystemSection } from "@/components/ecosystem/EcosystemSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { CareerJourneySection } from "@/components/journey/CareerJourneySection";
import { DeliverySection } from "@/components/delivery/DeliverySection";
import { ContactSection } from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  title: `${BRAND_IDENTITY.name} — ${BRAND_IDENTITY.title} | Bengaluru & India`,
  description:
    "Sudhanshu Shekhar — Software Engineer in Bengaluru, Karnataka (from Muzaffarpur, Bihar). Worked across 30+ software projects including mobile apps, web platforms, e-commerce, custom ERP/CRM systems, AI automation, and games. Hire or start a project enquiry.",
  keywords: [
    "Sudhanshu Shekhar",
    "Sudhanshu Shekhar Software Engineer",
    "Sudhanshu Shekhar Portfolio",
    "Software Engineer Bengaluru",
    "Software Engineer Bihar",
    "Hire Freelance Software Engineer India",
    "Mobile App Development India",
    "Custom Software Development",
    "Er. Sudhanshu Shekhar",
  ],
  alternates: {
    canonical: getCanonicalUrl("/"),
  },
};

export default function HomePage() {
  const personJsonLd = getPersonJsonLd();
  const websiteJsonLd = getWebSiteJsonLd();
  const profileJsonLd = getProfilePageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([personJsonLd, websiteJsonLd, profileJsonLd]),
        }}
      />
      <HeroSection />
      <AboutIdentitySection />
      <ProjectsExposureSection />
      <EngineeringPhilosophySection />
      <CapabilitiesSection />
      <EcosystemSection />
      <ProjectsSection />
      <CareerJourneySection />
      <DeliverySection />
      <ContactSection />
    </>
  );
}
