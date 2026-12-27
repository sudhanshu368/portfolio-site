"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Compass, Terminal } from "lucide-react";
import {
  ENGINEERING_PHILOSOPHY_PILLARS,
  MOTION_PRINCIPLES,
} from "@/lib/design-system";
import { KineticText } from "@/components/typography/KineticText";

export function EngineeringPhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<string>("01");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.75", "end 0.55"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="relative z-10 border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Storytelling Header & Live Scroll Spine */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: MOTION_PRINCIPLES.easeCinematic }}
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 backdrop-blur-md"
              >
                <Compass className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                <span className="font-mono-tech text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--accent-ink)]">
                  03 // Engineering Philosophy
                </span>
              </motion.div>

              <div className="w-full [container-type:inline-size]">
                <KineticText
                  as="h2"
                  text="HOW I THINK & ENGINEER."
                  mode="chars"
                  triggerOnView
                  chromeGradient
                  lightSweep
                  className="font-display text-[clamp(1.65rem,7.2cqw,3.55rem)] font-extrabold leading-[1.02] tracking-[-0.025em]"
                />
              </div>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.15, duration: 0.65, ease: MOTION_PRINCIPLES.easeCinematic }}
                className="mt-5 max-w-md text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base"
              >
                Six core engineering convictions shaping how I analyze problems,
                design software architecture, and ship dependable digital products.
              </motion.p>

              {/* Scroll-Driven Architectural Progress Spine */}
              <div className="surface-glass mt-8 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[0.62rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                    <Terminal className="h-3.5 w-3.5" />
                    PHILOSOPHY SEQUENCE
                  </span>
                  <span className="font-mono-tech text-[0.64rem] text-[var(--ink-muted)]">
                    PILLAR {activeIndex} / 06
                  </span>
                </div>

                <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
                  <motion.div
                    style={{ scaleX: smoothProgress, transformOrigin: "left center" }}
                    className="h-full w-full rounded-full bg-[var(--accent-primary)] shadow-[0_0_14px_var(--accent-primary)]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Sequenced Large-Typography Storytelling Rail */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            {ENGINEERING_PHILOSOPHY_PILLARS.map((pillar, idx) => {
              const isActive = activeIndex === pillar.index;
              return (
                <motion.article
                  key={pillar.index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    delay: 0.05 * idx,
                    duration: 0.65,
                    ease: MOTION_PRINCIPLES.easeCinematic,
                  }}
                  onViewportEnter={() => setActiveIndex(pillar.index)}
                  onMouseEnter={() => setActiveIndex(pillar.index)}
                  onClick={() => setActiveIndex(pillar.index)}
                  className={`group relative overflow-hidden rounded-3xl border p-5 transition-all duration-300 sm:p-7 cursor-pointer ${
                    isActive
                      ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)]"
                      : "surface-glass hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-mono-tech inline-flex h-7 items-center rounded-full border px-2.5 text-[0.65rem] font-semibold tracking-[0.16em] transition-colors ${
                          isActive
                            ? "border-[var(--border-accent)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]"
                            : "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--accent-ink)]"
                        }`}
                      >
                        {pillar.index}
                      </span>
                      <span className="font-mono-tech text-[0.64rem] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                        {pillar.lens}
                      </span>
                    </div>

                    <ArrowRight
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isActive
                          ? "translate-x-0 text-[var(--accent-ink)]"
                          : "-translate-x-1 text-[var(--ink-muted)] group-hover:translate-x-0"
                      }`}
                    />
                  </div>

                  <div className="mt-4">
                    <KineticText
                      as="h3"
                      text={pillar.title}
                      mode="words"
                      triggerOnView
                      delay={0.04}
                      className="font-display text-[clamp(1.25rem,1.05rem+1.1vw,1.95rem)] font-bold leading-[1.2] tracking-[-0.015em] text-[var(--ink-primary)]"
                    />
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[0.95rem]">
                    {pillar.detail}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
