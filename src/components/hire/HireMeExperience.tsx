"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Download,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { BRAND_IDENTITY } from "@/lib/design-system";
import { SERVICE_OFFERINGS } from "@/lib/services-data";
import { FEATURED_PROJECTS } from "@/lib/projects-data";
import { withBasePath } from "@/lib/assets";
import { trackPortfolioEvent } from "@/lib/analytics";
import { KineticText } from "@/components/typography/KineticText";
import { ContactSection } from "@/components/contact/ContactSection";

const ENGAGEMENT_STAGES = [
  {
    step: "01",
    title: "Discovery",
    detail: "Clarifying business goals, target users, core problems, and realistic feature priorities.",
  },
  {
    step: "02",
    title: "Architecture & Scope",
    detail: "Selecting stack layers, modeling PostgreSQL/Firebase data entities, and mapping deliverables.",
  },
  {
    step: "03",
    title: "Design & UI Planning",
    detail: "Structuring responsive layouts, accessible navigation flows, and theme-consistent components.",
  },
  {
    step: "04",
    title: "Development",
    detail: "Engineering modular TypeScript, Next.js, Flutter, Node.js, or ERP workflows with clean code.",
  },
  {
    step: "05",
    title: "Testing",
    detail: "Verifying validation rules, responsive viewports (320px–1920px), API resilience, and strict builds.",
  },
  {
    step: "06",
    title: "Deployment",
    detail: "Configuring production hosting on Vercel, Render, Docker, or Linux VPS with domain SSL.",
  },
  {
    step: "07",
    title: "Handover",
    detail: "Organizing source repositories, environment documentation, and operational walkthroughs.",
  },
  {
    step: "08",
    title: "Ongoing Maintenance",
    detail: "Supporting future feature iterations, performance refinements, and reliability updates.",
  },
] as const;

export function HireMeExperience() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const currentStage = ENGAGEMENT_STAGES[activeStageIdx];
  const highlightedProjects = FEATURED_PROJECTS.slice(0, 6);

  return (
    <div className="relative z-10 pb-8 pt-28 sm:pt-32 lg:pt-36">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]"
        >
          <Link href="/" className="transition-colors hover:text-[var(--ink-primary)]">
            Home
          </Link>
          <span>/</span>
          <span className="font-mono-tech uppercase tracking-[0.14em] text-[var(--accent-ink)]">
            Hire Sudhanshu Shekhar
          </span>
        </nav>

        {/* Hero Panel */}
        <div className="surface-glass rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="light-sweep-container inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                <span className="font-mono-tech text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                  FREELANCE PROJECTS &amp; SOFTWARE ENGINEERING ROLES
                </span>
              </span>

              <div className="mt-5 w-full [container-type:inline-size]">
                <KineticText
                  as="h1"
                  text="HIRE SUDHANSHU SHEKHAR — SOFTWARE ENGINEER."
                  mode="words"
                  triggerOnView={false}
                  chromeGradient
                  className="font-display text-[clamp(1.32rem,6.4cqw,3.85rem)] font-extrabold leading-[1.06] tracking-[-0.025em]"
                />
              </div>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                Available for freelance software development, startup MVP engineering, custom business
                software, ERP/CRM systems, and full-time Software Engineer opportunities across{" "}
                <strong className="font-semibold text-[var(--ink-primary)]">
                  Bengaluru, Karnataka, Bihar, and India-wide remote collaborations
                </strong>
                .
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  onClick={() =>
                    trackPortfolioEvent("hire_me_click", { source: "hire_me_hero_cta" })
                  }
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--btn-primary-fg)] shadow-[var(--glow-accent)] transition-transform hover:scale-[1.02]"
                >
                  <span>Start Project Enquiry</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={withBasePath(BRAND_IDENTITY.resumePath)}
                  download="Sudhanshu_Shekhar_Resume.pdf"
                  onClick={() => trackPortfolioEvent("resume_download", { source: "hire_me_hero" })}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)]"
                >
                  <Download className="h-4 w-4 text-[var(--accent-ink)]" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            {/* Verified Identity Snapshot */}
            <div className="rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 lg:col-span-4">
              <p className="font-mono-tech text-[0.62rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                VERIFIED PROFILE
              </p>
              <dl className="mt-4 space-y-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ink)]" />
                  <div>
                    <dt className="font-mono-tech text-[0.6rem] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      Base &amp; Background
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--ink-primary)]">
                      {BRAND_IDENTITY.locationFull} · From {BRAND_IDENTITY.homeRegion}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ink)]" />
                  <div>
                    <dt className="font-mono-tech text-[0.6rem] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      Education
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--ink-primary)]">
                      {BRAND_IDENTITY.education} · {BRAND_IDENTITY.college}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ink)]" />
                  <div>
                    <dt className="font-mono-tech text-[0.6rem] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      Exposure
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--ink-primary)]">
                      30+ Software Projects, Applications &amp; Products
                    </dd>
                  </div>
                </div>
                <div className="border-t border-[var(--border-subtle)] pt-3 space-y-2">
                  <a
                    href={`mailto:${BRAND_IDENTITY.email}`}
                    onClick={() => trackPortfolioEvent("email_link_click")}
                    className="flex items-center gap-2 text-[var(--ink-primary)] hover:text-[var(--accent-ink)]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                    <span className="truncate">{BRAND_IDENTITY.email}</span>
                  </a>
                  <a
                    href={BRAND_IDENTITY.phoneHref}
                    onClick={() => trackPortfolioEvent("phone_link_click")}
                    className="flex items-center gap-2 text-[var(--ink-primary)] hover:text-[var(--accent-ink)]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                    <span>{BRAND_IDENTITY.phone}</span>
                  </a>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* 8-Stage Client Engagement Process */}
        <section className="mt-14">
          <p className="font-mono-tech text-[0.65rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
            HOW COLLABORATION WORKS
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
            Client Collaboration Process (Idea to Maintenance)
          </h2>

          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
            {ENGAGEMENT_STAGES.map((stage, idx) => {
              const active = idx === activeStageIdx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStageIdx(idx)}
                  className={`rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                    active
                      ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--glow-accent)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--border-accent)]"
                  }`}
                >
                  <span className="font-mono-tech text-[0.62rem] font-semibold text-[var(--accent-ink)]">
                    {stage.step}
                  </span>
                  <span className="font-display mt-1 block text-xs font-bold text-[var(--ink-primary)]">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="surface-glass mt-4 rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-3 py-1 font-mono-tech text-xs font-semibold text-[var(--accent-ink)]">
                STAGE {currentStage.step}
              </span>
              <h3 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                {currentStage.title}
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {currentStage.detail}
            </p>
          </div>
        </section>

        {/* Core Services Quick Grid */}
        <section className="mt-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech text-[0.65rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                SERVICE AREAS
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
                Software Services Offered
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-ink)]"
            >
              <span>Browse All 12 Services</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_OFFERINGS.slice(0, 6).map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="surface-glass group rounded-2xl p-5 transition-colors hover:border-[var(--border-accent)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-ink)]">
                    {service.title}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--accent-ink)]" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {service.heroSummary}
                </p>
                <div className="mt-3 flex items-center gap-1.5 font-mono-tech text-[0.62rem] text-[var(--accent-ink)]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{service.technologies.slice(0, 3).join(" · ")}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Verified Case Studies Preview */}
        <section className="mt-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech text-[0.65rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                EVIDENCE &amp; ARCHITECTURE
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
                Selected Verified Case Studies
              </h2>
            </div>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-ink)]"
            >
              <span>View Full Exhibition</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {highlightedProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="surface-glass group flex flex-col overflow-hidden rounded-3xl transition-colors hover:border-[var(--border-accent)]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                  <Image
                    src={withBasePath(project.image)}
                    alt={`${project.name} — ${project.categoryLabel}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <p className="font-mono-tech text-[0.6rem] uppercase tracking-[0.16em] text-[var(--accent-ink)]">
                    {project.categoryLabel}
                  </p>
                  <h3 className="font-display mt-1 text-lg font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-ink)]">
                    {project.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Integrated Resend Contact Form */}
      <div className="mt-10">
        <ContactSection
          defaultCategory="Software Consultation"
          eyebrow="HIRE ME OR REQUEST A QUOTE"
          headingText="SEND YOUR PROJECT OR HIRING ENQUIRY."
        />
      </div>
    </div>
  );
}
