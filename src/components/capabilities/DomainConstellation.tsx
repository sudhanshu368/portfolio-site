"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cpu } from "lucide-react";
import type { EngineeringDomain, EngineeringNode } from "@/lib/capabilities-data";
import { MOTION_PRINCIPLES } from "@/lib/design-system";

interface DomainConstellationProps {
  domain: EngineeringDomain;
}

export function DomainConstellation({ domain }: DomainConstellationProps) {
  const [selectedNode, setSelectedNode] = useState<EngineeringNode>(
    domain.technologies[0]
  );

  useEffect(() => {
    setSelectedNode(domain.technologies[0]);
  }, [domain]);

  const midpoint = Math.ceil(domain.technologies.length / 2);
  const leftNodes = domain.technologies.slice(0, midpoint);
  const rightNodes = domain.technologies.slice(midpoint);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-4 sm:p-6">
      {/* Subtle Ambient Core Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[70px]"
        style={{
          background:
            "radial-gradient(circle, var(--beam-primary) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
          {domain.nodeHeading}
        </span>
        <span className="font-mono-tech text-[0.6rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
          TAP NODE TO INSPECT
        </span>
      </div>

      {/* Desktop & Tablet Balanced Connected Constellation (sm+) */}
      <div className="relative z-10 hidden items-center gap-4 sm:grid sm:grid-cols-[1fr_auto_1fr]">
        {/* Left Node Wing */}
        <div className="flex flex-col gap-2.5">
          {leftNodes.map((node, idx) => (
            <NodePillButton
              key={node.name}
              node={node}
              isSelected={selectedNode?.name === node.name}
              align="right"
              floatIndex={idx}
              onSelect={() => setSelectedNode(node)}
            />
          ))}
        </div>

        {/* Central Domain Core Hub + SVG Circuit Connectors */}
        <div className="relative flex flex-col items-center justify-center px-2 py-4">
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="h-28 w-28"
            fill="none"
          >
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="var(--border-strong)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <circle
              cx="60"
              cy="60"
              r="40"
              stroke="var(--border-accent)"
              strokeWidth="1.2"
              opacity="0.7"
            />
            <line
              x1="0"
              y1="60"
              x2="20"
              y2="60"
              stroke="var(--accent-primary)"
              strokeWidth="1.5"
            />
            <line
              x1="100"
              y1="60"
              x2="120"
              y2="60"
              stroke="var(--accent-primary)"
              strokeWidth="1.5"
            />
          </svg>

          <motion.div
            key={domain.id}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: MOTION_PRINCIPLES.easeCinematic }}
            className="absolute flex h-16 w-16 flex-col items-center justify-center rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface-strong)] shadow-[var(--glow-accent)]"
          >
            <span className="font-mono-tech text-[0.6rem] text-[var(--accent-ink)]">
              NODE
            </span>
            <span className="font-display text-base font-extrabold leading-none text-[var(--ink-primary)]">
              {domain.index}
            </span>
          </motion.div>
        </div>

        {/* Right Node Wing */}
        <div className="flex flex-col gap-2.5">
          {rightNodes.map((node, idx) => (
            <NodePillButton
              key={node.name}
              node={node}
              isSelected={selectedNode?.name === node.name}
              align="left"
              floatIndex={idx + midpoint}
              onSelect={() => setSelectedNode(node)}
            />
          ))}
        </div>
      </div>

      {/* Mobile Touch-First Connected Grid (< sm, tested down to 320px) */}
      <div className="relative z-10 flex flex-col gap-3 sm:hidden">
        <div className="flex items-center justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface-strong)] px-3.5 py-1.5 shadow-[var(--glow-accent)]">
            <Cpu className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
            <span className="font-mono-tech text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-[var(--ink-primary)]">
              CORE {domain.index} {"//"} {domain.shortTitle}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 min-[340px]:grid-cols-2">
          {domain.technologies.map((node, idx) => (
            <NodePillButton
              key={node.name}
              node={node}
              isSelected={selectedNode?.name === node.name}
              align="left"
              floatIndex={idx}
              onSelect={() => setSelectedNode(node)}
            />
          ))}
        </div>
      </div>

      {/* Active Node Architectural Role Readout */}
      <AnimatePresence mode="wait">
        {selectedNode && (
          <motion.div
            key={`${domain.id}-${selectedNode.name}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25, ease: MOTION_PRINCIPLES.easePrecision }}
            className="relative z-10 mt-4 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-xs font-bold tracking-[0.02em] text-[var(--ink-primary)] sm:text-sm">
                {selectedNode.name}
              </span>
              <span className="font-mono-tech text-[0.58rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                ACTIVE NODE ROLE
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {selectedNode.role}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function NodePillButton({
  node,
  isSelected,
  align,
  floatIndex,
  onSelect,
}: {
  node: EngineeringNode;
  isSelected: boolean;
  align: "left" | "right";
  floatIndex: number;
  onSelect: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      animate={{ y: [0, floatIndex % 2 === 0 ? -2.5 : 2.5, 0] }}
      transition={{
        duration: 4.2 + floatIndex * 0.35,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={`group relative flex min-h-[42px] w-full items-center gap-2 rounded-xl border px-3 py-2 text-left transition-all duration-200 cursor-pointer ${
        align === "right" ? "sm:flex-row-reverse sm:text-right" : ""
      } ${
        isSelected
          ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)]"
          : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
      }`}
    >
      <span
        className={`h-2 w-2 shrink-0 rounded-full transition-transform duration-200 ${
          isSelected
            ? "scale-110 bg-[var(--accent-primary)] shadow-[0_0_8px_var(--accent-primary)]"
            : "bg-[var(--ink-muted)] group-hover:bg-[var(--accent-primary)]"
        }`}
      />
      <span className="min-w-0 flex-1 break-words text-xs font-semibold leading-tight text-[var(--ink-primary)] sm:text-[0.8rem]">
        {node.name}
      </span>
    </motion.button>
  );
}
