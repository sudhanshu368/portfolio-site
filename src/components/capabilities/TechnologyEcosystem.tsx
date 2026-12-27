"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Network } from "lucide-react";
import {
  TECHNOLOGY_ECOSYSTEM_ITEMS,
  type EngineeringDomain,
} from "@/lib/capabilities-data";
import { MOTION_PRINCIPLES } from "@/lib/design-system";

type LayerFilter = "all" | "frontend-mobile" | "data-ai" | "cloud-cicd";

const LAYER_TABS: { id: LayerFilter; label: string }[] = [
  { id: "all", label: "All Layers" },
  { id: "frontend-mobile", label: "Frontend & Mobile" },
  { id: "data-ai", label: "Data & AI" },
  { id: "cloud-cicd", label: "Cloud & CI/CD" },
];

const LAYER_META: Record<
  Exclude<LayerFilter, "all">,
  { code: string; title: string }
> = {
  "frontend-mobile": {
    code: "LAYER 01",
    title: "Interface & Client Engineering",
  },
  "data-ai": {
    code: "LAYER 02",
    title: "Persistence, State & Intelligence",
  },
  "cloud-cicd": {
    code: "LAYER 03",
    title: "Infrastructure, Containers & Delivery",
  },
};

interface TechnologyEcosystemProps {
  activeDomainId: EngineeringDomain["id"];
  onSelectDomain: (domainId: EngineeringDomain["id"]) => void;
}

export function TechnologyEcosystem({
  activeDomainId,
  onSelectDomain,
}: TechnologyEcosystemProps) {
  const [filter, setFilter] = useState<LayerFilter>("all");
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const visibleLayers: Exclude<LayerFilter, "all">[] =
    filter === "all"
      ? ["frontend-mobile", "data-ai", "cloud-cicd"]
      : [filter];

  return (
    <div className="surface-glass mt-12 rounded-3xl p-5 sm:mt-16 sm:p-8 lg:p-10">
      {/* Header & Layer Filter */}
      <div className="flex flex-col justify-between gap-5 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3 py-1">
            <Network className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
            <span className="font-mono-tech text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent-ink)]">
              TECHNOLOGY ECOSYSTEM
            </span>
          </div>

          <h3 className="font-display mt-3 text-[clamp(1.35rem,2.2vw,2rem)] font-bold leading-tight tracking-[-0.02em] text-[var(--ink-primary)]">
            Architectural Stack &amp; Cross-Domain Tooling
          </h3>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
            Organized by architectural responsibility—select any technology to
            activate its corresponding engineering domain above.
          </p>
        </div>

        {/* Touch-friendly Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter technology ecosystem by layer"
          className="flex flex-wrap gap-2"
        >
          {LAYER_TABS.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(tab.id)}
                className={`relative min-h-[38px] rounded-full border px-3.5 py-1.5 font-mono-tech text-[0.66rem] uppercase tracking-[0.14em] transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "border-[var(--border-accent)] bg-[var(--btn-primary-bg)] font-semibold text-[var(--btn-primary-fg)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Layered Architectural Bands */}
      <div className="mt-6 flex flex-col gap-5">
        {visibleLayers.map((layerKey, layerIdx) => {
          const items = TECHNOLOGY_ECOSYSTEM_ITEMS.filter(
            (item) => item.layer === layerKey
          );
          const meta = LAYER_META[layerKey];

          return (
            <motion.div
              key={layerKey}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                delay: 0.05 * layerIdx,
                duration: 0.5,
                ease: MOTION_PRINCIPLES.easeCinematic,
              }}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-tech text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                    {meta.code}
                  </span>
                  <h4 className="font-display text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                    {meta.title}
                  </h4>
                </div>
                <span className="font-mono-tech text-[0.6rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {items.length} TECHNOLOGIES
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                {items.map((tech) => {
                  const isDomainActive = activeDomainId === tech.domainId;
                  const isHovered = hoveredTech === tech.name;

                  return (
                    <button
                      key={`${layerKey}-${tech.name}`}
                      type="button"
                      onClick={() => onSelectDomain(tech.domainId)}
                      onMouseEnter={() => setHoveredTech(tech.name)}
                      onMouseLeave={() => setHoveredTech(null)}
                      className={`group inline-flex min-h-[40px] items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-200 sm:text-[0.82rem] cursor-pointer ${
                        isDomainActive
                          ? "border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--ink-primary)]"
                          : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-transform ${
                          isDomainActive || isHovered
                            ? "scale-125 bg-[var(--accent-primary)] shadow-[0_0_8px_var(--accent-primary)]"
                            : "bg-[var(--ink-muted)]"
                        }`}
                      />
                      <span className="font-semibold">{tech.name}</span>
                      <span className="font-mono-tech hidden text-[0.58rem] uppercase tracking-[0.12em] text-[var(--ink-muted)] sm:inline">
                        · {tech.domainLabel}
                      </span>
                      <ArrowUpRight className="h-3 w-3 opacity-55 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-ink)] group-hover:opacity-100" />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
