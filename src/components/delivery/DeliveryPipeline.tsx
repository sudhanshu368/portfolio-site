"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Workflow,
} from "lucide-react";
import { SDLC_STAGES, type SdlcStage } from "@/lib/delivery-data";
import { MOTION_PRINCIPLES } from "@/lib/design-system";
import { KineticText } from "@/components/typography/KineticText";

// Serpentine desktop grid placement so 01->02->03 flows L-to-R,
// 04->05->06 flows R-to-L (06, 05, 04), and 07->08->09 flows L-to-R.
const SERPENTINE_ORDER = [0, 1, 2, 5, 4, 3, 6, 7, 8] as const;

export function DeliveryPipeline() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const activeStage: SdlcStage = SDLC_STAGES[activeIdx] ?? SDLC_STAGES[0];

  const selectStage = (idx: number) => {
    const safeIdx = (idx + SDLC_STAGES.length) % SDLC_STAGES.length;
    setActiveIdx(safeIdx);
    const stage = SDLC_STAGES[safeIdx];
    if (stage && typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("portfolio:domain-pulse", {
          detail: stage.beamShift,
        })
      );
    }
  };

  return (
    <div className="mt-10 lg:mt-14">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 font-mono-tech text-[0.66rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
          <Workflow className="h-3.5 w-3.5" />
          <span>09-STAGE INTERACTIVE ENGINEERING PIPELINE</span>
        </div>
        <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
          STAGE {activeStage.index} / 09
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
        {/* Mobile & Tablet Touch Pipeline Grid (< lg) */}
        <div
          role="tablist"
          aria-label="Software development lifecycle stages"
          className="grid grid-cols-1 gap-2 min-[340px]:grid-cols-2 sm:grid-cols-3 lg:hidden"
        >
          {SDLC_STAGES.map((stage, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectStage(idx)}
                className={`flex min-h-[54px] items-center justify-between gap-2 rounded-2xl border px-3 py-2.5 text-left transition-all cursor-pointer ${
                  isSelected
                    ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)]"
                    : "surface-glass hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="min-w-0">
                  <span className="font-mono-tech block text-[0.58rem] text-[var(--accent-ink)]">
                    STAGE {stage.index}
                  </span>
                  <span className="font-display mt-0.5 block truncate text-xs font-bold text-[var(--ink-primary)]">
                    {stage.shortTitle}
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

        {/* Desktop 3D-Perspective Illuminated Serpentine Conduit Matrix (lg+) */}
        <div
          role="tablist"
          aria-label="Software development lifecycle stages"
          style={{ perspective: "1200px" }}
          className="hidden lg:col-span-6 lg:block"
        >
          <div
            style={{ transform: "rotateY(3deg)" }}
            className="surface-glass relative flex h-full flex-col justify-center overflow-hidden rounded-3xl p-6 transition-transform duration-500 hover:[transform:rotateY(0deg)]"
          >
            {/* Animated Serpentine SVG Conduit Track */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 420"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-6 h-[calc(100%-3rem)] w-[calc(100%-3rem)]"
              fill="none"
            >
              <path
                d="M 95 70 L 505 70 Q 545 70 545 110 L 545 170 Q 545 210 505 210 L 95 210 Q 55 210 55 250 L 55 310 Q 55 350 95 350 L 505 350"
                stroke="var(--border-strong)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <motion.path
                d="M 95 70 L 505 70 Q 545 70 545 110 L 545 170 Q 545 210 505 210 L 95 210 Q 55 210 55 250 L 55 310 Q 55 350 95 350 L 505 350"
                stroke="var(--accent-primary)"
                strokeWidth="2.5"
                strokeDasharray="10 12"
                animate={{ strokeDashoffset: [0, -44] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
                strokeLinecap="round"
                opacity={0.75}
              />
            </svg>

            <div className="relative z-10 grid grid-cols-3 gap-4">
              {SERPENTINE_ORDER.map((stageArrayIdx) => {
                const stage = SDLC_STAGES[stageArrayIdx];
                const isSelected = stageArrayIdx === activeIdx;
                const isCompleted = stageArrayIdx < activeIdx;

                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => selectStage(stageArrayIdx)}
                    className={`group relative flex min-h-[104px] flex-col justify-between rounded-2xl border p-3.5 text-left transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--glow-accent)] -translate-y-1"
                        : isCompleted
                          ? "border-[var(--border-strong)] bg-[var(--bg-surface-strong)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/85 hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono-tech inline-flex h-6 items-center rounded-full border px-2 text-[0.6rem] font-bold ${
                          isSelected
                            ? "border-[var(--border-accent)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]"
                            : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--accent-ink)]"
                        }`}
                      >
                        {stage.index}
                      </span>

                      <span
                        className={`h-2.5 w-2.5 rounded-full transition-all ${
                          isSelected
                            ? "scale-110 bg-[var(--accent-primary)] shadow-[0_0_10px_var(--accent-primary)]"
                            : isCompleted
                              ? "bg-[var(--accent-deep)]"
                              : "bg-[var(--ink-muted)]"
                        }`}
                      />
                    </div>

                    <div className="mt-2">
                      <h3 className="font-display text-xs font-bold leading-snug text-[var(--ink-primary)] xl:text-[0.84rem]">
                        {stage.shortTitle}
                      </h3>
                      <span className="font-mono-tech mt-0.5 block truncate text-[0.55rem] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                        {stage.technologies[0]}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Stage Inspection Chamber */}
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              role="tabpanel"
              aria-label={activeStage.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: MOTION_PRINCIPLES.easeCinematic }}
              className="surface-glass relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full blur-[90px]"
                style={{
                  background:
                    "radial-gradient(circle, var(--beam-primary) 0%, transparent 72%)",
                }}
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                  <span className="font-mono-tech rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                    {activeStage.phase}
                  </span>
                  <span className="font-mono-tech text-[0.6rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                    SDLC STAGE {activeStage.index} OF 09
                  </span>
                </div>

                <div className="mt-4 w-full [container-type:inline-size]">
                  <KineticText
                    as="h3"
                    text={activeStage.title}
                    mode="chars"
                    duration={0.55}
                    stagger={0.018}
                    className="font-display text-[clamp(1.3rem,5cqw,2.15rem)] font-extrabold leading-tight tracking-[-0.02em] text-[var(--ink-primary)]"
                  />
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                  {activeStage.summary}
                </p>

                {/* Stage Activities */}
                <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-4">
                  <span className="font-mono-tech text-[0.6rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                    CORE ACTIVITIES &amp; DELIVERABLES
                  </span>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {activeStage.activities.map((act) => (
                      <div
                        key={act}
                        className="flex items-start gap-2 text-xs text-[var(--ink-primary)] sm:text-[0.82rem]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" />
                        <span>{act}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stage Technologies */}
                <div className="mt-4">
                  <div className="mb-2 flex items-center gap-1.5">
                    <Cpu className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                    <span className="font-mono-tech text-[0.6rem] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                      RELATED TECHNOLOGIES &amp; PRACTICES
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeStage.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1 font-mono-tech text-[0.62rem] text-[var(--ink-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Stage Stepper Footer */}
              <div className="relative z-10 mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                <button
                  type="button"
                  onClick={() => selectStage(activeIdx - 1)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3.5 py-1.5 font-mono-tech text-[0.62rem] uppercase tracking-[0.14em] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Prev Stage</span>
                </button>

                <button
                  type="button"
                  onClick={() => selectStage(activeIdx + 1)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-4 py-1.5 font-mono-tech text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[var(--btn-primary-fg)] shadow-[var(--glow-accent)] transition-transform hover:scale-[1.03] cursor-pointer"
                >
                  <span>Next Stage</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
