"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  CheckCircle2,
  Code2,
  Compass,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import { MOTION_PRINCIPLES } from "@/lib/design-system";
import { updatePointerCssVars } from "@/lib/motion";

interface AiToolItem {
  id: string;
  name: string;
  category: string;
  summary: string;
  roles: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const AI_WORKFLOW_ROLES = [
  "Coding assistance",
  "Software architecture exploration",
  "Code analysis",
  "Development workflows",
  "Debugging assistance",
  "Agent-assisted development",
] as const;

const AI_ENGINEERING_TOOLS: AiToolItem[] = [
  {
    id: "ai-agents",
    name: "AI Agents",
    category: "WORKFLOW AUTOMATION",
    summary:
      "Multi-step coding assistants applied to streamline repetitive implementation tasks, verify build steps, and accelerate engineering iterations.",
    roles: [
      "Agent-assisted development",
      "Development workflows",
      "Debugging assistance",
    ],
    icon: Bot,
  },
  {
    id: "claude",
    name: "Claude",
    category: "REASONING & CODE ANALYSIS",
    summary:
      "Used as an engineering companion for code review, refactoring clarity, debugging tricky edge cases, and exploring architecture trade-offs.",
    roles: [
      "Code analysis",
      "Software architecture exploration",
      "Debugging assistance",
    ],
    icon: Compass,
  },
  {
    id: "cursor",
    name: "Cursor",
    category: "AI-NATIVE IDE",
    summary:
      "AI-assisted editor integrated into daily coding workflows for contextual multi-file edits, inline code explanations, and rapid prototyping.",
    roles: [
      "Coding assistance",
      "Code analysis",
      "Development workflows",
    ],
    icon: Code2,
  },
  {
    id: "google-antigravity",
    name: "Google Antigravity",
    category: "AGENTIC DEVELOPMENT",
    summary:
      "Agent-assisted engineering environment leveraged for structured task execution, codebase exploration, and verification workflows.",
    roles: [
      "Agent-assisted development",
      "Software architecture exploration",
      "Development workflows",
    ],
    icon: Terminal,
  },
];

export function AiEngineeringTools() {
  const [selectedToolId, setSelectedToolId] = useState<string>("ai-agents");
  const selectedTool =
    AI_ENGINEERING_TOOLS.find((t) => t.id === selectedToolId) ??
    AI_ENGINEERING_TOOLS[0];

  return (
    <div className="surface-glass mt-12 rounded-3xl p-5 sm:mt-16 sm:p-8 lg:p-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3 py-1">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
            <span className="font-mono-tech text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent-ink)]">
              MODERN ENGINEERING WORKFLOW
            </span>
          </div>

          <h3 className="font-display mt-3 text-[clamp(1.25rem,2.2vw,2.05rem)] font-extrabold leading-tight tracking-[-0.02em] text-[var(--ink-primary)]">
            AI-ASSISTED ENGINEERING &amp; DEVELOPMENT TOOLS.
          </h3>

          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
            External AI engineering tools integrated into daily development
            workflows to accelerate analysis, debugging, and architectural
            exploration—distinct from developing proprietary AI models.
          </p>
        </div>

        <span className="font-mono-tech inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-[0.62rem] uppercase tracking-[0.16em] text-[var(--ink-muted)] lg:self-end">
          <Wrench className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
          04 WORKFLOW TOOLS
        </span>
      </div>

      {/* Interactive Tool Grid + Role Matrix */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* 4 Tool Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
          {AI_ENGINEERING_TOOLS.map((tool, idx) => {
            const Icon = tool.icon;
            const isSelected = tool.id === selectedToolId;
            return (
              <motion.button
                key={tool.id}
                type="button"
                data-cursor="card"
                onClick={() => setSelectedToolId(tool.id)}
                onMouseEnter={() => setSelectedToolId(tool.id)}
                onPointerMove={updatePointerCssVars}
                whileTap={{ scale: 0.985 }}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  delay: 0.04 * idx,
                  duration: 0.45,
                  ease: MOTION_PRINCIPLES.easeCinematic,
                }}
                className={`spotlight-surface flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-250 cursor-pointer ${
                  isSelected
                    ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                      isSelected
                        ? "border-[var(--border-accent)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]"
                        : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono-tech text-[0.58rem] uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                    {tool.category}
                  </span>
                </div>

                <div className="mt-3.5">
                  <h4 className="font-display text-base font-bold text-[var(--ink-primary)]">
                    {tool.name}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {tool.summary}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Workflow Role Highlight Matrix */}
        <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/75 p-5 lg:col-span-5">
          <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
            WORKFLOW ROLES {"//"} {selectedTool.name.toUpperCase()}
          </span>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
            Primary engineering responsibilities supported by{" "}
            <span className="font-semibold text-[var(--ink-primary)]">
              {selectedTool.name}
            </span>
            :
          </p>

          <div className="mt-4 grid grid-cols-1 gap-2">
            {AI_WORKFLOW_ROLES.map((role) => {
              const isHighlighted = selectedTool.roles.includes(role);
              return (
                <div
                  key={role}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs transition-all duration-200 ${
                    isHighlighted
                      ? "border-[var(--border-accent)] bg-[var(--accent-soft)] font-semibold text-[var(--ink-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 text-[var(--ink-muted)]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isHighlighted
                          ? "text-[var(--accent-ink)]"
                          : "text-[var(--ink-muted)] opacity-45"
                      }`}
                    />
                    <span>{role}</span>
                  </span>
                  {isHighlighted && (
                    <span className="font-mono-tech text-[0.55rem] uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                      ACTIVE
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
