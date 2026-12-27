"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  Compass,
  GraduationCap,
  Layers,
  MapPin,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { BRAND_IDENTITY, MOTION_PRINCIPLES } from "@/lib/design-system";
import { withBasePath } from "@/lib/assets";
import { useTheme } from "@/components/theme/ThemeProvider";
import { KineticText } from "@/components/typography/KineticText";
import { CinematicPortraitFrame } from "@/components/about/CinematicPortraitFrame";
import { PersonalGalleryLightbox } from "@/components/about/PersonalGalleryLightbox";

const AboutFloating3D = dynamic(
  () => import("@/components/about/AboutFloating3D").then((m) => m.AboutFloating3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-20 w-20 animate-pulse rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)]" />
      </div>
    ),
  }
);

const IDENTITY_CARDS = [
  {
    index: "01",
    label: "Name",
    value: BRAND_IDENTITY.name,
    sub: "Identity Anchor",
    icon: UserCheck,
  },
  {
    index: "02",
    label: "Profession",
    value: "Software Engineer",
    sub: "Primary Discipline",
    icon: Briefcase,
  },
  {
    index: "03",
    label: "Education",
    value: BRAND_IDENTITY.educationShort,
    sub: BRAND_IDENTITY.education,
    icon: GraduationCap,
  },
  {
    index: "04",
    label: "Location",
    value: BRAND_IDENTITY.location,
    sub: "Operating Base",
    icon: MapPin,
  },
  {
    index: "05",
    label: "Date of Birth",
    value: BRAND_IDENTITY.dob,
    sub: "06 / 09 / 2004",
    icon: Calendar,
  },
  {
    index: "06",
    label: "Project Experience",
    value: BRAND_IDENTITY.projectExperienceBadge,
    sub: "Cross-Domain Exposure",
    icon: Layers,
  },
] as const;

export function AboutIdentitySection() {
  const { theme, mounted } = useTheme();
  const activeTheme = mounted ? theme : "dark";
  const [activeCard, setActiveCard] = useState<string>("02");

  return (
    <section
      id="about"
      className="relative z-10 border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        {/* Section Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: MOTION_PRINCIPLES.easeCinematic }}
          className="mb-6 flex flex-wrap items-center gap-3"
        >
          <span className="light-sweep-container inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 backdrop-blur-md">
            <Compass className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
            <span className="font-mono-tech text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--accent-ink)]">
              02 // About Me &amp; Personal Identity
            </span>
          </span>
        </motion.div>

        {/* Character-by-Character Kinetic Heading */}
        <div className="w-full [container-type:inline-size]">
          <KineticText
            as="h2"
            text="ENGINEERING BEYOND SYNTAX."
            mode="chars"
            triggerOnView
            chromeGradient
            lightSweep
            className="font-display text-[clamp(1.65rem,5.2cqw,4.1rem)] font-extrabold leading-[1.02] tracking-[-0.025em]"
          />
        </div>

        {/* Main Editorial Statement + Positioning */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <blockquote className="relative border-l-2 border-[var(--accent-primary)] pl-5 sm:pl-7">
              <KineticText
                as="p"
                text={`"${BRAND_IDENTITY.aboutStatement}"`}
                mode="words"
                triggerOnView
                accentWord="digital"
                accentClassName="text-[var(--accent-ink)]"
                className="font-display text-[clamp(1.2rem,1rem+1.35vw,2.15rem)] font-semibold leading-[1.32] tracking-[-0.01em] text-[var(--ink-primary)]"
              />
            </blockquote>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ delay: 0.15, duration: 0.7, ease: MOTION_PRINCIPLES.easeCinematic }}
            className="surface-glass rounded-2xl p-5 lg:col-span-4"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
              <span className="font-mono-tech text-[0.64rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                Professional Positioning
              </span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[0.95rem]">
              {BRAND_IDENTITY.positioning}
            </p>
          </motion.div>
        </div>

        {/* Editorial Personal Identity Panel & Interactive Portrait */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: 3D Tilt Portrait Monolith + Floating 3D Geometric Accent */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <CinematicPortraitFrame
              preset={{
                floatAmplitude: 4.5,
                floatDuration: 7.4,
                floatDelay: 0,
                parallaxOffset: 16,
                revealDelay: 0.04,
                maxTilt: 4.5,
              }}
              cursorMode="inspect"
              className="surface-glass rounded-3xl p-3 sm:p-4"
            >
              {/* Metallic Corner Reticles */}
              <div className="pointer-events-none absolute left-4 top-4 z-20 h-4 w-4 border-l-2 border-t-2 border-[var(--accent-primary)] opacity-75" />
              <div className="pointer-events-none absolute right-4 top-4 z-20 h-4 w-4 border-r-2 border-t-2 border-[var(--accent-primary)] opacity-75" />

              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath(BRAND_IDENTITY.portraitPath)}
                  alt={`${BRAND_IDENTITY.name} — ${BRAND_IDENTITY.title}`}
                  width={768}
                  height={1024}
                  decoding="async"
                  style={{ objectPosition: "50% 16%" }}
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/20 to-transparent"
                />

                {/* Overlaid Architectural Telemetry Strip */}
                <div className="absolute inset-x-3 bottom-3 z-10 flex flex-col items-start gap-1.5 rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 backdrop-blur-md min-[380px]:flex-row min-[380px]:items-center min-[380px]:justify-between min-[380px]:gap-2">
                  <div className="min-w-0">
                    <p className="font-display text-xs font-bold tracking-[0.06em] text-white sm:text-sm">
                      {BRAND_IDENTITY.name.toUpperCase()}
                    </p>
                    <p className="font-mono-tech mt-0.5 text-[0.6rem] tracking-[0.16em] text-[#c8ff00] sm:text-[0.62rem]">
                      {BRAND_IDENTITY.title}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#c8ff00]/40 bg-[#c8ff00]/15 px-2.5 py-1 font-mono-tech text-[0.58rem] uppercase tracking-[0.14em] text-[#dcff5c] sm:text-[0.6rem]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#c8ff00]" />
                    BLR // IN
                  </span>
                </div>
              </div>
            </CinematicPortraitFrame>

            {/* Floating 3D Architectural Polyhedron Accent */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: 0.1, duration: 0.7, ease: MOTION_PRINCIPLES.easeCinematic }}
              className="surface-glass relative flex h-[175px] items-center justify-between overflow-hidden rounded-3xl px-5 sm:h-[205px]"
            >
              <div className="relative z-10 max-w-[54%]">
                <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                  SYSTEMS MINDSET
                </span>
                <p className="font-display mt-1.5 text-sm font-bold leading-snug text-[var(--ink-primary)] sm:text-base">
                  Architecture, craft &amp; real-world execution.
                </p>
                <p className="font-mono-tech mt-2 text-[0.62rem] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  MOVE POINTER TO INSPECT
                </p>
              </div>
              <div className="h-full w-[48%] shrink-0">
                <AboutFloating3D theme={activeTheme} />
              </div>
            </motion.div>
          </div>

          {/* Right Column: Editorial Visual Identity Composition (Not a basic table) */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            <div className="surface-glass flex flex-1 flex-col justify-between rounded-3xl p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                <div>
                  <span className="font-mono-tech text-[0.64rem] uppercase tracking-[0.22em] text-[var(--accent-ink)]">
                    VERIFIED IDENTITY MATRIX
                  </span>
                  <h3 className="font-display mt-1 text-lg font-bold tracking-[-0.01em] text-[var(--ink-primary)] sm:text-xl">
                    Personal &amp; Engineering Dossier
                  </h3>
                </div>
                <span className="font-mono-tech rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1 text-[0.62rem] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  06 RECORDS
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                {IDENTITY_CARDS.map((card, idx) => {
                  const Icon = card.icon;
                  const isFocused = activeCard === card.index;
                  return (
                    <motion.button
                      key={card.index}
                      type="button"
                      onClick={() => setActiveCard(card.index)}
                      onMouseEnter={() => setActiveCard(card.index)}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        delay: 0.05 * idx,
                        duration: 0.5,
                        ease: MOTION_PRINCIPLES.easeCinematic,
                      }}
                      className={`group relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-300 cursor-pointer ${
                        isFocused
                          ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[0.62rem] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                          <Icon
                            className={`h-3.5 w-3.5 transition-colors ${
                              isFocused ? "text-[var(--accent-ink)]" : "text-[var(--ink-muted)]"
                            }`}
                          />
                          {card.label}
                        </span>
                        <span className="font-mono-tech text-[0.62rem] text-[var(--accent-ink)]">
                          /{card.index}
                        </span>
                      </div>

                      <p className="font-display mt-2.5 text-base font-bold tracking-[-0.01em] text-[var(--ink-primary)] sm:text-[1.06rem]">
                        {card.value}
                      </p>

                      <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                        {card.sub}
                      </p>
                    </motion.button>
                  );
                })}
              </div>

              {/* Architectural Footer Note */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                <p className="text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-[0.82rem]">
                  Focused on end-to-end engineering clarity—bridging product design,
                  architecture, and production reliability.
                </p>
                <span className="font-mono-tech shrink-0 text-[0.64rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                  B.TECH CSE // BENGALURU
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 5-Photo Personal Identity & Lifestyle Gallery */}
        <PersonalGalleryLightbox />
      </div>
    </section>
  );
}
