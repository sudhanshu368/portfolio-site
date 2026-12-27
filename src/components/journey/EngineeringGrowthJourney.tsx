"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Compass, Layers3, Sparkles } from "lucide-react";
import {
  ENGINEERING_GROWTH_STAGES,
  EXPOSURE_30_DOMAINS,
} from "@/lib/journey-data";
import { MOTION_PRINCIPLES } from "@/lib/design-system";
import { KineticText } from "@/components/typography/KineticText";

export function EngineeringGrowthJourney() {
  const [activeStageId, setActiveStageId] = useState<string>(
    ENGINEERING_GROWTH_STAGES[0].id
  );

  const activeStage =
    ENGINEERING_GROWTH_STAGES.find((s) => s.id === activeStageId) ??
    ENGINEERING_GROWTH_STAGES[0];

  return (
    <div className="mt-14 space-y-8 lg:mt-20">
      {/* 30+ Software Projects Milestone Callout */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, ease: MOTION_PRINCIPLES.easeCinematic }}
        className="surface-glass light-sweep-container relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-3 py-1">
              <Layers3 className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
              <span className="font-mono-tech text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                CAREER EXPOSURE MILESTONE
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-1">
              <span className="font-display chrome-text text-[clamp(3.2rem,8vw,5.2rem)] font-extrabold leading-none tracking-[-0.04em]">
                30
              </span>
              <span className="font-display text-[clamp(2.2rem,5vw,3.4rem)] font-extrabold leading-none text-[var(--accent-ink)]">
                +
              </span>
            </div>

            <h3 className="font-display mt-2 text-xl font-extrabold tracking-[0.02em] text-[var(--ink-primary)] sm:text-2xl">
              30+ SOFTWARE PROJECTS
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Worked across 30+ software projects, applications and digital
              products—spanning collaborative product contributions, system
              modules, and hands-on engineering builds.
            </p>
          </div>

          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
              DOMAIN BREADTH ACROSS SOFTWARE CATEGORIES
            </span>
            <div className="mt-3 grid grid-cols-1 gap-2 min-[380px]:grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {EXPOSURE_30_DOMAINS.map((domain, idx) => (
                <div
                  key={domain}
                  className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-3 py-2.5 text-xs font-medium text-[var(--ink-primary)]"
                >
                  <span className="font-mono-tech text-[0.58rem] text-[var(--accent-ink)]">
                    0{idx + 1}
                  </span>
                  <span className="leading-snug">{domain}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* 9-Stage Engineering Growth Storytelling */}
      <div className="surface-glass rounded-3xl p-5 sm:p-8 lg:p-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-[0.64rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
              <Compass className="h-3.5 w-3.5" />
              <span>ENGINEERING GROWTH NARRATIVE</span>
            </div>
            <div className="mt-2 w-full [container-type:inline-size]">
              <KineticText
                as="h3"
                text="PROGRESSION ACROSS NINE DISCIPLINES."
                mode="words"
                triggerOnView
                className="font-display text-[clamp(1.25rem,4cqw,2.15rem)] font-bold leading-tight text-[var(--ink-primary)]"
              />
            </div>
          </div>

          <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
            STAGE {activeStage.index} / 09
          </span>
        </div>

        {/* 9 Interactive Growth Stage Selectors */}
        <div
          role="tablist"
          aria-label="Engineering growth stages"
          className="mt-6 grid grid-cols-1 gap-2 min-[400px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-3"
        >
          {ENGINEERING_GROWTH_STAGES.map((stage) => {
            const isSelected = stage.id === activeStageId;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveStageId(stage.id)}
                className={`flex min-h-[54px] items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-left transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="min-w-0">
                  <span className="font-mono-tech block text-[0.58rem] uppercase tracking-[0.16em] text-[var(--accent-ink)]">
                    {stage.index} {"//"} {stage.theme}
                  </span>
                  <span className="font-display mt-0.5 block truncate text-xs font-bold text-[var(--ink-primary)] sm:text-[0.84rem]">
                    {stage.title}
                  </span>
                </div>
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    isSelected
                      ? "bg-[var(--accent-primary)] shadow-[0_0_8px_var(--accent-primary)]"
                      : "bg-[var(--ink-muted)]"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Active Stage Storytelling Readout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            role="tabpanel"
            aria-label={activeStage.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: MOTION_PRINCIPLES.easePrecision }}
            className="mt-5 rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-elevated)]/80 p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 font-mono-tech text-[0.62rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  DISCIPLINE {activeStage.index} {"//"} {activeStage.theme}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeStage.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono-tech text-[0.6rem] text-[var(--ink-primary)]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <h4 className="font-display mt-2.5 text-lg font-bold text-[var(--ink-primary)] sm:text-xl">
              {activeStage.title}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
              {activeStage.summary}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
