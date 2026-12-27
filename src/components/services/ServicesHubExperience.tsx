"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Code2,
  Layers,
  MapPin,
} from "lucide-react";
import { BRAND_IDENTITY, MOTION_PRINCIPLES } from "@/lib/design-system";
import { SERVICE_OFFERINGS } from "@/lib/services-data";
import { TECHNICAL_INSIGHTS } from "@/lib/insights-data";
import { trackPortfolioEvent } from "@/lib/analytics";
import { KineticText } from "@/components/typography/KineticText";

const SERVICE_GROUPS = [
  { id: "all", label: "All Services", filter: () => true },
  {
    id: "apps",
    label: "Mobile & Games",
    filter: (slug: string) =>
      ["mobile-app-development", "flutter-app-development", "game-development"].includes(slug),
  },
  {
    id: "web",
    label: "Web & E-Commerce",
    filter: (slug: string) =>
      ["web-development", "web-application-development", "ecommerce-development"].includes(slug),
  },
  {
    id: "enterprise",
    label: "ERP, CRM & Custom",
    filter: (slug: string) =>
      [
        "custom-software-development",
        "erp-software-development",
        "crm-software-development",
        "business-management-software",
      ].includes(slug),
  },
  {
    id: "advisory",
    label: "AI & Consulting",
    filter: (slug: string) => ["ai-automation", "software-consulting"].includes(slug),
  },
] as const;

export function ServicesHubExperience() {
  const [activeGroup, setActiveGroup] = useState<string>("all");
  const currentFilter =
    SERVICE_GROUPS.find((g) => g.id === activeGroup)?.filter ?? SERVICE_GROUPS[0].filter;
  const visibleServices = SERVICE_OFFERINGS.filter((s) => currentFilter(s.slug));

  return (
    <div className="relative z-10 pb-20 pt-28 sm:pt-32 lg:pt-36">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
          <Link href="/" className="transition-colors hover:text-[var(--ink-primary)]">
            Home
          </Link>
          <span>/</span>
          <span className="font-mono-tech uppercase tracking-[0.14em] text-[var(--accent-ink)]">
            Services
          </span>
        </nav>

        {/* Hero Header */}
        <div className="max-w-4xl">
          <span className="light-sweep-container inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 backdrop-blur-md">
            <Briefcase className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
            <span className="font-mono-tech text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--accent-ink)]">
              SOFTWARE ENGINEERING SERVICES · INDIA &amp; REMOTE
            </span>
          </span>

          <div className="mt-5 w-full [container-type:inline-size]">
            <KineticText
              as="h1"
              text="SOFTWARE ENGINEERING SERVICES FOR STARTUPS & BUSINESSES."
              mode="words"
              triggerOnView={false}
              chromeGradient
              className="font-display text-[clamp(1.4rem,6.4cqw,4.1rem)] font-extrabold leading-[1.05] tracking-[-0.025em]"
            />
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            I am{" "}
            <strong className="font-semibold text-[var(--ink-primary)]">
              {BRAND_IDENTITY.name}
            </strong>
            , a <strong className="font-semibold text-[var(--ink-primary)]">Software Engineer</strong>{" "}
            based in Bengaluru, Karnataka (from Muzaffarpur, Bihar) with experience across{" "}
            <strong className="font-semibold text-[var(--ink-primary)]">
              30+ software projects, applications, and digital products
            </strong>
            . Explore specialized engineering capabilities across mobile applications, web platforms,
            e-commerce, custom ERP/CRM software, AI automation, and interactive games.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/hire-me"
              onClick={() =>
                trackPortfolioEvent("service_cta_click", {
                  source: "services_hub_hero",
                  target: "hire-me",
                })
              }
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--btn-primary-fg)] shadow-[var(--glow-accent)] transition-transform hover:scale-[1.02]"
            >
              <span>Discuss a Project</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/#projects"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)]"
            >
              <span>Explore Case Studies</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-12 flex flex-wrap gap-2">
          {SERVICE_GROUPS.map((group) => {
            const active = activeGroup === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveGroup(group.id)}
                className={`rounded-full border px-4 py-2 font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] transition-all cursor-pointer ${
                  active
                    ? "border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--ink-primary)] shadow-[var(--glow-accent)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {group.label}
              </button>
            );
          })}
        </div>

        {/* 12 Service Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service, idx) => (
            <motion.article
              key={service.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: Math.min(idx * 0.04, 0.28),
                ease: MOTION_PRINCIPLES.easeCinematic,
              }}
              className="surface-glass group flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:border-[var(--border-accent)]"
            >
              <div>
                <p className="font-mono-tech text-[0.62rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                  {service.eyebrow}
                </p>
                <h2 className="font-display mt-2.5 text-xl font-bold leading-snug text-[var(--ink-primary)]">
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors group-hover:text-[var(--accent-ink)]"
                  >
                    {service.title}
                  </Link>
                </h2>
                <p className="mt-3 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                  {service.heroSummary}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-4">
                  {service.capabilities.slice(0, 3).map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2 text-xs text-[var(--ink-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {service.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-tech text-[0.62rem] text-[var(--ink-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-ink)] transition-transform group-hover:translate-x-0.5"
                >
                  <span>Explore Service</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <Link
                  href={`/hire-me?service=${encodeURIComponent(service.enquiryCategory)}#contact`}
                  onClick={() =>
                    trackPortfolioEvent("service_cta_click", {
                      service: service.slug,
                      target: "hire-me-prefill",
                    })
                  }
                  className="font-mono-tech text-[0.64rem] uppercase tracking-[0.14em] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
                >
                  Enquire →
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Regional + Engineering Context */}
        <section className="surface-glass mt-16 rounded-3xl p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 font-mono-tech text-[0.65rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                <MapPin className="h-3.5 w-3.5" />
                <span>BENGALURU · KARNATAKA · BIHAR · PAN-INDIA &amp; REMOTE</span>
              </div>
              <h2 className="font-display mt-3 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
                Need Custom Software, Mobile Apps, ERP or Freelance Engineering Support?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Collaborating seamlessly with startups, small businesses, and distributed engineering
                teams across Bengaluru, Karnataka, Bihar, and wider India. Every engagement focuses
                on clear scoping, maintainable architecture, responsive UI, and reliable deployment.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link
                href="/hire-me"
                onClick={() =>
                  trackPortfolioEvent("hire_me_click", { source: "services_hub_banner" })
                }
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--btn-primary-fg)] shadow-[var(--glow-accent)]"
              >
                <Code2 className="h-4 w-4" />
                <span>Work With Me</span>
              </Link>
              <Link
                href="/insights"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-primary)]"
              >
                <Layers className="h-4 w-4 text-[var(--accent-ink)]" />
                <span>Read Insights ({TECHNICAL_INSIGHTS.length})</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
