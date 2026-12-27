"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, GitMerge } from "lucide-react";
import {
  ILLUSTRATIVE_RELATIONSHIP_FLOWS,
  type TechnologyRelationshipFlow,
} from "@/lib/ecosystem-data";
import { MOTION_PRINCIPLES } from "@/lib/design-system";

export function RelationshipFlow() {
  const [flowId, setFlowId] = useState<TechnologyRelationshipFlow["id"]>("web-stack");
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);

  const activeFlow =
    ILLUSTRATIVE_RELATIONSHIP_FLOWS.find((f) => f.id === flowId) ??
    ILLUSTRATIVE_RELATIONSHIP_FLOWS[0];

  const handleSelectFlow = (id: TechnologyRelationshipFlow["id"]) => {
    setFlowId(id);
    setActiveStageIdx(0);
  };

  const activeStage = activeFlow.stages[activeStageIdx] ?? activeFlow.stages[0];

  return (
    <div className="surface-glass mt-12 rounded-3xl p-5 sm:mt-16 sm:p-8 lg:p-10">
      {/* Header & Flow Switcher */}
      <div className="flex flex-col justify-between gap-5 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3 py-1">
            <GitMerge className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
            <span className="font-mono-tech text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent-ink)]">
              ILLUSTRATIVE TECHNOLOGY RELATIONSHIPS
            </span>
          </div>

          <h3 className="font-display mt-3 text-[clamp(1.25rem,2.1vw,1.9rem)] font-bold leading-tight tracking-[-0.02em] text-[var(--ink-primary)]">
            {activeFlow.title}
          </h3>

          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
            {activeFlow.note}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Illustrative technology relationship flows"
          className="flex flex-wrap gap-2"
        >
          {ILLUSTRATIVE_RELATIONSHIP_FLOWS.map((flow) => {
            const isSelected = flow.id === flowId;
            return (
              <button
                key={flow.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectFlow(flow.id)}
                className={`min-h-[38px] rounded-full border px-3.5 py-1.5 font-mono-tech text-[0.65rem] uppercase tracking-[0.14em] transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "border-[var(--border-accent)] bg-[var(--btn-primary-bg)] font-semibold text-[var(--btn-primary-fg)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {flow.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop / Tablet Connected Horizontal Pipeline (md+) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFlow.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: MOTION_PRINCIPLES.easeCinematic }}
          className="mt-7"
        >
          <div className="hidden items-stretch gap-2 md:flex">
            {activeFlow.stages.map((stage, idx) => {
              const isSelected = idx === activeStageIdx;
              const isLast = idx === activeFlow.stages.length - 1;

              return (
                <React.Fragment key={stage.step}>
                  <button
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    onMouseEnter={() => setActiveStageIdx(idx)}
                    className={`group relative flex flex-1 flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)] -translate-y-0.5"
                        : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono-tech inline-flex h-6 items-center rounded-full border px-2 text-[0.6rem] font-semibold ${
                          isSelected
                            ? "border-[var(--border-accent)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]"
                            : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--accent-ink)]"
                        }`}
                      >
                        {stage.step}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isSelected
                            ? "bg-[var(--accent-primary)] shadow-[0_0_8px_var(--accent-primary)]"
                            : "bg-[var(--ink-muted)]"
                        }`}
                      />
                    </div>

                    <div className="mt-4">
                      <h4 className="font-display text-sm font-bold text-[var(--ink-primary)] lg:text-base">
                        {stage.layer}
                      </h4>
                      <p className="font-mono-tech mt-1.5 text-[0.64rem] leading-relaxed text-[var(--ink-secondary)]">
                        {stage.technologies}
                      </p>
                    </div>
                  </button>

                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="flex shrink-0 items-center justify-center px-0.5"
                    >
                      <div className="relative flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]">
                        <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                      </div>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Mobile Vertical Connected Pipeline (< md) */}
          <div className="flex flex-col gap-2 md:hidden">
            {activeFlow.stages.map((stage, idx) => {
              const isSelected = idx === activeStageIdx;
              const isLast = idx === activeFlow.stages.length - 1;

              return (
                <React.Fragment key={stage.step}>
                  <button
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className={`flex w-full flex-col rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-[var(--ink-primary)]">
                        {stage.step} · {stage.layer}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isSelected
                            ? "bg-[var(--accent-primary)] shadow-[0_0_8px_var(--accent-primary)]"
                            : "bg-[var(--ink-muted)]"
                        }`}
                      />
                    </div>
                    <p className="font-mono-tech mt-1 text-[0.64rem] text-[var(--ink-secondary)]">
                      {stage.technologies}
                    </p>
                  </button>

                  {!isLast && (
                    <div aria-hidden="true" className="flex justify-center py-0.5">
                      <ArrowDown className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Active Stage Relationship Detail Readout */}
          <div className="mt-5 rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-elevated)]/80 px-4 py-3.5 sm:px-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                STAGE {activeStage.step} {"//"} {activeStage.layer.toUpperCase()}
              </span>
              <span className="font-mono-tech text-[0.6rem] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                {activeStage.technologies}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
              {activeStage.detail}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
