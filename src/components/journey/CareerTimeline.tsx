"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  Briefcase,
  Building2,
  CheckCircle2,
  Layers,
  MapPin,
  Milestone,
} from "lucide-react";
import { CAREER_MILESTONES, type CareerMilestone } from "@/lib/journey-data";
import { MOTION_PRINCIPLES } from "@/lib/design-system";
import { KineticText } from "@/components/typography/KineticText";

export function CareerTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>(CAREER_MILESTONES[0].id);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.78", "end 0.55"],
  });

  const smoothSpine = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const activeMilestone: CareerMilestone =
    CAREER_MILESTONES.find((m) => m.id === activeId) ?? CAREER_MILESTONES[0];

  const selectMilestone = (m: CareerMilestone) => {
    setActiveId(m.id);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("portfolio:domain-pulse", {
          detail: m.beamShift,
        })
      );
    }
  };

  return (
    <div ref={containerRef} className="mt-10 lg:mt-14">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 font-mono-tech text-[0.66rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
          <Briefcase className="h-3.5 w-3.5" />
          <span>PROFESSIONAL EXPERIENCE &amp; MILESTONE TIMELINE</span>
        </div>
        <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
          SELECT MILESTONE TO INSPECT
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
        {/* Mobile & Tablet Touch Milestone Selector (< lg) */}
        <div
          role="tablist"
          aria-label="Career milestones"
          className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:hidden"
        >
          {CAREER_MILESTONES.map((m) => {
            const isSelected = m.id === activeId;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectMilestone(m)}
                className={`flex min-h-[60px] flex-col justify-between rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                  isSelected
                    ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)]"
                    : m.isPlaceholder
                      ? "border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)]/45"
                      : "surface-glass hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-1">
                  <span className="font-mono-tech text-[0.58rem] text-[var(--accent-ink)]">
                    {m.index}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isSelected
                        ? "bg-[var(--accent-primary)] shadow-[0_0_8px_var(--accent-primary)]"
                        : "bg-[var(--ink-muted)]"
                    }`}
                  />
                </div>
                <span className="font-display mt-1.5 line-clamp-2 text-xs font-bold leading-tight text-[var(--ink-primary)]">
                  {m.organization}
                </span>
              </button>
            );
          })}
        </div>

        {/* Desktop Scroll-Synchronized Luminous Timeline Path (lg+) */}
        <div
          role="tablist"
          aria-label="Career milestones"
          className="relative hidden flex-col gap-3 lg:col-span-5 lg:flex"
        >
          {/* Background & Scroll-Animated Spine Track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-8 left-[25px] top-8 w-[2px] rounded-full bg-[var(--border-subtle)]"
          >
            <motion.div
              style={{ scaleY: smoothSpine, transformOrigin: "top center" }}
              className="h-full w-full rounded-full bg-[var(--accent-primary)] shadow-[0_0_14px_var(--accent-primary)]"
            />
          </div>

          {CAREER_MILESTONES.map((m, idx) => {
            const isSelected = m.id === activeId;
            return (
              <motion.button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-cursor="button"
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  delay: 0.06 * idx,
                  duration: 0.5,
                  ease: MOTION_PRINCIPLES.easeCinematic,
                }}
                whileTap={{ scale: 0.99 }}
                onClick={() => selectMilestone(m)}
                className={`group relative flex items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)]"
                    : m.isPlaceholder
                      ? "border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)]/40 hover:border-[var(--border-accent)]"
                      : "surface-glass hover:border-[var(--border-strong)]"
                }`}
              >
                {/* Glowing Milestone Beacon */}
                <span
                  className={`relative z-10 mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isSelected
                      ? "border-[var(--border-accent)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] shadow-[var(--glow-accent)] scale-110"
                      : "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-muted)]"
                  }`}
                >
                  <span className="font-mono-tech text-[0.55rem] font-bold">
                    {m.index}
                  </span>
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)]">
                      {m.period}
                    </span>
                    <span className="font-mono-tech text-[0.56rem] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      {m.location}
                    </span>
                  </div>

                  <h3 className="font-display mt-1 truncate text-base font-bold text-[var(--ink-primary)]">
                    {m.organization}
                  </h3>
                  <p className="mt-0.5 truncate text-xs text-[var(--ink-secondary)]">
                    {m.role}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Active Milestone Editorial Stage */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMilestone.id}
              role="tabpanel"
              aria-label={activeMilestone.role}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: MOTION_PRINCIPLES.easeCinematic }}
              className={`surface-glass relative overflow-hidden rounded-3xl p-5 sm:p-8 ${
                activeMilestone.isPlaceholder
                  ? "border-dashed border-[var(--border-strong)]"
                  : ""
              }`}
            >
              {/* Ambient Milestone Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full blur-[90px]"
                style={{
                  background:
                    "radial-gradient(circle, var(--beam-primary) 0%, transparent 72%)",
                }}
              />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-tech rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                    {activeMilestone.badge}
                  </span>
                  <span className="font-mono-tech text-[0.64rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                    {activeMilestone.period}
                  </span>
                </div>

                <span className="font-mono-tech inline-flex items-center gap-1.5 text-[0.62rem] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                  {activeMilestone.location}
                </span>
              </div>

              <div className="relative z-10 mt-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-ink)]">
                  <Building2 className="h-4 w-4" />
                  <span>{activeMilestone.organization}</span>
                  <span className="text-[var(--ink-muted)]">·</span>
                  <span className="font-mono-tech text-[0.68rem] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    {activeMilestone.employmentType}
                  </span>
                </div>

                <div className="mt-2 w-full [container-type:inline-size]">
                  <KineticText
                    as="h3"
                    text={activeMilestone.role}
                    mode="words"
                    duration={0.55}
                    stagger={0.03}
                    className="font-display text-[clamp(1.25rem,4.5cqw,2.15rem)] font-extrabold leading-tight tracking-[-0.02em] text-[var(--ink-primary)]"
                  />
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[0.95rem]">
                  {activeMilestone.summary}
                </p>
              </div>

              {/* Verified Responsibilities */}
              <div className="relative z-10 mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <Milestone className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                  <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                    KEY RESPONSIBILITIES &amp; ENGINEERING WORK
                  </span>
                </div>

                <ul className="mt-3 space-y-2">
                  {activeMilestone.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-[0.84rem]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies & Project Contributions */}
              <div className="relative z-10 mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 p-4">
                  <span className="font-mono-tech text-[0.6rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                    TECHNOLOGIES USED
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {activeMilestone.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-[0.62rem] text-[var(--ink-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 p-4">
                  <div className="flex items-center gap-1.5">
                    <Layers className="h-3 w-3 text-[var(--accent-ink)]" />
                    <span className="font-mono-tech text-[0.6rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      PROJECT CONTRIBUTIONS
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {activeMilestone.contributions.map((proj) => (
                      <span
                        key={proj}
                        className="rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono-tech text-[0.62rem] font-semibold text-[var(--accent-ink)]"
                      >
                        {proj}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
