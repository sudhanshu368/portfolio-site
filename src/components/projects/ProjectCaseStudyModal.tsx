"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  MonitorSmartphone,
  X,
} from "lucide-react";
import type { FeaturedProject } from "@/lib/projects-data";
import { MOTION_PRINCIPLES } from "@/lib/design-system";
import { withBasePath } from "@/lib/assets";

interface ProjectCaseStudyModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
  onNavigate: (direction: "prev" | "next") => void;
}

export function ProjectCaseStudyModal({
  project,
  onClose,
  onNavigate,
}: ProjectCaseStudyModalProps) {
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setActiveModuleIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNavigate("prev");
      if (e.key === "ArrowRight") onNavigate("next");
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, onNavigate, project]);

  if (!mounted) return null;

  const activeModule = project?.modules?.[activeModuleIdx];
  const displayImage = activeModule?.image ?? project?.image ?? "";

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} Case Study`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--bg-modal-backdrop)] p-3 backdrop-blur-xl sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: MOTION_PRINCIPLES.easeCinematic }}
            onClick={(e) => e.stopPropagation()}
            className="surface-glass relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[var(--border-strong)] p-5 sm:p-8"
          >
            {/* Modal Top Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div className="min-w-0">
                <span className="font-mono-tech text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                  CASE STUDY {project.index} {"//"} {project.categoryLabel}
                </span>
                <h3 className="font-display mt-1.5 text-2xl font-extrabold tracking-[-0.02em] text-[var(--ink-primary)] sm:text-3xl">
                  {project.name}
                </h3>
                <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Visual Showcase Preview */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                <span className="font-mono-tech inline-flex items-center gap-1.5 text-[0.62rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  <MonitorSmartphone className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                  {project.platform}
                </span>
                <span className="font-mono-tech rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[0.6rem] uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                  {project.status} · {project.year}
                </span>
              </div>

              <div className="relative flex max-h-[340px] w-full items-center justify-center overflow-hidden rounded-xl bg-[var(--bg-media-stage)] p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath(displayImage)}
                  alt={`${project.name} visual preview`}
                  className="max-h-[316px] w-auto max-w-full rounded-lg object-contain"
                />
              </div>

              {project.modules && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.modules.map((mod, idx) => (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => setActiveModuleIdx(idx)}
                      className={`rounded-full border px-3 py-1.5 font-mono-tech text-[0.62rem] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                        idx === activeModuleIdx
                          ? "border-[var(--border-accent)] bg-[var(--btn-primary-bg)] font-semibold text-[var(--btn-primary-fg)]"
                          : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {mod.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Verified Details Grid */}
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-4">
                <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                  OVERVIEW
                </span>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                  {activeModule?.summary ?? project.shortDescription}
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-4">
                <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                  MY CONTRIBUTION
                </span>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                  {project.contribution}
                </p>
              </div>
            </div>

            {/* Verified Features */}
            <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-4 sm:p-5">
              <div className="flex items-center gap-2">
                <Layers className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                  IMPLEMENTED FEATURES
                </span>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {project.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-2 text-xs text-[var(--ink-primary)] sm:text-[0.84rem]"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack & Live Links */}
            <div className="mt-5 flex flex-col justify-between gap-4 border-t border-[var(--border-subtle)] pt-5 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1 font-mono-tech text-[0.64rem] text-[var(--ink-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-transform hover:scale-[1.03] ${
                      link.kind === "playstore"
                        ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] shadow-[var(--glow-accent)]"
                        : "border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--border-accent)]"
                    }`}
                  >
                    {link.kind === "github" ? (
                      <Github className="h-3.5 w-3.5" />
                    ) : (
                      <ExternalLink className="h-3.5 w-3.5" />
                    )}
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>

            {/* Case Study Modal Footer Prev/Next */}
            <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
              <button
                type="button"
                onClick={() => onNavigate("prev")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3.5 py-1.5 font-mono-tech text-[0.64rem] uppercase tracking-[0.14em] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Previous Work</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate("next")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3.5 py-1.5 font-mono-tech text-[0.64rem] uppercase tracking-[0.14em] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <span>Next Work</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
