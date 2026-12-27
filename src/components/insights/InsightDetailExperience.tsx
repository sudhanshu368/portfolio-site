"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock, Send } from "lucide-react";
import { BRAND_IDENTITY } from "@/lib/design-system";
import type { TechnicalInsight } from "@/lib/insights-data";
import { SERVICE_OFFERINGS } from "@/lib/services-data";
import { FEATURED_PROJECTS } from "@/lib/projects-data";
import { KineticText } from "@/components/typography/KineticText";

interface InsightDetailExperienceProps {
  article: TechnicalInsight;
}

export function InsightDetailExperience({ article }: InsightDetailExperienceProps) {
  const relatedServices = SERVICE_OFFERINGS.filter((s) =>
    article.relatedServiceSlugs.includes(s.slug)
  );
  const relatedProjects = FEATURED_PROJECTS.filter((p) =>
    article.relatedProjectSlugs.includes(p.slug)
  );

  return (
    <article className="relative z-10 pb-20 pt-28 sm:pt-32 lg:pt-36">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]"
        >
          <Link href="/" className="transition-colors hover:text-[var(--ink-primary)]">
            Home
          </Link>
          <span>/</span>
          <Link href="/insights" className="transition-colors hover:text-[var(--ink-primary)]">
            Insights
          </Link>
          <span>/</span>
          <span className="truncate font-mono-tech uppercase tracking-[0.12em] text-[var(--accent-ink)]">
            {article.category}
          </span>
        </nav>

        <header className="surface-glass rounded-3xl p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-1.5 font-mono-tech uppercase tracking-[0.16em] text-[var(--accent-ink)]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>{article.category}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono-tech">
              <Clock className="h-3.5 w-3.5" />
              <span>{article.readingTime}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono-tech">
              <Calendar className="h-3.5 w-3.5" />
              <span>{article.publishedAt}</span>
            </span>
          </div>

          <div className="mt-5 w-full [container-type:inline-size]">
            <KineticText
              as="h1"
              text={article.title}
              mode="words"
              triggerOnView={false}
              chromeGradient
              className="font-display text-[clamp(1.38rem,5.6cqw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.02em]"
            />
          </div>

          <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
            {article.summary}
          </p>

          <p className="mt-4 border-t border-[var(--border-subtle)] pt-4 font-mono-tech text-[0.65rem] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Written by {BRAND_IDENTITY.name} · {BRAND_IDENTITY.title} ({BRAND_IDENTITY.location})
          </p>
        </header>

        <div className="mt-8 space-y-6">
          {article.sections.map((section) => (
            <section key={section.heading} className="surface-glass rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                  {section.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm text-[var(--ink-primary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Related Services & Projects */}
        {(relatedServices.length > 0 || relatedProjects.length > 0) && (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {relatedServices.length > 0 && (
              <div className="surface-glass rounded-3xl p-6">
                <p className="font-mono-tech text-[0.62rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                  RELATED SERVICES
                </p>
                <div className="mt-4 space-y-2.5">
                  {relatedServices.map((srv) => (
                    <Link
                      key={srv.slug}
                      href={`/services/${srv.slug}`}
                      className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)]"
                    >
                      <span>{srv.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {relatedProjects.length > 0 && (
              <div className="surface-glass rounded-3xl p-6">
                <p className="font-mono-tech text-[0.62rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                  RELATED CASE STUDIES
                </p>
                <div className="mt-4 space-y-2.5">
                  {relatedProjects.map((proj) => (
                    <Link
                      key={proj.slug}
                      href={`/projects/${proj.slug}`}
                      className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)]"
                    >
                      <span>{proj.name}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <footer className="surface-glass mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Want to discuss an architecture or software build?
            </p>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              Connect directly with {BRAND_IDENTITY.name} for consulting or project delivery.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/hire-me#contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--btn-primary-fg)] shadow-[var(--glow-accent)]"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Enquire Now</span>
            </Link>
            <Link
              href="/insights"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Insights</span>
            </Link>
          </div>
        </footer>
      </div>
    </article>
  );
}
