"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { CAREER_JOURNEY_COPY } from "@/lib/journey-data";
import { MOTION_PRINCIPLES } from "@/lib/design-system";
import { KineticText } from "@/components/typography/KineticText";
import { CareerTimeline } from "@/components/journey/CareerTimeline";
import { EducationShowcase } from "@/components/journey/EducationShowcase";
import { EngineeringGrowthJourney } from "@/components/journey/EngineeringGrowthJourney";
import { CertificationsShowcase } from "@/components/journey/CertificationsShowcase";

export function CareerJourneySection() {
  return (
    <section
      id="journey"
      className="relative z-10 border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: MOTION_PRINCIPLES.easeCinematic }}
          className="mb-5 flex flex-wrap items-center gap-3"
        >
          <span className="light-sweep-container inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 backdrop-blur-md">
            <Compass className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
            <span className="font-mono-tech text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--accent-ink)]">
              {CAREER_JOURNEY_COPY.eyebrow}
            </span>
          </span>
        </motion.div>

        {/* Monumental Character-Masked Heading */}
        <div className="w-full [container-type:inline-size]">
          <KineticText
            as="h2"
            text={CAREER_JOURNEY_COPY.heading}
            mode="chars"
            triggerOnView
            chromeGradient
            lightSweep
            className="font-display text-[clamp(1.65rem,6.4cqw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.025em]"
          />
        </div>

        {/* Supporting Statement */}
        <div className="mt-4 max-w-3xl">
          <KineticText
            as="p"
            text={`"${CAREER_JOURNEY_COPY.supportingStatement}"`}
            mode="words"
            triggerOnView
            accentWord="30+"
            accentClassName="text-[var(--accent-ink)]"
            className="font-display text-[clamp(1.1rem,0.95rem+1.1vw,1.8rem)] font-semibold leading-[1.35] text-[var(--ink-primary)]"
          />
        </div>

        {/* 1. Interactive Career Timeline */}
        <CareerTimeline />

        {/* 2. Verified Education Showcase */}
        <EducationShowcase />

        {/* 3. 30+ Software Projects Milestone & 9-Stage Growth Story */}
        <EngineeringGrowthJourney />

        {/* 4. Certifications & Achievements */}
        <CertificationsShowcase />
      </div>
    </section>
  );
}
