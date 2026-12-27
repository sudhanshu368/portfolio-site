"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, GitCommitHorizontal } from "lucide-react";
import { CONCEPTUAL_PIPELINE_NODES } from "@/lib/delivery-data";
import { MOTION_PRINCIPLES } from "@/lib/design-system";

export function ConceptualPipelineDiagram() {
  const [activeId, setActiveId] = useState<string>(CONCEPTUAL_PIPELINE_NODES[0].id);
  const activeNode =
    CONCEPTUAL_PIPELINE_NODES.find((n) => n.id === activeId) ??
    CONCEPTUAL_PIPELINE_NODES[0];

  return (
    <div className="surface-glass mt-12 rounded-3xl p-5 sm:mt-16 sm:p-8 lg:p-10">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-3 py-1">
            <GitCommitHorizontal className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
            <span className="font-mono-tech text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent-ink)]">
              CONCEPTUAL EDUCATIONAL ARCHITECTURE
            </span>
          </div>

          <h3 className="font-display mt-3 text-[clamp(1.15rem,2vw,1.85rem)] font-extrabold leading-snug tracking-[-0.015em] text-[var(--ink-primary)]">
            DATABASE → BACKEND → FRONTEND → APPLICATION → TESTING → DEPLOYMENT → PRODUCTION
          </h3>
          <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
            A conceptual end-to-end systems illustration showing how data persistence,
            services, user interfaces, quality verification, and hosting layers fit
            together in modern software delivery.
          </p>
        </div>

        <span className="font-mono-tech shrink-0 self-start text-[0.6rem] uppercase tracking-[0.16em] text-[var(--ink-muted)] lg:self-end">
          TAP NODE TO INSPECT
        </span>
      </div>

      {/* Desktop XL 7-Node Continuous Conduit (xl+) */}
      <div className="mt-7 hidden items-stretch gap-1.5 xl:flex">
        {CONCEPTUAL_PIPELINE_NODES.map((node, idx) => {
          const isSelected = node.id === activeId;
          const isLast = idx === CONCEPTUAL_PIPELINE_NODES.length - 1;
          return (
            <React.Fragment key={node.id}>
              <motion.button
                type="button"
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => setActiveId(node.id)}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  delay: 0.04 * idx,
                  duration: 0.45,
                  ease: MOTION_PRINCIPLES.easeCinematic,
                }}
                className={`flex flex-1 flex-col justify-between rounded-2xl border p-3.5 text-left transition-all duration-250 cursor-pointer ${
                  isSelected
                    ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)] -translate-y-0.5"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono-tech text-[0.58rem] text-[var(--accent-ink)]">
                    {node.index}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isSelected
                        ? "bg-[var(--accent-primary)] shadow-[0_0_8px_var(--accent-primary)]"
                        : "bg-[var(--ink-muted)]"
                    }`}
                  />
                </div>
                <span className="font-display mt-3 text-xs font-bold tracking-[0.02em] text-[var(--ink-primary)]">
                  {node.label}
                </span>
              </motion.button>

              {!isLast && (
                <div
                  aria-hidden="true"
                  className="flex shrink-0 items-center justify-center"
                >
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Tablet / Laptop Wrapped Node Grid (md -> lg) */}
      <div className="mt-7 hidden grid-cols-4 gap-2.5 md:grid xl:hidden">
        {CONCEPTUAL_PIPELINE_NODES.map((node) => {
          const isSelected = node.id === activeId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                isSelected
                  ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 hover:border-[var(--border-strong)]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[0.58rem] text-[var(--accent-ink)]">
                  {node.index}
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    isSelected
                      ? "bg-[var(--accent-primary)] shadow-[0_0_8px_var(--accent-primary)]"
                      : "bg-[var(--ink-muted)]"
                  }`}
                />
              </div>
              <span className="font-display mt-2.5 text-xs font-bold text-[var(--ink-primary)]">
                {node.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile Vertical Conduit (< md) */}
      <div className="mt-6 flex flex-col gap-1.5 md:hidden">
        {CONCEPTUAL_PIPELINE_NODES.map((node, idx) => {
          const isSelected = node.id === activeId;
          const isLast = idx === CONCEPTUAL_PIPELINE_NODES.length - 1;
          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                onClick={() => setActiveId(node.id)}
                className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all cursor-pointer ${
                  isSelected
                    ? "border-[var(--border-accent)] bg-[var(--accent-soft)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65"
                }`}
              >
                <span className="font-display text-xs font-bold text-[var(--ink-primary)]">
                  {node.index} · {node.label}
                </span>
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    isSelected
                      ? "bg-[var(--accent-primary)] shadow-[0_0_8px_var(--accent-primary)]"
                      : "bg-[var(--ink-muted)]"
                  }`}
                />
              </button>
              {!isLast && (
                <div aria-hidden="true" className="flex justify-center">
                  <ArrowDown className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Active Node Inspection Panel */}
      <div className="mt-5 rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-elevated)]/80 px-4 py-3.5 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
            LAYER {activeNode.index} {"//"} {activeNode.label}
          </span>
          <span className="font-mono-tech text-[0.6rem] text-[var(--ink-muted)]">
            {activeNode.examples}
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
          {activeNode.role}
        </p>
      </div>
    </div>
  );
}
