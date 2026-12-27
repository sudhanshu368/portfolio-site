import React from "react";
import type { Metadata } from "next";
import { BRAND_IDENTITY } from "@/lib/design-system";
import {
  getCanonicalUrl,
  getPersonJsonLd,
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
  title: `${BRAND_IDENTITY.name} — ${BRAND_IDENTITY.title}`,
  description: `${BRAND_IDENTITY.supportingTagline} ${BRAND_IDENTITY.positioning}`,
  alternates: {
    canonical: getCanonicalUrl("/"),
  },
};

export default function HomePage() {
  const personJsonLd = getPersonJsonLd();
  const websiteJsonLd = getWebSiteJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([personJsonLd, websiteJsonLd]),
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
