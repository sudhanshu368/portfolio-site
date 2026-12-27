"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, GitBranch } from "lucide-react";
import type { FeaturedProject } from "@/lib/projects-data";
import { MOTION_PRINCIPLES } from "@/lib/design-system";

interface ArchitectureDiagramProps {
  project: FeaturedProject;
}

export function ArchitectureDiagram({ project }: ArchitectureDiagramProps) {
  const { architectureDiagram } = project;
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setActiveIdx(0);
  }, [project.id]);

  const activeNode =
    architectureDiagram.nodes[activeIdx] ?? architectureDiagram.nodes[0];

  return (
    <div className="surface-glass rounded-3xl p-5 sm:p-7 lg:p-8">
      {/* Header & Classification Badge */}
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-3 py-1">
            <GitBranch className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
            <span className="font-mono-tech text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent-ink)]">
              {architectureDiagram.classification}
            </span>
          </div>
          <h3 className="font-display mt-3 text-lg font-bold text-[var(--ink-primary)] sm:text-xl">
            {architectureDiagram.title}
          </h3>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
            {architectureDiagram.note}
          </p>
        </div>

        <span className="font-mono-tech shrink-0 self-start text-[0.6rem] uppercase tracking-[0.16em] text-[var(--ink-muted)] sm:self-end">
          TAP NODE TO INSPECT
        </span>
      </div>

      {/* Desktop / Tablet Connected Horizontal Flow (md+) */}
      <div className="mt-6 hidden items-stretch gap-2 md:flex">
        {architectureDiagram.nodes.map((node, idx) => {
          const isSelected = idx === activeIdx;
          const isLast = idx === architectureDiagram.nodes.length - 1;

          return (
            <React.Fragment key={node.id}>
              <motion.button
                type="button"
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  delay: 0.06 * idx,
                  duration: 0.45,
                  ease: MOTION_PRINCIPLES.easeCinematic,
                }}
                className={`flex flex-1 flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-250 cursor-pointer ${
                  isSelected
                    ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)] -translate-y-0.5"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[0.58rem] uppercase tracking-[0.16em] text-[var(--accent-ink)]">
                    {node.layer}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isSelected
                        ? "bg-[var(--accent-primary)] shadow-[0_0_8px_var(--accent-primary)]"
                        : "bg-[var(--ink-muted)]"
                    }`}
                  />
                </div>
                <h4 className="font-display mt-3 text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                  {node.label}
                </h4>
              </motion.button>

              {!isLast && (
                <div
                  aria-hidden="true"
                  className="flex shrink-0 items-center justify-center px-0.5"
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]">
                    <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Mobile Vertical Connected Flow (< md) */}
      <div className="mt-6 flex flex-col gap-2 md:hidden">
        {architectureDiagram.nodes.map((node, idx) => {
          const isSelected = idx === activeIdx;
          const isLast = idx === architectureDiagram.nodes.length - 1;
          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                  isSelected
                    ? "border-[var(--border-accent)] bg-[var(--accent-soft)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65"
                }`}
              >
                <div>
                  <span className="font-mono-tech block text-[0.58rem] uppercase tracking-[0.16em] text-[var(--accent-ink)]">
                    {node.layer}
                  </span>
                  <span className="font-display mt-0.5 block text-sm font-bold text-[var(--ink-primary)]">
                    {node.label}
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
              {!isLast && (
                <div aria-hidden="true" className="flex justify-center">
                  <ArrowDown className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Selected Node Detail */}
      {activeNode && (
        <div className="mt-5 rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-elevated)]/80 px-4 py-3.5 sm:px-5">
          <span className="font-mono-tech text-[0.6rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
            {activeNode.layer} {"//"} {activeNode.label.toUpperCase()}
          </span>
          <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
            {activeNode.detail}
          </p>
        </div>
      )}
    </div>
  );
}
