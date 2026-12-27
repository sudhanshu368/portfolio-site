"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Cloud,
  Code2,
  Cpu,
  Database,
  Layers,
  Server,
  Smartphone,
  Wrench,
} from "lucide-react";
import {
  ECOSYSTEM_CATEGORIES,
  ECOSYSTEM_SECTION_COPY,
  type EcosystemCategory,
  type EcosystemCategoryId,
  type EcosystemTech,
} from "@/lib/ecosystem-data";
import { MOTION_PRINCIPLES } from "@/lib/design-system";
import { KineticText } from "@/components/typography/KineticText";
import { TechEmblem } from "@/components/ecosystem/TechEmblem";
import { AiEngineeringTools } from "@/components/ecosystem/AiEngineeringTools";
import { RelationshipFlow } from "@/components/ecosystem/RelationshipFlow";
import { updatePointerCssVars } from "@/lib/motion";

const CATEGORY_ICONS: Record<
  EcosystemCategoryId,
  React.ComponentType<{ className?: string }>
> = {
  languages: Code2,
  frontend: Layers,
  mobile: Smartphone,
  backend: Server,
  databases: Database,
  infrastructure: Cloud,
  tools: Wrench,
};

export function EcosystemSection() {
  const [activeCatId, setActiveCatId] =
    useState<EcosystemCategoryId>("languages");
  const activeCategory: EcosystemCategory =
    ECOSYSTEM_CATEGORIES.find((c) => c.id === activeCatId) ??
    ECOSYSTEM_CATEGORIES[0];

  const [selectedTech, setSelectedTech] = useState<EcosystemTech>(
    activeCategory.technologies[0]
  );

  useEffect(() => {
    setSelectedTech(activeCategory.technologies[0]);
  }, [activeCategory]);

  const handleSelectCategory = (cat: EcosystemCategory) => {
    setActiveCatId(cat.id);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("portfolio:domain-pulse", {
          detail: cat.beamShift,
        })
      );
    }
  };

  const ActiveCatIcon = CATEGORY_ICONS[activeCategory.id];

  return (
    <section
      id="ecosystem"
      className="relative z-10 border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        {/* Section Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: MOTION_PRINCIPLES.easeCinematic }}
          className="mb-5 flex flex-wrap items-center gap-3"
        >
          <span className="light-sweep-container inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 backdrop-blur-md">
            <Cpu className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
            <span className="font-mono-tech text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--accent-ink)]">
              {ECOSYSTEM_SECTION_COPY.eyebrow}
            </span>
          </span>
        </motion.div>

        {/* Kinetic Section Heading */}
        <div className="w-full [container-type:inline-size]">
          <KineticText
            as="h2"
            text={ECOSYSTEM_SECTION_COPY.heading}
            mode="chars"
            triggerOnView
            chromeGradient
            lightSweep
            className="font-display text-[clamp(1.22rem,5.4cqw,4.1rem)] font-extrabold leading-[1.02] tracking-[-0.025em]"
          />
        </div>

        <div className="mt-4 max-w-3xl">
          <KineticText
            as="p"
            text={ECOSYSTEM_SECTION_COPY.supportingStatement}
            mode="words"
            triggerOnView
            accentWord="interconnected"
            accentClassName="text-[var(--accent-ink)]"
            className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base lg:text-lg"
          />
        </div>

        {/* 7-Category Horizontal Orbital Dock (Desktop) / Touch Matrix (Mobile) */}
        <div
          role="tablist"
          aria-label="Technology ecosystem categories"
          className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:mt-12 lg:grid-cols-7 lg:gap-2.5"
        >
          {ECOSYSTEM_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id];
            const isSelected = activeCatId === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectCategory(cat)}
                className={`group relative flex min-h-[56px] flex-col justify-between overflow-hidden rounded-2xl border p-3 text-left transition-all duration-250 cursor-pointer ${
                  isSelected
                    ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)]"
                    : "surface-glass hover:border-[var(--border-strong)]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="ecosystem-active-tab"
                    transition={{
                      duration: 0.32,
                      ease: MOTION_PRINCIPLES.easeCinematic,
                    }}
                    className="absolute inset-x-3 top-0 h-[2px] rounded-full bg-[var(--accent-primary)] shadow-[0_0_10px_var(--accent-primary)]"
                  />
                )}

                <div className="flex w-full items-center justify-between gap-1.5">
                  <Icon
                    className={`h-3.5 w-3.5 transition-colors ${
                      isSelected
                        ? "text-[var(--accent-ink)]"
                        : "text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)]"
                    }`}
                  />
                  <span className="font-mono-tech text-[0.58rem] text-[var(--accent-ink)]">
                    {cat.index}
                  </span>
                </div>

                <span className="font-display mt-2 text-xs font-bold leading-tight text-[var(--ink-primary)]">
                  {cat.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Spatial Category Exploration Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            role="tabpanel"
            aria-label={activeCategory.title}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.38, ease: MOTION_PRINCIPLES.easeCinematic }}
            className="surface-glass relative mt-6 overflow-hidden rounded-3xl p-5 sm:p-8 lg:p-10"
          >
            {/* Dynamic Category Spotlight Halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full blur-[90px]"
              style={{
                background:
                  "radial-gradient(circle, var(--beam-primary) 0%, transparent 72%)",
              }}
            />

            {/* Stage Top Header */}
            <div className="relative z-10 flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-end">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <ActiveCatIcon className="h-4 w-4 text-[var(--accent-ink)]" />
                  <span className="font-mono-tech text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                    CATEGORY {activeCategory.index} {"//"} {activeCategory.code}
                  </span>
                </div>

                <div className="mt-2 w-full [container-type:inline-size]">
                  <KineticText
                    as="h3"
                    text={activeCategory.title}
                    mode="chars"
                    duration={0.55}
                    stagger={0.018}
                    className="font-display text-[clamp(1.28rem,5cqw,2.35rem)] font-extrabold leading-tight tracking-[-0.02em] text-[var(--ink-primary)]"
                  />
                </div>

                <div className="mt-2 max-w-2xl">
                  <KineticText
                    as="p"
                    text={activeCategory.summary}
                    mode="words"
                    duration={0.5}
                    stagger={0.02}
                    className="text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm"
                  />
                </div>
              </div>

              <span className="font-mono-tech shrink-0 self-start rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-[0.62rem] uppercase tracking-[0.18em] text-[var(--ink-muted)] lg:self-end">
                {activeCategory.technologies.length} TECHNOLOGIES
              </span>
            </div>

            {/* Floating Spatial Technology Tokens */}
            <div className="relative z-10 mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activeCategory.technologies.map((tech, idx) => {
                const isTechSelected = selectedTech?.id === tech.id;
                return (
                  <motion.button
                    key={tech.id}
                    type="button"
                    data-cursor="card"
                    onClick={() => setSelectedTech(tech)}
                    onMouseEnter={() => setSelectedTech(tech)}
                    onPointerMove={updatePointerCssVars}
                    whileTap={{ scale: 0.985 }}
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      delay: 0.045 * idx,
                      duration: 0.45,
                      ease: MOTION_PRINCIPLES.easeCinematic,
                    }}
                    className={`spotlight-surface group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5 cursor-pointer ${
                      isTechSelected
                        ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)] -translate-y-0.5"
                        : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 hover:border-[var(--border-strong)] hover:-translate-y-0.5"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <TechEmblem name={tech.name} active={isTechSelected} />
                      <span className="font-mono-tech rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[0.58rem] uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                        {tech.tag}
                      </span>
                    </div>

                    <div className="mt-4">
                      <h4 className="font-display text-base font-bold text-[var(--ink-primary)] sm:text-lg">
                        {tech.name}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {tech.description}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Active Technology Spotlight Bar */}
            {selectedTech && (
              <div className="relative z-10 mt-6 flex flex-col justify-between gap-2 rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-elevated)]/80 px-4 py-3.5 sm:flex-row sm:items-center sm:px-5">
                <div className="min-w-0">
                  <span className="font-mono-tech text-[0.6rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                    SELECTED TECHNOLOGY {"//"} {selectedTech.tag}
                  </span>
                  <p className="font-display mt-0.5 text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                    {selectedTech.name} —{" "}
                    <span className="font-sans text-xs font-normal text-[var(--ink-secondary)] sm:text-sm">
                      {selectedTech.description}
                    </span>
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* AI-Assisted Engineering & Development Tools */}
        <AiEngineeringTools />

        {/* Interactive Technology Relationship Visualization */}
        <RelationshipFlow />
      </div>
    </section>
  );
}
