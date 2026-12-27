"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  MonitorSmartphone,
  Sparkles,
  Terminal,
} from "lucide-react";
import {
  FEATURED_PROJECTS,
  type FeaturedProject,
} from "@/lib/projects-data";
import { BRAND_IDENTITY, MOTION_PRINCIPLES } from "@/lib/design-system";
import { getServicesForProject } from "@/lib/services-data";
import { trackPortfolioEvent } from "@/lib/analytics";
import { withBasePath } from "@/lib/assets";
import { KineticText } from "@/components/typography/KineticText";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { DepthTiltCard } from "@/components/motion/MotionPrimitives";

interface CaseStudyExperienceProps {
  project: FeaturedProject;
}

export function CaseStudyExperience({ project }: CaseStudyExperienceProps) {
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);

  useEffect(() => {
    setActiveModuleIdx(0);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("portfolio:domain-pulse", {
          detail: project.beamShift,
        })
      );
    }
  }, [project]);

  const currentIdx = FEATURED_PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject =
    FEATURED_PROJECTS[
      (currentIdx - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length
    ];
  const nextProject =
    FEATURED_PROJECTS[(currentIdx + 1) % FEATURED_PROJECTS.length];

  const relatedProjects = FEATURED_PROJECTS.filter(
    (p) => p.slug !== project.slug
  ).slice(0, 3);

  const activeModule = project.modules?.[activeModuleIdx];
  const showcaseImage = activeModule?.image ?? project.image;

  const stackEntries = [
    { label: "Frontend / Client", items: project.architectureStack.frontend },
    { label: "Backend & Services", items: project.architectureStack.backend },
    { label: "Database & Storage", items: project.architectureStack.database },
    { label: "APIs & Integrations", items: project.architectureStack.integrations },
    { label: "Infrastructure & Release", items: project.architectureStack.deployment },
  ].filter((entry) => entry.items && entry.items.length > 0);

  return (
    <article className="relative z-10 pb-20 pt-24 sm:pb-24 sm:pt-28 lg:pt-32">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & Positioning Pill */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#projects"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 font-mono-tech text-[0.65rem] uppercase tracking-[0.16em] text-[var(--ink-primary)] backdrop-blur-md transition-colors hover:border-[var(--border-accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
            <span>Back to Selected Works</span>
          </Link>

          <span className="font-mono-tech rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[0.62rem] uppercase tracking-[0.18em] text-[var(--ink-muted)] backdrop-blur-md">
            {BRAND_IDENTITY.title} {"//"} 30+ SOFTWARE PROJECTS
          </span>
        </div>

        {/* A. PROJECT INTRODUCTION */}
        <header className="mt-8 border-b border-[var(--border-subtle)] pb-10 sm:mt-10 sm:pb-12">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-tech rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent-ink)]">
              CASE STUDY {project.index} {"//"} {project.categoryLabel}
            </span>
            <span className="font-mono-tech rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-[0.62rem] uppercase tracking-[0.14em] text-[var(--ink-primary)]">
              {project.projectType}
            </span>
            <span className="font-mono-tech text-[0.65rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              {project.year} · {project.status}
            </span>
          </div>

          <div className="mt-5 w-full [container-type:inline-size]">
            <KineticText
              as="h1"
              text={project.name}
              mode="chars"
              chromeGradient
              lightSweep
              className="font-display text-[clamp(1.85rem,6.5cqw,4.6rem)] font-extrabold leading-[1.02] tracking-[-0.025em]"
            />
          </div>

          <div className="mt-3 max-w-3xl">
            <KineticText
              as="p"
              text={project.subtitle}
              mode="words"
              delay={0.18}
              className="font-display text-[clamp(1.1rem,0.95rem+1.1vw,1.85rem)] font-semibold text-[var(--accent-ink)]"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.65, ease: MOTION_PRINCIPLES.easeCinematic }}
            className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base lg:text-lg"
          >
            {project.shortDescription}
          </motion.p>

          {/* Metadata Dossier Strip */}
          <div className="surface-glass mt-8 grid grid-cols-1 gap-4 rounded-2xl p-4 sm:grid-cols-2 lg:grid-cols-4 sm:p-5">
            <MetaItem label="Purpose" value={project.purpose} />
            <MetaItem label="Platform" value={project.platform} />
            <MetaItem label="My Involvement" value={project.involvement} />
            <MetaItem
              label="Engineering Context"
              value="Engineering digital products from concept to production."
            />
          </div>

          {/* Live Links */}
          {project.links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-transform hover:scale-[1.03] ${
                    link.kind === "playstore"
                      ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] shadow-[var(--glow-accent)]"
                      : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--border-accent)]"
                  }`}
                >
                  {link.kind === "github" ? (
                    <Github className="h-4 w-4" />
                  ) : (
                    <ExternalLink className="h-4 w-4" />
                  )}
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          )}
        </header>

        {/* G. VISUAL SHOWCASE */}
        <section aria-label="Visual Showcase" className="mt-12 sm:mt-14">
          <div className="surface-glass overflow-hidden rounded-3xl p-4 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-center gap-2">
                <MonitorSmartphone className="h-4 w-4 text-[var(--accent-ink)]" />
                <span className="font-mono-tech text-[0.65rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                  VISUAL SHOWCASE {"//"} {project.platform}
                </span>
              </div>

              {project.modules && (
                <div role="tablist" aria-label="Project application modules" className="flex flex-wrap gap-2">
                  {project.modules.map((mod, idx) => (
                    <button
                      key={mod.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeModuleIdx}
                      onClick={() => setActiveModuleIdx(idx)}
                      className={`min-h-[36px] rounded-full border px-3 py-1 font-mono-tech text-[0.62rem] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                        idx === activeModuleIdx
                          ? "border-[var(--border-accent)] bg-[var(--btn-primary-bg)] font-semibold text-[var(--btn-primary-fg)]"
                          : "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {mod.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div
              className={`relative mt-5 flex w-full items-center justify-center overflow-hidden rounded-2xl p-4 sm:p-8 ${
                project.imageStyle === "emblem"
                  ? "bg-[image:var(--bg-emblem-stage)]"
                  : "bg-[var(--bg-media-stage)]"
              }`}
            >
              {project.imageStyle === "terminal" && (
                <div className="absolute left-4 top-3 flex items-center gap-1.5 font-mono-tech text-[0.62rem] text-[var(--accent-ink)]">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>CLI // NO GRAPHICAL INTERFACE</span>
                </div>
              )}

              <AnimatePresence mode="wait">
                <motion.img
                  key={showcaseImage}
                  src={withBasePath(showcaseImage)}
                  alt={`${project.name} verified showcase`}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className={
                    project.imageStyle === "emblem"
                      ? "h-60 w-60 rounded-full object-contain shadow-xl sm:h-72 sm:w-72"
                      : "max-h-[440px] w-full rounded-xl object-contain"
                  }
                />
              </AnimatePresence>
            </div>

            <p className="mt-4 text-xs text-[var(--ink-muted)] sm:text-sm">
              {activeModule?.summary ?? project.visualCaption}
            </p>
          </div>
        </section>

        {/* B & C. PROBLEM STATEMENT & SOLUTION */}
        <section className="mt-10 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: MOTION_PRINCIPLES.easeCinematic }}
            className="surface-glass rounded-3xl p-6 sm:p-8"
          >
            <span className="font-mono-tech text-[0.64rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
              01 // PROBLEM STATEMENT
            </span>
            <h2 className="font-display mt-2 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
              The Challenge Addressed
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {project.problemStatement}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ delay: 0.08, duration: 0.6, ease: MOTION_PRINCIPLES.easeCinematic }}
            className="surface-glass rounded-3xl p-6 sm:p-8"
          >
            <span className="font-mono-tech text-[0.64rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
              02 // SOLUTION
            </span>
            <h2 className="font-display mt-2 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
              Implemented Software Approach
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {project.solutionSummary}
            </p>
          </motion.div>
        </section>

        {/* D. ARCHITECTURE & TECHNOLOGY + INTERACTIVE DIAGRAM */}
        <section className="mt-10 space-y-6 lg:mt-14">
          <div className="surface-glass rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-[var(--accent-ink)]" />
              <span className="font-mono-tech text-[0.64rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                03 // VERIFIED ARCHITECTURE &amp; TECHNOLOGY STACK
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {stackEntries.map((group) => (
                <div
                  key={group.label}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-4"
                >
                  <span className="font-mono-tech text-[0.6rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                    {group.label}
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {group.items?.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-mono-tech text-xs text-[var(--ink-primary)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ArchitectureDiagram project={project} />
        </section>

        {/* E & F & H. KEY FEATURES, MY CONTRIBUTION, OUTCOME */}
        <section className="mt-10 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-12">
          <div className="surface-glass rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[var(--accent-ink)]" />
              <span className="font-mono-tech text-[0.64rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                04 // KEY FEATURES
              </span>
            </div>
            <h2 className="font-display mt-2 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
              Functional Highlights
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.features.map((feat, idx) => (
                <div
                  key={feat}
                  className="flex items-start gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ink)]" />
                  <div>
                    <span className="font-mono-tech block text-[0.58rem] text-[var(--ink-muted)]">
                      FEATURE 0{idx + 1}
                    </span>
                    <p className="mt-0.5 text-xs font-medium leading-relaxed text-[var(--ink-primary)] sm:text-sm">
                      {feat}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="surface-glass flex-1 rounded-3xl p-6 sm:p-8">
              <span className="font-mono-tech text-[0.64rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                05 // MY CONTRIBUTION
              </span>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {project.contribution}
              </p>
            </div>

            <div className="surface-glass flex-1 rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[var(--accent-ink)]" />
                <span className="font-mono-tech text-[0.64rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                  06 // VERIFIED OUTCOME
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {project.outcome}
              </p>
            </div>
          </div>
        </section>

        {/* PREVIOUS / NEXT PROJECT NAVIGATION */}
        <nav
          aria-label="Case study pagination"
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="surface-glass group flex items-center justify-between gap-4 rounded-2xl p-5 transition-all hover:border-[var(--border-accent)]"
          >
            <div className="min-w-0">
              <span className="font-mono-tech inline-flex items-center gap-1.5 text-[0.62rem] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                <ArrowLeft className="h-3.5 w-3.5 text-[var(--accent-ink)] transition-transform group-hover:-translate-x-0.5" />
                Previous Project
              </span>
              <p className="font-display mt-1 truncate text-base font-bold text-[var(--ink-primary)] sm:text-lg">
                {prevProject.name}
              </p>
            </div>
            <span className="font-mono-tech text-xs text-[var(--accent-ink)]">
              /{prevProject.index}
            </span>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="surface-glass group flex items-center justify-between gap-4 rounded-2xl p-5 text-right transition-all hover:border-[var(--border-accent)]"
          >
            <span className="font-mono-tech text-xs text-[var(--accent-ink)]">
              /{nextProject.index}
            </span>
            <div className="min-w-0">
              <span className="font-mono-tech inline-flex items-center gap-1.5 text-[0.62rem] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                Next Project
                <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-ink)] transition-transform group-hover:translate-x-0.5" />
              </span>
              <p className="font-display mt-1 truncate text-base font-bold text-[var(--ink-primary)] sm:text-lg">
                {nextProject.name}
              </p>
            </div>
          </Link>
        </nav>

        {/* RELATED PROJECTS */}
        <section className="mt-12 lg:mt-16">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono-tech text-[0.64rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                MORE FROM THE ARCHIVE
              </span>
              <h2 className="font-display mt-1 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                Related Case Studies
              </h2>
            </div>

            <Link
              href="/#projects"
              className="font-mono-tech inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[var(--accent-ink)] hover:underline"
            >
              <span>All Selected Works</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {relatedProjects.map((rel) => (
              <DepthTiltCard key={rel.slug} maxTilt={4.5} cursorMode="card">
                <Link
                  href={`/projects/${rel.slug}`}
                  className="surface-glass group flex h-full flex-col justify-between rounded-2xl p-5 transition-all hover:border-[var(--border-accent)]"
                >
                <div>
                  <span className="font-mono-tech text-[0.6rem] uppercase tracking-[0.16em] text-[var(--accent-ink)]">
                    {rel.index} {"//"} {rel.year}
                  </span>
                  <h3 className="font-display mt-2 text-lg font-bold text-[var(--ink-primary)]">
                    {rel.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {rel.subtitle}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                  <span className="font-mono-tech text-[0.6rem] text-[var(--ink-muted)]">
                    {rel.technologies.slice(0, 3).join(" · ")}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-ink)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                </Link>
              </DepthTiltCard>
            ))}
          </div>
        </section>

        {/* RELEVANT ENGINEERING SERVICES & CLIENT ENQUIRY CTA */}
        <section className="surface-glass mt-12 rounded-3xl p-6 sm:p-8 lg:mt-16">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="font-mono-tech text-[0.64rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                BUILDING SOMETHING SIMILAR?
              </span>
              <h2 className="font-display mt-2 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                Explore Related Software Services &amp; Architecture Support
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                Interested in launching a product in a similar domain as {project.name}? Discuss scope,
                architecture, or implementation directly with {BRAND_IDENTITY.name}.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {getServicesForProject(project.slug).map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 font-mono-tech text-[0.65rem] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)]"
                  >
                    <span>{srv.shortTitle}</span>
                    <ArrowUpRight className="h-3 w-3 text-[var(--accent-ink)]" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/hire-me#contact"
                onClick={() =>
                  trackPortfolioEvent("hire_me_click", {
                    source: `case_study_${project.slug}`,
                  })
                }
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--btn-primary-fg)] shadow-[var(--glow-accent)]"
              >
                <span>Start Project Enquiry</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-primary)]"
              >
                <span>All Services</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-l border-[var(--border-subtle)] pl-3 first:border-l-0 first:pl-0">
      <span className="font-mono-tech block text-[0.6rem] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
        {label}
      </span>
      <p className="mt-1 text-xs font-semibold leading-snug text-[var(--ink-primary)] sm:text-[0.82rem]">
        {value}
      </p>
    </div>
  );
}
