"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Bot, CheckCircle2, Code2, Compass, Sparkles, Terminal } from "lucide-react";
import { AI_DELIVERY_WORKFLOW } from "@/lib/delivery-data";
import { MOTION_PRINCIPLES } from "@/lib/design-system";

const TOOL_ICONS = {
  "AI Agents": Bot,
  Claude: Compass,
  Cursor: Code2,
  "Google Antigravity": Terminal,
} as const;

const WORKFLOW_INTEGRATION_POINTS = [
  "Code assistance",
  "Architecture exploration",
  "Code analysis",
  "Debugging support",
  "Development productivity",
  "Agent-assisted workflows",
] as const;

export function AiDeliveryWorkflow() {
  const [selectedName, setSelectedName] = useState<string>(AI_DELIVERY_WORKFLOW[0].name);
  const selectedTool =
    AI_DELIVERY_WORKFLOW.find((t) => t.name === selectedName) ??
    AI_DELIVERY_WORKFLOW[0];

  return (
    <div className="surface-glass mt-12 rounded-3xl p-5 sm:mt-16 sm:p-8 lg:p-10">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3 py-1">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
            <span className="font-mono-tech text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent-ink)]">
              DELIVERY ACCELERATION
            </span>
          </div>

          <h3 className="font-display mt-3 text-[clamp(1.3rem,2.4vw,2.15rem)] font-extrabold tracking-[-0.02em] text-[var(--ink-primary)]">
            AI-ASSISTED ENGINEERING
          </h3>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
            Practical integration of AI development assistants across planning,
            code analysis, debugging, and delivery workflows—distinct from
            developing proprietary AI models.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {WORKFLOW_INTEGRATION_POINTS.map((point) => (
            <span
              key={point}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-tech text-[0.58rem] text-[var(--ink-secondary)]"
            >
              <CheckCircle2 className="h-3 w-3 text-[var(--accent-ink)]" />
              {point}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {AI_DELIVERY_WORKFLOW.map((tool, idx) => {
          const Icon = TOOL_ICONS[tool.name];
          const isSelected = tool.name === selectedName;
          return (
            <motion.button
              key={tool.name}
              type="button"
              onClick={() => setSelectedName(tool.name)}
              onMouseEnter={() => setSelectedName(tool.name)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                delay: 0.04 * idx,
                duration: 0.45,
                ease: MOTION_PRINCIPLES.easeCinematic,
              }}
              className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-250 cursor-pointer ${
                isSelected
                  ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 hover:border-[var(--border-strong)]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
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
                  0{idx + 1}
                </span>
              </div>

              <div className="mt-3.5">
                <h4 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {tool.name}
                </h4>
                <p className="font-mono-tech mt-0.5 text-[0.6rem] uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                  {tool.role}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {tool.detail}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-4 rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-elevated)]/75 px-4 py-3 text-xs text-[var(--ink-secondary)] sm:text-sm">
        <span className="font-mono-tech mr-2 text-[0.62rem] uppercase tracking-[0.16em] text-[var(--accent-ink)]">
          ACTIVE TOOL // {selectedTool.name.toUpperCase()}:
        </span>
        {selectedTool.detail}
      </div>
    </div>
  );
}
