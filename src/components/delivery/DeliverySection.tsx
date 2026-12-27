"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Layers, Rocket } from "lucide-react";
import {
  DELIVERY_SECTION_COPY,
  PRODUCT_DELIVERY_CATEGORIES,
} from "@/lib/delivery-data";
import { MOTION_PRINCIPLES } from "@/lib/design-system";
import { KineticText } from "@/components/typography/KineticText";
import { DeliveryPipeline } from "@/components/delivery/DeliveryPipeline";
import { ConceptualPipelineDiagram } from "@/components/delivery/ConceptualPipelineDiagram";
import { AiDeliveryWorkflow } from "@/components/delivery/AiDeliveryWorkflow";

const GameEngineeringShowcase = dynamic(
  () =>
    import("@/components/delivery/GameEngineeringShowcase").then(
      (m) => m.GameEngineeringShowcase
    ),
  {
    loading: () => (
      <div className="surface-glass mt-12 h-[360px] rounded-3xl p-8 sm:mt-16" />
    ),
  }
);

export function DeliverySection() {
  return (
    <section
      id="delivery"
      className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/35 py-20 backdrop-blur-[2px] sm:py-24 lg:py-32"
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
            <Rocket className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
            <span className="font-mono-tech text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--accent-ink)]">
              {DELIVERY_SECTION_COPY.eyebrow}
            </span>
          </span>
        </motion.div>

        {/* Character-by-Character Main Heading */}
        <div className="w-full [container-type:inline-size]">
          <KineticText
            as="h2"
            text={DELIVERY_SECTION_COPY.heading}
            mode="chars"
            triggerOnView
            chromeGradient
            lightSweep
            className="font-display text-[clamp(1.45rem,6.2cqw,4.4rem)] font-extrabold leading-[0.98] tracking-[-0.025em]"
          />
        </div>

        {/* Supporting Quote + Scope Clarification */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <KineticText
              as="p"
              text={`"${DELIVERY_SECTION_COPY.supportingStatement}"`}
              mode="words"
              triggerOnView
              accentWord="deployment."
              accentClassName="text-[var(--accent-ink)]"
              className="font-display text-[clamp(1.1rem,0.95rem+1vw,1.75rem)] font-semibold leading-[1.35] text-[var(--ink-primary)]"
            />
          </div>
          <p className="text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm lg:col-span-5">
            {DELIVERY_SECTION_COPY.disclaimer}
          </p>
        </div>

        {/* 1. Interactive 9-Stage SDLC Pathway */}
        <DeliveryPipeline />

        {/* 2. Software Product Categories Strip */}
        <div className="surface-glass mt-12 rounded-3xl p-5 sm:mt-16 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[0.64rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
              <Layers className="h-3.5 w-3.5" />
              <span>SOFTWARE PRODUCT CATEGORIES WORKED ACROSS</span>
            </div>
            <span className="font-mono-tech text-[0.6rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              12 DIGITAL SOLUTION FORMATS
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {PRODUCT_DELIVERY_CATEGORIES.map((category) => (
              <span
                key={category}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                {category}
              </span>
            ))}
          </div>
        </div>

        {/* 3. Conceptual Database -> Production Architecture Diagram */}
        <ConceptualPipelineDiagram />

        {/* 4. AI-Assisted Engineering Subsection */}
        <AiDeliveryWorkflow />

        {/* 5. 2D & 3D Game Engineering Subsection */}
        <GameEngineeringShowcase />
      </div>
    </section>
  );
}
