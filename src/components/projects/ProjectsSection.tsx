"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  MonitorSmartphone,
  Terminal,
} from "lucide-react";
import {
  FEATURED_PROJECTS,
  PROJECT_FILTER_TABS,
  SELECTED_WORKS_COPY,
  type FeaturedProject,
  type ProjectFilterCategory,
} from "@/lib/projects-data";
import { BRAND_IDENTITY, MOTION_PRINCIPLES } from "@/lib/design-system";
import { withBasePath } from "@/lib/assets";
import { KineticText } from "@/components/typography/KineticText";
import { CinematicButton } from "@/components/ui/CinematicButton";
import { DepthTiltCard, ParallaxDepthLayer } from "@/components/motion/MotionPrimitives";
import { updatePointerCssVars } from "@/lib/motion";

const ProjectCaseStudyModal = dynamic(
  () =>
    import("@/components/projects/ProjectCaseStudyModal").then(
      (m) => m.ProjectCaseStudyModal
    ),
  { ssr: false }
);

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilterCategory>("all");
  const [showAll, setShowAll] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const filteredProjects =
    filter === "all"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.filterCategory === filter);

  const isAllFilter = filter === "all";
  const canPaginateAll = isAllFilter && filteredProjects.length > 6;
  const visibleProjects =
    canPaginateAll && !showAll
      ? filteredProjects.slice(0, 6)
      : filteredProjects;

  const selectedProject =
    FEATURED_PROJECTS.find((p) => p.id === selectedProjectId) ?? null;

  const handleModalNavigate = (direction: "prev" | "next") => {
    if (!selectedProject) return;
    const idx = FEATURED_PROJECTS.findIndex((p) => p.id === selectedProject.id);
    if (idx === -1) return;
    const nextIdx =
      direction === "next"
        ? (idx + 1) % FEATURED_PROJECTS.length
        : (idx - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length;
    setSelectedProjectId(FEATURED_PROJECTS[nextIdx].id);
  };

  return (
    <section
      id="projects"
      className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 py-20 backdrop-blur-[2px] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        {/* Section Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: MOTION_PRINCIPLES.easeCinematic }}
          className="mb-5 flex flex-wrap items-center gap-3"
        >
          <span className="light-sweep-container inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 backdrop-blur-md">
            <FolderGit2 className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
            <span className="font-mono-tech text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--accent-ink)]">
              {SELECTED_WORKS_COPY.eyebrow}
            </span>
          </span>
        </motion.div>

        {/* Monumental Character-Masked Heading */}
        <div className="w-full [container-type:inline-size]">
          <KineticText
            as="h2"
            text={SELECTED_WORKS_COPY.heading}
            mode="chars"
            triggerOnView
            chromeGradient
            lightSweep
            className="font-display text-[clamp(1.7rem,6.5cqw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.025em]"
          />
        </div>

        <div className="mt-4 max-w-2xl">
          <KineticText
            as="p"
            text={`"${SELECTED_WORKS_COPY.supportingStatement}"`}
            mode="words"
            triggerOnView
            accentWord="functional"
            accentClassName="text-[var(--accent-ink)]"
            className="font-display text-[clamp(1.1rem,1rem+1.1vw,1.85rem)] font-semibold leading-[1.32] text-[var(--ink-primary)]"
          />
        </div>

        {/* 30+ Software Projects Experience Banner & Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: MOTION_PRINCIPLES.easeCinematic }}
          className="surface-glass mt-8 flex flex-col justify-between gap-6 rounded-3xl p-5 sm:mt-10 sm:p-7 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-display text-lg font-extrabold tracking-[0.02em] text-[var(--accent-ink)] sm:text-xl">
                {SELECTED_WORKS_COPY.experienceCalloutTitle}
              </span>
              <span className="font-mono-tech rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[0.6rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                EXHIBITION CONTEXT
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
              {SELECTED_WORKS_COPY.experienceCalloutText}
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by technology"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_FILTER_TABS.map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setFilter(tab.id);
                    if (tab.id !== "all") setShowAll(false);
                  }}
                  className={`relative min-h-[38px] overflow-hidden rounded-full border px-3.5 py-1.5 font-mono-tech text-[0.64rem] uppercase tracking-[0.14em] transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? "border-[var(--border-accent)] font-semibold text-[var(--btn-primary-fg)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ duration: 0.28, ease: MOTION_PRINCIPLES.easeCinematic }}
                      className="absolute inset-0 -z-0 bg-[var(--btn-primary-bg)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Exhibition Gallery Compositions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: MOTION_PRINCIPLES.easeCinematic }}
            className="mt-10 flex flex-col gap-10 sm:mt-14 lg:gap-14"
          >
            {visibleProjects.map((project) => {
              if (project.layoutVariant === "suite-switcher" && project.modules) {
                return (
                  <MilkoSysSuiteExhibition
                    key={project.id}
                    project={project}
                    onInspect={() => setSelectedProjectId(project.id)}
                  />
                );
              }

              return (
                <EditorialProjectExhibition
                  key={project.id}
                  project={project}
                  onInspect={() => setSelectedProjectId(project.id)}
                />
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Expand / Collapse All 14 Works Pagination Bar */}
        {canPaginateAll && (
          <div className="mt-10 flex justify-center sm:mt-12">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              data-cursor="button"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-6 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)] shadow-[var(--shadow-surface)] transition-all hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-fg)] cursor-pointer"
            >
              <span>
                {showAll
                  ? "Show First 06 Featured Works"
                  : `Show All ${filteredProjects.length} Projects (+${filteredProjects.length - 6} More)`}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Exhibition Archive Footer CTA */}
        <div className="surface-glass mt-14 flex flex-col items-start justify-between gap-5 rounded-3xl p-6 sm:mt-16 sm:flex-row sm:items-center sm:p-8">
          <div>
            <span className="font-mono-tech text-[0.64rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
              SOURCE REPOSITORIES
            </span>
            <h3 className="font-display mt-1 text-lg font-bold text-[var(--ink-primary)] sm:text-xl">
              Explore Additional Codebases on GitHub
            </h3>
          </div>
          <CinematicButton
            variant="primary-volt"
            href={BRAND_IDENTITY.github}
            target="_blank"
            rel="noopener noreferrer"
            ariaLabel="Open Sudhanshu Shekhar GitHub Profile"
          >
            <Github className="h-4 w-4" />
            <span>github.com/sudhanshu368</span>
            <ArrowUpRight className="h-4 w-4" />
          </CinematicButton>
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onNavigate={handleModalNavigate}
      />
    </section>
  );
}

function EditorialProjectExhibition({
  project,
  onInspect,
}: {
  project: FeaturedProject;
  onInspect: () => void;
}) {
  const imageFirstOnDesktop = project.layoutVariant === "editorial-left";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.7, ease: MOTION_PRINCIPLES.easeCinematic }}
      onPointerMove={updatePointerCssVars}
      className="surface-glass spotlight-surface group relative overflow-hidden rounded-3xl p-5 sm:p-7 lg:p-10"
    >
      {/* Dynamic Hover Spotlight Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-55 blur-[100px] transition-opacity duration-500 group-hover:opacity-95"
        style={{
          background:
            "radial-gradient(circle, var(--beam-primary) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Visual Preview / Device Stage */}
        <div
          className={`lg:col-span-7 ${
            imageFirstOnDesktop ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <ProjectVisualFrame project={project} onInspect={onInspect} />
        </div>

        {/* Editorial Typography & Verified Metadata */}
        <div
          className={`flex flex-col items-start lg:col-span-5 ${
            imageFirstOnDesktop ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-tech rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)]">
              {project.index} {"//"} {project.year}
            </span>
            <span className="font-mono-tech rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[0.58rem] uppercase tracking-[0.14em] text-[var(--ink-primary)]">
              {project.projectType}
            </span>
            <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              {project.status}
            </span>
          </div>

          <h3 className="font-display mt-3.5 text-[clamp(1.5rem,2.4vw,2.4rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-[var(--ink-primary)]">
            {project.name}
          </h3>

          <p className="mt-1 text-sm font-semibold text-[var(--accent-ink)]">
            {project.subtitle}
          </p>

          <p className="mt-3 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
            {project.shortDescription}
          </p>

          {/* Actual Contribution Callout */}
          <div className="mt-4 w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-3.5">
            <span className="font-mono-tech text-[0.58rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
              ROLE &amp; CONTRIBUTION
            </span>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {project.contribution}
            </p>
          </div>

          {/* Key Features */}
          <ul className="mt-4 grid w-full grid-cols-1 gap-1.5">
            {project.features.slice(0, 3).map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2 text-xs text-[var(--ink-primary)]"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          {/* Tech Stack Pills */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-tech text-[0.62rem] text-[var(--ink-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-6 flex w-full flex-wrap items-center gap-2.5">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-5 py-2.5 text-xs font-semibold tracking-[0.04em] text-[var(--btn-primary-fg)] shadow-[var(--glow-accent)] transition-transform duration-200 hover:scale-[1.03]"
            >
              <span>Open Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={onInspect}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)] cursor-pointer"
            >
              <span>Quick Preview</span>
            </button>

            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)]"
              >
                {link.kind === "github" ? (
                  <Github className="h-3.5 w-3.5" />
                ) : (
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                )}
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectVisualFrame({
  project,
  onInspect,
}: {
  project: FeaturedProject;
  onInspect: () => void;
}) {
  return (
    <ParallaxDepthLayer offset={10}>
      <DepthTiltCard maxTilt={4.5} cursorMode="inspect">
        <motion.button
          type="button"
          whileTap={{ scale: 0.985 }}
          onClick={onInspect}
          aria-label={`Inspect ${project.name} preview`}
          className="group/frame relative block w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-left shadow-[var(--shadow-surface)] transition-all duration-300 hover:border-[var(--border-accent)] cursor-pointer"
        >
      {/* Architectural Device / Window Header */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
        </div>
        <span className="font-mono-tech truncate text-[0.6rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
          {project.isConceptVisual ? `CONCEPT VISUAL · ${project.platform}` : project.platform}
        </span>
      </div>

      {/* Image Container */}
      <div
        className={`relative flex w-full items-center justify-center overflow-hidden p-4 sm:p-6 ${
          project.imageStyle === "emblem"
            ? "bg-[image:var(--bg-emblem-stage)]"
            : "bg-[var(--bg-media-stage)]"
        }`}
      >
        {project.imageStyle === "terminal" && (
          <div className="mb-2 hidden items-center gap-1.5 font-mono-tech text-[0.62rem] text-[var(--accent-ink)] sm:absolute sm:left-4 sm:top-3 sm:flex">
            <Terminal className="h-3 w-3" />
            <span>CLI // NO GUI</span>
          </div>
        )}

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={withBasePath(project.image)}
          alt={`${project.name} screenshot`}
          loading="lazy"
          decoding="async"
          className={`transition-transform duration-500 ease-out group-hover/frame:scale-[1.03] ${
            project.imageStyle === "emblem"
              ? "h-56 w-56 rounded-full object-contain shadow-xl sm:h-64 sm:w-64"
              : "max-h-[320px] w-full rounded-xl object-contain"
          }`}
        />
      </div>
        </motion.button>
      </DepthTiltCard>
    </ParallaxDepthLayer>
  );
}

function MilkoSysSuiteExhibition({
  project,
  onInspect,
}: {
  project: FeaturedProject;
  onInspect: () => void;
}) {
  const modules = project.modules ?? [];
  const [activeIdx, setActiveIdx] = useState(0);
  const activeModule = modules[activeIdx] ?? modules[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.7, ease: MOTION_PRINCIPLES.easeCinematic }}
      onPointerMove={updatePointerCssVars}
      className="surface-glass spotlight-surface relative overflow-hidden rounded-3xl p-5 sm:p-7 lg:p-10"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-tech rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)]">
              {project.index} {"//"} 3-APP ECOSYSTEM
            </span>
            <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              {project.year} · {project.status}
            </span>
          </div>
          <h3 className="font-display mt-3 text-[clamp(1.5rem,2.4vw,2.4rem)] font-extrabold leading-tight tracking-[-0.02em] text-[var(--ink-primary)]">
            {project.name}
          </h3>
          <p className="mt-1 text-sm font-semibold text-[var(--accent-ink)]">
            {project.subtitle}
          </p>
        </div>

        {/* Interactive 3-Module App Switcher */}
        <div
          role="tablist"
          aria-label="MilkoSys suite applications"
          className="flex flex-wrap gap-2"
        >
          {modules.map((mod, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIdx(idx)}
                className={`min-h-[40px] rounded-full border px-3.5 py-1.5 font-mono-tech text-[0.64rem] uppercase tracking-[0.14em] transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "border-[var(--border-accent)] bg-[var(--btn-primary-bg)] font-semibold text-[var(--btn-primary-fg)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {mod.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left: Live Switching Module Visual */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3 sm:p-4">
            <div className="flex items-center justify-between gap-2 pb-3">
              <span className="font-mono-tech inline-flex items-center gap-1.5 text-[0.62rem] uppercase tracking-[0.16em] text-[var(--accent-ink)]">
                <MonitorSmartphone className="h-3.5 w-3.5" />
                {activeModule.label}
              </span>
              <span className="font-mono-tech text-[0.58rem] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                KOTLIN · FIREBASE · ANDROID
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-center rounded-xl bg-[var(--bg-media-stage)] p-3"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath(activeModule.image)}
                  alt={`${project.name} - ${activeModule.label}`}
                  loading="lazy"
                  decoding="async"
                  className="max-h-[300px] w-auto max-w-full rounded-xl object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Active Module Story + Suite Details */}
        <div className="flex flex-col items-start lg:col-span-6">
          <div className="inline-flex items-center gap-1.5 font-mono-tech text-[0.62rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
            <Layers className="h-3.5 w-3.5" />
            <span>ACTIVE MODULE // {activeModule.label.toUpperCase()}</span>
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-primary)] sm:text-base">
            {activeModule.summary}
          </p>

          <p className="mt-3 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
            {project.contribution}
          </p>

          <ul className="mt-4 grid w-full grid-cols-1 gap-1.5">
            {project.features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2 text-xs text-[var(--ink-primary)]"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-tech text-[0.62rem] text-[var(--ink-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-5 py-2.5 text-xs font-semibold tracking-[0.04em] text-[var(--btn-primary-fg)] shadow-[var(--glow-accent)] transition-transform duration-200 hover:scale-[1.03]"
            >
              <span>Open Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={onInspect}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)] cursor-pointer"
            >
              <span>Quick Preview</span>
            </button>

            <a
              href={activeModule.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>{activeModule.label} Repo</span>
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
