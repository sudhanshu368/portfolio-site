"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Bot,
  ClipboardList,
  Globe,
  Layers3,
  LayoutTemplate,
  Network,
  Smartphone,
  Users,
  Wrench,
} from "lucide-react";
import {
  MOTION_PRINCIPLES,
  SOFTWARE_EXPOSURE_CATEGORIES,
} from "@/lib/design-system";
import { KineticText } from "@/components/typography/KineticText";
import {
  AnimatedCounter,
  DepthTiltCard,
  ParallaxDepthLayer,
} from "@/components/motion/MotionPrimitives";

const CATEGORY_ICONS = {
  mobile: Smartphone,
  web: Globe,
  websites: LayoutTemplate,
  dashboards: BarChart3,
  crm: Users,
  erp: Network,
  management: ClipboardList,
  custom: Wrench,
  "ai-automation": Bot,
} as const;

export function ProjectsExposureSection() {
  const [selectedId, setSelectedId] = useState<string>(
    SOFTWARE_EXPOSURE_CATEGORIES[0].id
  );

  const selectedCategory =
    SOFTWARE_EXPOSURE_CATEGORIES.find((c) => c.id === selectedId) ??
    SOFTWARE_EXPOSURE_CATEGORIES[0];

  return (
    <section
      id="exposure"
      className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 py-20 backdrop-blur-[2px] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left: Monumental Animated 30+ Architectural Centerpiece */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.8, ease: MOTION_PRINCIPLES.easeCinematic }}
            >
              <DepthTiltCard
                maxTilt={5}
                cursorMode="card"
                className="surface-glass light-sweep-container relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10"
              >
                {/* Concentric Orbital Rings with Subtle Parallax Depth */}
                <ParallaxDepthLayer
                  offset={10}
                  className="pointer-events-none absolute -right-14 -top-14 h-56 w-56"
                >
                  <div
                    aria-hidden="true"
                    className="h-full w-full rounded-full border border-[var(--border-strong)] opacity-50"
                  />
                </ParallaxDepthLayer>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 rounded-full border border-dashed border-[var(--border-accent)] opacity-45"
                />

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3 py-1">
                    <Layers3 className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                    <span className="font-mono-tech text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                      EXPERIENCE BREADTH
                    </span>
                  </div>

                  {/* Monumental Numeric Presentation */}
                  <div className="mt-6 flex items-baseline gap-1 select-none">
                    <AnimatedCounter
                      target={30}
                      padZero={2}
                      duration={1.4}
                      className="font-display chrome-text text-[clamp(4.4rem,13vw,8.2rem)] font-extrabold leading-[0.88] tracking-[-0.04em]"
                    />
                    <span className="font-display text-[clamp(2.8rem,8vw,5.2rem)] font-extrabold leading-none text-[var(--accent-ink)]">
                      +
                    </span>
                  </div>

                <div className="mt-4 w-full [container-type:inline-size]">
                  <KineticText
                    as="h3"
                    text="30+ SOFTWARE PROJECTS"
                    mode="chars"
                    triggerOnView
                    className="font-display text-[clamp(1.2rem,5.4cqw,2rem)] font-extrabold tracking-[0.02em] text-[var(--ink-primary)]"
                  />
                </div>

                <p className="mt-3 text-sm font-medium leading-relaxed text-[var(--ink-primary)] sm:text-base">
                  Worked across 30+ software projects, applications and digital
                  products.
                </p>

                <p className="mt-3 border-t border-[var(--border-subtle)] pt-3 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-[0.82rem]">
                  Broad practical exposure contributing to engineering workflows,
                  product interfaces, system integrations, and production
                  deployments across nine distinct software categories.
                </p>

                {/* Active Selected Domain Spotlight */}
                <div className="mt-6 rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-elevated)]/80 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                      ACTIVE LENS // {selectedCategory.index}
                    </span>
                    <span className="font-mono-tech text-[0.6rem] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      {selectedCategory.scope}
                    </span>
                  </div>
                  <p className="font-display mt-1.5 text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                    {selectedCategory.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {selectedCategory.summary}
                  </p>
                </div>
              </div>
              </DepthTiltCard>
            </motion.div>
          </div>

          {/* Right: 9-Category Interactive Software Spectrum Grid */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: MOTION_PRINCIPLES.easeCinematic }}
              className="mb-6"
            >
              <span className="font-mono-tech text-[0.68rem] uppercase tracking-[0.22em] text-[var(--accent-ink)]">
                MULTI-DOMAIN EXPOSURE MATRIX
              </span>
              <h2 className="font-display mt-2 text-[clamp(1.5rem,2.6vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--ink-primary)]">
                Software Categories &amp; Product Environments
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                Select or hover any category below to inspect how engineering
                exposure translates across consumer apps, internal tools, and
                enterprise platforms.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
              {SOFTWARE_EXPOSURE_CATEGORIES.map((category, idx) => {
                const Icon = CATEGORY_ICONS[category.id];
                const isSelected = selectedId === category.id;

                return (
                  <motion.button
                    key={category.id}
                    type="button"
                    onClick={() => setSelectedId(category.id)}
                    onMouseEnter={() => setSelectedId(category.id)}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      delay: 0.04 * idx,
                      duration: 0.5,
                      ease: MOTION_PRINCIPLES.easeCinematic,
                    }}
                    className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)] -translate-y-0.5"
                        : "surface-glass hover:border-[var(--border-strong)] hover:-translate-y-0.5"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                          isSelected
                            ? "border-[var(--border-accent)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] group-hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono-tech text-[0.65rem] text-[var(--accent-ink)]">
                        {category.index}
                      </span>
                    </div>

                    <div className="mt-4">
                      <p className="font-mono-tech text-[0.58rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                        {category.scope}
                      </p>
                      <h3 className="font-display mt-1 text-sm font-bold leading-snug text-[var(--ink-primary)] sm:text-[0.95rem]">
                        {category.title}
                      </h3>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
