"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Calendar,
  Check,
  Cpu,
  Download,
  GraduationCap,
  MapPin,
  Terminal,
} from "lucide-react";
import Link from "next/link";
import { BRAND_IDENTITY, FLOATING_TECH_NODES, MOTION_PRINCIPLES } from "@/lib/design-system";
import { trackPortfolioEvent } from "@/lib/analytics";
import { withBasePath } from "@/lib/assets";
import { KineticText, LightSweepBadge } from "@/components/typography/KineticText";
import { CinematicButton } from "@/components/ui/CinematicButton";
import { RotatingKeyword } from "@/components/motion/MotionPrimitives";

const HERO_DISCIPLINES = [
  "WEB & MOBILE",
  "SYSTEMS",
  "ARCHITECTURE",
  "PRODUCTION",
] as const;

const DESKTOP_ORBIT_POSITIONS = [
  "left-0 top-[2%] xl:left-2",
  "right-0 top-[5%] xl:right-2",
  "-left-12 top-[44%] xl:-left-16",
  "-right-6 top-[45%] xl:-right-8",
  "left-2 bottom-[4%] xl:left-4",
  "right-2 bottom-[6%] xl:right-4",
] as const;

function StaticChromeSFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 200 240"
        className="h-44 w-36 drop-shadow-[0_24px_38px_rgba(0,0,0,0.45)] sm:h-60 sm:w-48"
        fill="none"
        aria-label="Metallic S Identity"
      >
        <defs>
          <linearGradient id="hero-fallback-s" x1="20" y1="10" x2="180" y2="230">
            <stop offset="0%" stopColor="var(--chrome-1)" />
            <stop offset="50%" stopColor="var(--chrome-3)" />
            <stop offset="100%" stopColor="var(--accent-primary)" />
          </linearGradient>
        </defs>
        <path
          d="M142 54C122 36 88 33 64 46C40 59 34 88 56 105C78 122 124 124 146 142C168 160 160 194 128 205C98 215 66 207 44 186"
          stroke="url(#hero-fallback-s)"
          strokeWidth="22"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function HeroSection() {
  const [resumeDownloaded, setResumeDownloaded] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      if (
        !(
          c.getContext("webgl2") ||
          c.getContext("webgl") ||
          c.getContext("experimental-webgl")
        )
      ) {
        setHasWebGL(false);
      }
    } catch {
      setHasWebGL(false);
    }
  }, []);

  const resumeHref = withBasePath(BRAND_IDENTITY.resumePath);

  const handleExploreProjects = () => {
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleScrollToAbout = () => {
    const el = document.getElementById("about");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleDownloadResume = () => {
    trackPortfolioEvent("resume_download", { source: "hero" });
    setResumeDownloaded(true);
    window.setTimeout(() => setResumeDownloaded(false), 2600);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-dvh flex-col justify-between pt-20 pb-8 sm:pt-24 sm:pb-10 lg:pt-28"
    >
      {/* Main Responsive Composition (Free-floating 3D S renders inside GlobalCinematicEnvironment) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[var(--container-max)] flex-1 flex-col justify-center px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-6 xl:gap-10">
          {/* Mobile & Tablet Open-Air Reservation for Global 3D S (< lg) */}
          <div className="relative mx-auto w-full max-w-[460px] lg:hidden">
            <div className="relative h-[225px] w-full min-[390px]:h-[255px] sm:h-[305px]">
              {!hasWebGL && <StaticChromeSFallback />}
            </div>

            {/* Non-overlapping Compact Floating Tech Strip for Mobile/Tablet */}
            <div className="mt-1 flex flex-wrap items-center justify-center gap-1.5">
              {FLOATING_TECH_NODES.map((node, index) => (
                <motion.span
                  key={node.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.45 + index * 0.05,
                    duration: 0.45,
                    ease: MOTION_PRINCIPLES.easeCinematic,
                  }}
                  className="surface-glass inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.66rem] font-medium text-[var(--ink-secondary)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                  {node.label}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Left Editorial & Kinetic Typography Column */}
          <div className="flex w-full flex-col items-start [container-type:inline-size] lg:col-span-7">
            {/* Primary Professional Label — SOFTWARE ENGINEER */}
            <LightSweepBadge className="mb-5 sm:mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-primary)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
              </span>
              <span className="font-mono-tech text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--accent-ink)] sm:text-xs">
                {BRAND_IDENTITY.title}
              </span>
              <span className="hidden h-3 w-px bg-[var(--border-strong)] sm:inline-block" />
              <span className="font-mono-tech hidden text-[0.68rem] uppercase tracking-[0.18em] text-[var(--ink-muted)] sm:inline-block">
                {BRAND_IDENTITY.location}
              </span>
              <span className="hidden h-3 w-px bg-[var(--border-strong)] md:inline-block" />
              <span className="hidden md:inline-flex md:items-center">
                <RotatingKeyword
                  words={HERO_DISCIPLINES}
                  className="font-mono-tech text-[0.64rem] font-medium uppercase tracking-[0.18em] text-[var(--ink-secondary)]"
                />
              </span>
            </LightSweepBadge>

            {/* Monumental Character-Masked Name (Single semantic H1) */}
            <h1 className="w-full space-y-1">
              <KineticText
                as="span"
                text={BRAND_IDENTITY.firstName}
                mode="chars"
                delay={0.12}
                lightSweep
                chromeGradient
                className="font-display block text-[length:var(--text-hero-name)] font-extrabold leading-[0.94] tracking-[-0.025em]"
              />
              <KineticText
                as="span"
                text={BRAND_IDENTITY.lastName}
                mode="chars"
                delay={0.28}
                chromeGradient
                className="font-display block text-[length:var(--text-hero-name)] font-extrabold leading-[0.94] tracking-[-0.025em]"
              />
              <span className="sr-only"> — Software Engineer (Bengaluru &amp; Bihar, India)</span>
            </h1>

            {/* Main Tagline */}
            <div className="mt-5 w-full sm:mt-6">
              <KineticText
                as="h2"
                text={BRAND_IDENTITY.mainTagline}
                mode="words"
                delay={0.48}
                accentWord="EXPERIENCES."
                accentClassName="text-[var(--accent-ink)]"
                className="font-display text-[length:var(--text-tagline-main)] font-bold leading-[1.14] tracking-[0.02em] text-[var(--ink-primary)]"
              />
            </div>

            {/* Supporting Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.72,
                duration: 0.7,
                ease: MOTION_PRINCIPLES.easeCinematic,
              }}
              className="mt-4 max-w-xl text-[length:var(--text-tagline-sub)] leading-relaxed text-[var(--ink-secondary)] sm:mt-5"
            >
              {BRAND_IDENTITY.supportingTagline}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.86,
                duration: 0.65,
                ease: MOTION_PRINCIPLES.easeCinematic,
              }}
              className="mt-7 flex w-full flex-col gap-3 min-[420px]:w-auto min-[420px]:flex-row min-[420px]:items-center sm:mt-8 sm:gap-4"
            >
              <CinematicButton
                variant="primary-volt"
                onClick={handleExploreProjects}
                className="w-full justify-center min-[420px]:w-auto"
                ariaLabel="Explore Projects"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </CinematicButton>

              <CinematicButton
                variant="chrome-outline"
                href={resumeHref}
                download="Sudhanshu_Shekhar_Resume.pdf"
                onClick={handleDownloadResume}
                className="w-full justify-center min-[420px]:w-auto"
                ariaLabel="Download Resume PDF"
              >
                {resumeDownloaded ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--accent-ink)]" />
                    <span>Resume Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    <span>Download Resume</span>
                  </>
                )}
              </CinematicButton>
            </motion.div>

            {/* Quick Navigation Links for Services & Freelance Enquiries */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
              <Link
                href="/services"
                className="font-mono-tech inline-flex items-center gap-1.5 uppercase tracking-[0.16em] text-[var(--accent-ink)] transition-opacity hover:opacity-80"
              >
                <span>Engineering Services</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/hire-me"
                onClick={() => trackPortfolioEvent("hire_me_click", { source: "hero_sublink" })}
                className="font-mono-tech inline-flex items-center gap-1.5 uppercase tracking-[0.16em] text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
              >
                <span>Hire / Start a Project</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
              </Link>
              <Link
                href="/insights"
                className="font-mono-tech inline-flex items-center gap-1.5 uppercase tracking-[0.16em] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
              >
                <span>Technical Insights</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Architectural Personal Identity Dossier */}
            <motion.div
              id="identity"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 1.0,
                duration: 0.75,
                ease: MOTION_PRINCIPLES.easeCinematic,
              }}
              className="surface-glass mt-8 w-full rounded-2xl p-3.5 sm:mt-10 sm:p-4"
            >
              <div className="grid grid-cols-1 gap-3.5 min-[360px]:grid-cols-2 lg:grid-cols-4 lg:gap-4">
                <DossierCell
                  icon={<Terminal className="h-3.5 w-3.5 text-[var(--accent-ink)]" />}
                  label="Designation"
                  value={BRAND_IDENTITY.title}
                />
                <DossierCell
                  icon={
                    <GraduationCap className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                  }
                  label="Education"
                  value={BRAND_IDENTITY.education}
                />
                <DossierCell
                  icon={<MapPin className="h-3.5 w-3.5 text-[var(--accent-ink)]" />}
                  label="Location"
                  value={BRAND_IDENTITY.location}
                />
                <DossierCell
                  icon={<Calendar className="h-3.5 w-3.5 text-[var(--accent-ink)]" />}
                  label="Date of Birth"
                  value={BRAND_IDENTITY.dob}
                />
              </div>
            </motion.div>
          </div>

          {/* Desktop Open-Air Orbital Tech Nodes Flanking the Global 3D S Sculpture (lg+) */}
          <div className="pointer-events-none relative hidden h-[560px] lg:col-span-5 lg:block xl:h-[620px]">
            {!hasWebGL && <StaticChromeSFallback />}

            {FLOATING_TECH_NODES.map((node, index) => (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{
                  opacity: 1,
                  y: [0, index % 2 === 0 ? -7 : 7, 0],
                }}
                transition={{
                  opacity: { delay: 0.65 + index * 0.08, duration: 0.6 },
                  y: {
                    delay: 0.8 + index * 0.2,
                    duration: 4.5 + index * 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className={`surface-glass pointer-events-none absolute z-20 flex items-center gap-2 rounded-full px-3 py-1.5 ${DESKTOP_ORBIT_POSITIONS[index]}`}
              >
                <Cpu className="h-3 w-3 text-[var(--accent-ink)]" />
                <div className="leading-none">
                  <span className="block text-[0.72rem] font-semibold text-[var(--ink-primary)]">
                    {node.label}
                  </span>
                  <span className="font-mono-tech mt-0.5 block text-[0.55rem] tracking-[0.16em] text-[var(--ink-muted)]">
                    {node.domain}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Reflective Horizon Divider + Animated Scroll Indicator */}
      <div className="relative z-10 mx-auto mt-8 flex w-full max-w-[var(--container-max)] flex-col items-center px-4 sm:mt-6 sm:px-6 lg:px-8">
        <div className="reflective-horizon mb-5 h-px w-full" />

        <button
          type="button"
          onClick={handleScrollToAbout}
          aria-label="Scroll to explore About section"
          className="group flex flex-col items-center gap-2 text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)] cursor-pointer"
        >
          <span className="font-mono-tech text-[0.64rem] uppercase tracking-[0.28em]">
            Scroll to Explore
          </span>
          <span className="relative flex h-9 w-[1.5px] overflow-hidden rounded-full bg-[var(--border-strong)]">
            <span className="animate-scroll-pulse absolute inset-x-0 top-0 h-1/2 w-full bg-[var(--accent-primary)]" />
          </span>
          <ArrowDown className="h-3.5 w-3.5 text-[var(--accent-ink)] transition-transform duration-300 group-hover:translate-y-0.5" />
        </button>
      </div>
    </section>
  );
}

function DossierCell({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col gap-1 border-l border-[var(--border-subtle)] pl-3 first:border-l-0 first:pl-0 min-[360px]:odd:border-l-0 min-[360px]:odd:pl-0 lg:odd:border-l lg:odd:pl-3 lg:first:border-l-0 lg:first:pl-0">
      <div className="flex items-center gap-1.5">
        {icon}
        <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
          {label}
        </span>
      </div>
      <p className="text-[length:var(--text-meta-value)] font-semibold leading-snug text-[var(--ink-primary)]">
        {value}
      </p>
    </div>
  );
}
