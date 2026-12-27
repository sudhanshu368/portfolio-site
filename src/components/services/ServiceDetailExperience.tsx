"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Code2,
  HelpCircle,
  Layers,
  Send,
} from "lucide-react";
import { BRAND_IDENTITY, MOTION_PRINCIPLES } from "@/lib/design-system";
import type { ServiceOffering } from "@/lib/services-data";
import { SERVICE_OFFERINGS } from "@/lib/services-data";
import { FEATURED_PROJECTS } from "@/lib/projects-data";
import { TECHNICAL_INSIGHTS } from "@/lib/insights-data";
import { withBasePath } from "@/lib/assets";
import { trackPortfolioEvent } from "@/lib/analytics";
import { KineticText } from "@/components/typography/KineticText";

interface ServiceDetailExperienceProps {
  service: ServiceOffering;
}

export function ServiceDetailExperience({ service }: ServiceDetailExperienceProps) {
  const relatedProjects = FEATURED_PROJECTS.filter((project) =>
    service.relatedProjectSlugs.includes(project.slug)
  );
  const relatedInsights = TECHNICAL_INSIGHTS.filter((article) =>
    service.relatedInsightSlugs.includes(article.slug)
  );
  const otherServices = SERVICE_OFFERINGS.filter((s) => s.slug !== service.slug).slice(0, 4);
  const prefillHref = `/hire-me?service=${encodeURIComponent(service.enquiryCategory)}#contact`;

  return (
    <div className="relative z-10 pb-20 pt-28 sm:pt-32 lg:pt-36">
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
          <Link href="/services" className="transition-colors hover:text-[var(--ink-primary)]">
            Services
          </Link>
          <span>/</span>
          <span className="font-mono-tech uppercase tracking-[0.12em] text-[var(--accent-ink)]">
            {service.shortTitle}
          </span>
        </nav>

        {/* Hero Block */}
        <div className="surface-glass rounded-3xl p-6 sm:p-10 lg:p-12">
          <span className="light-sweep-container inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5">
            <Code2 className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
            <span className="font-mono-tech text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent-ink)]">
              {service.eyebrow}
            </span>
          </span>

          <div className="mt-5 w-full [container-type:inline-size]">
            <KineticText
              as="h1"
              text={service.title}
              mode="words"
              triggerOnView={false}
              chromeGradient
              className="font-display text-[clamp(1.4rem,6.2cqw,4rem)] font-extrabold leading-[1.05] tracking-[-0.025em]"
            />
          </div>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[var(--ink-primary)] sm:text-lg">
            {service.heroSummary}
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)]">
            {service.overview}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={prefillHref}
              onClick={() =>
                trackPortfolioEvent("service_cta_click", {
                  service: service.slug,
                  target: "hire-me-prefill",
                })
              }
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--btn-primary-fg)] shadow-[var(--glow-accent)] transition-transform hover:scale-[1.02]"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Request This Service</span>
            </Link>

            <Link
              href={`/?service=${encodeURIComponent(service.enquiryCategory)}#contact`}
              onClick={() =>
                trackPortfolioEvent("service_cta_click", {
                  service: service.slug,
                  target: "home-contact",
                })
              }
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)]"
            >
              <span>Quick Contact Form</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Who It Is For + Capabilities */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="surface-glass rounded-3xl p-6 sm:p-8 lg:col-span-5">
            <p className="font-mono-tech text-[0.65rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
              TARGET FIT
            </p>
            <h2 className="font-display mt-2 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
              Who This Service Helps
            </h2>
            <ul className="mt-5 space-y-3">
              {service.idealFor.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ink)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-glass rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <p className="font-mono-tech text-[0.65rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
              ENGINEERING SCOPE
            </p>
            <h2 className="font-display mt-2 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
              Core Engineering Capabilities
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {service.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-sm"
                >
                  {cap}
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
              <p className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                PRIMARY STACK &amp; TOOLS
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-mono-tech text-xs text-[var(--ink-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Key Deliverables */}
        <section className="mt-8">
          <div className="mb-4">
            <p className="font-mono-tech text-[0.65rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
              TANGIBLE OUTPUTS
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[var(--ink-primary)]">
              What You Receive
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {service.deliverables.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: MOTION_PRINCIPLES.easeCinematic,
                }}
                className="surface-glass rounded-3xl p-6"
              >
                <span className="font-mono-tech text-xs font-semibold text-[var(--accent-ink)]">
                  0{idx + 1}
                </span>
                <h3 className="font-display mt-2 text-lg font-bold text-[var(--ink-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Verified Related Projects */}
        {relatedProjects.length > 0 && (
          <section className="mt-14">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono-tech text-[0.65rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                  VERIFIED PORTFOLIO EXPERIENCE
                </p>
                <h2 className="font-display mt-1 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
                  Relevant Projects &amp; Case Studies
                </h2>
              </div>
              <Link
                href="/#projects"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-ink)]"
              >
                <span>All Projects</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="surface-glass group flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:border-[var(--border-accent)]"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                    <Image
                      src={withBasePath(project.image)}
                      alt={`${project.name} — ${project.categoryLabel}`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="font-mono-tech text-[0.6rem] uppercase tracking-[0.16em] text-[var(--accent-ink)]">
                        {project.categoryLabel}
                      </p>
                      <h3 className="font-display mt-1.5 text-lg font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-ink)]">
                        {project.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {project.shortDescription}
                      </p>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)]">
                      <span>Inspect Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* FAQs + Related Insights */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="surface-glass rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[0.65rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h2 className="font-display mt-2 text-2xl font-bold text-[var(--ink-primary)]">
              Common Engagement Questions
            </h2>
            <div className="mt-6 space-y-4">
              {service.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5"
                >
                  <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            {relatedInsights.length > 0 && (
              <div className="surface-glass rounded-3xl p-6 sm:p-8">
                <div className="inline-flex items-center gap-2 font-mono-tech text-[0.65rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>TECHNICAL INSIGHTS</span>
                </div>
                <h2 className="font-display mt-2 text-xl font-bold text-[var(--ink-primary)]">
                  Recommended Engineering Reads
                </h2>
                <div className="mt-4 space-y-3">
                  {relatedInsights.map((article) => (
                    <Link
                      key={article.slug}
                      href={`/insights/${article.slug}`}
                      className="block rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 transition-colors hover:border-[var(--border-accent)]"
                    >
                      <p className="font-mono-tech text-[0.6rem] uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                        {article.category} · {article.readingTime}
                      </p>
                      <p className="font-display mt-1 text-sm font-bold text-[var(--ink-primary)]">
                        {article.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="surface-glass rounded-3xl p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 font-mono-tech text-[0.65rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                <Layers className="h-3.5 w-3.5" />
                <span>EXPLORE MORE CAPABILITIES</span>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-2">
                {otherServices.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/services/${other.slug}`}
                    className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)]"
                  >
                    <span>{other.shortTitle}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA & Back Link */}
        <div className="surface-glass mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-mono-tech text-[0.65rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
              READY TO START · {BRAND_IDENTITY.locationFull}
            </p>
            <h2 className="font-display mt-1.5 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
              Planning a {service.shortTitle} Build?
            </h2>
            <p className="mt-1.5 text-xs text-[var(--ink-secondary)] sm:text-sm">
              Share your goals or technical questions to receive an engineering-focused response.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={prefillHref}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--btn-primary-fg)] shadow-[var(--glow-accent)]"
            >
              <span>Start Enquiry</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-primary)]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Services</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
