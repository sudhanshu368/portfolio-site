"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  LayoutDashboard,
  Smartphone,
  Sparkles,
} from "lucide-react";
import {
  ENGINEERING_CAPABILITIES_COPY,
  ENGINEERING_DOMAINS,
  type EngineeringDomain,
} from "@/lib/capabilities-data";
import { MOTION_PRINCIPLES } from "@/lib/design-system";
import { KineticText } from "@/components/typography/KineticText";
import { DomainConstellation } from "@/components/capabilities/DomainConstellation";
import { TechnologyEcosystem } from "@/components/capabilities/TechnologyEcosystem";

const DOMAIN_ICONS: Record<EngineeringDomain["id"], React.ComponentType<{ className?: string }>> = {
  database: Database,
  web: Code2,
  dashboards: LayoutDashboard,
  custom: Cpu,
  cloud: Cloud,
  "mobile-ai": Smartphone,
};

export function CapabilitiesSection() {
  const [activeId, setActiveId] = useState<EngineeringDomain["id"]>("database");
  const chamberRef = useRef<HTMLDivElement>(null);

  const activeDomain =
    ENGINEERING_DOMAINS.find((d) => d.id === activeId) ?? ENGINEERING_DOMAINS[0];

  const activateDomain = (
    domainId: EngineeringDomain["id"],
    scrollToChamber = false
  ) => {
    setActiveId(domainId);
    const domain = ENGINEERING_DOMAINS.find((d) => d.id === domainId);
    if (domain && typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("portfolio:domain-pulse", {
          detail: domain.beamShift,
        })
      );
    }
    if (scrollToChamber && chamberRef.current) {
      chamberRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  const ActiveIcon = DOMAIN_ICONS[activeDomain.id];

  return (
    <section
      id="capabilities"
      className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/35 py-20 backdrop-blur-[2px] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: MOTION_PRINCIPLES.easeCinematic }}
          className="mb-5 flex flex-wrap items-center gap-3"
        >
          <span className="light-sweep-container inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
            <span className="font-mono-tech text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--accent-ink)]">
              {ENGINEERING_CAPABILITIES_COPY.eyebrow}
            </span>
          </span>
        </motion.div>

        <div className="w-full [container-type:inline-size]">
          <KineticText
            as="h2"
            text={ENGINEERING_CAPABILITIES_COPY.heading}
            mode="chars"
            triggerOnView
            chromeGradient
            lightSweep
            className="font-display text-[clamp(1.18rem,6.4cqw,4.2rem)] font-extrabold leading-[1.02] tracking-[-0.025em]"
          />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <KineticText
              as="p"
              text={`"${ENGINEERING_CAPABILITIES_COPY.supportingStatement}"`}
              mode="words"
              triggerOnView
              accentWord="architecture"
              accentClassName="text-[var(--accent-ink)]"
              className="font-display text-[clamp(1.1rem,0.95rem+1vw,1.75rem)] font-semibold leading-[1.35] text-[var(--ink-primary)]"
            />
          </div>
          <p className="text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm lg:col-span-5">
            {ENGINEERING_CAPABILITIES_COPY.introNote}
          </p>
        </div>

        {/* Interactive Expertise Environment */}
        <div
          ref={chamberRef}
          className="mt-10 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-8"
        >
          {/* Mobile & Tablet Touch Domain Selector (< lg) */}
          <div
            role="tablist"
            aria-label="Engineering domains"
            className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:hidden"
          >
            {ENGINEERING_DOMAINS.map((domain) => {
              const Icon = DOMAIN_ICONS[domain.id];
              const isSelected = activeId === domain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => activateDomain(domain.id)}
                  className={`flex min-h-[54px] flex-col items-start justify-between rounded-2xl border p-3 text-left transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)]"
                      : "surface-glass hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-1.5">
                    <Icon
                      className={`h-3.5 w-3.5 ${
                        isSelected
                          ? "text-[var(--accent-ink)]"
                          : "text-[var(--ink-muted)]"
                      }`}
                    />
                    <span className="font-mono-tech text-[0.6rem] text-[var(--accent-ink)]">
                      {domain.index}
                    </span>
                  </div>
                  <span className="font-display mt-2 text-xs font-bold leading-tight text-[var(--ink-primary)]">
                    {domain.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Desktop Left Connected Architectural Domain Spine (lg+) */}
          <div
            role="tablist"
            aria-label="Engineering domains"
            className="relative hidden flex-col gap-2.5 lg:col-span-5 lg:flex"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 left-[27px] top-6 w-px bg-[var(--border-strong)]"
            />

            {ENGINEERING_DOMAINS.map((domain) => {
              const Icon = DOMAIN_ICONS[domain.id];
              const isSelected = activeId === domain.id;

              return (
                <button
                  key={domain.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => activateDomain(domain.id)}
                  className={`group relative flex items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)]"
                      : "surface-glass hover:border-[var(--border-strong)]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="capability-active-spine"
                      transition={{
                        duration: 0.35,
                        ease: MOTION_PRINCIPLES.easeCinematic,
                      }}
                      className="absolute inset-y-3 left-0 w-[3px] rounded-full bg-[var(--accent-primary)] shadow-[0_0_12px_var(--accent-primary)]"
                    />
                  )}

                  <span
                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      isSelected
                        ? "border-[var(--border-accent)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]"
                        : "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[0.6rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                        {domain.index} {"//"} {domain.code}
                      </span>
                      <span className="font-mono-tech text-[0.58rem] text-[var(--ink-muted)]">
                        {domain.capabilities.length} CAPABILITIES
                      </span>
                    </div>
                    <h3 className="font-display mt-1 truncate text-base font-bold text-[var(--ink-primary)]">
                      {domain.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Reactive Domain Chamber */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDomain.id}
                role="tabpanel"
                aria-label={activeDomain.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: MOTION_PRINCIPLES.easeCinematic }}
                className="surface-glass relative overflow-hidden rounded-3xl p-5 sm:p-7"
              >
                {/* Chamber Header with Reactive Lighting */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full blur-[90px]"
                  style={{
                    background:
                      "radial-gradient(circle, var(--beam-primary) 0%, transparent 72%)",
                  }}
                />

                <div className="relative z-10 flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-5">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <ActiveIcon className="h-4 w-4 text-[var(--accent-ink)]" />
                      <span className="font-mono-tech text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                        DOMAIN {activeDomain.index} {"//"} {activeDomain.code}
                      </span>
                    </div>

                    <div className="mt-2 w-full [container-type:inline-size]">
                      <KineticText
                        as="h3"
                        text={activeDomain.title}
                        mode="chars"
                        duration={0.6}
                        stagger={0.018}
                        className="font-display text-[clamp(1.3rem,5.2cqw,2.15rem)] font-extrabold leading-tight tracking-[-0.02em] text-[var(--ink-primary)]"
                      />
                    </div>
                  </div>

                  <span className="font-mono-tech shrink-0 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1 text-[0.6rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                    ACTIVE DOMAIN
                  </span>
                </div>

                <div className="relative z-10 mt-4">
                  <KineticText
                    as="p"
                    text={activeDomain.summary}
                    mode="words"
                    duration={0.55}
                    stagger={0.022}
                    className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[0.95rem]"
                  />
                </div>

                {/* Connected Technology / Module Constellation */}
                <div className="relative z-10 mt-6">
                  <DomainConstellation domain={activeDomain} />
                </div>

                {/* Domain Capabilities Blueprint */}
                <div className="relative z-10 mt-6">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                      ENGINEERING CAPABILITIES
                    </span>
                    <span className="font-mono-tech text-[0.6rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      {activeDomain.capabilities.length} CORE AREAS
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {activeDomain.capabilities.map((cap, idx) => (
                      <motion.div
                        key={cap}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.04 * idx,
                          duration: 0.35,
                          ease: MOTION_PRINCIPLES.easeCinematic,
                        }}
                        className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 px-3.5 py-2.5 transition-colors hover:border-[var(--border-strong)]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" />
                        <span className="text-xs font-medium text-[var(--ink-primary)] sm:text-[0.84rem]">
                          {cap}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Dedicated Technology Ecosystem Visualization */}
        <TechnologyEcosystem
          activeDomainId={activeId}
          onSelectDomain={(domainId) => activateDomain(domainId, true)}
        />
      </div>
    </section>
  );
}
