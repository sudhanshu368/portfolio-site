"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { MOTION_PRINCIPLES } from "@/lib/design-system";
import { TECHNICAL_INSIGHTS } from "@/lib/insights-data";
import { KineticText } from "@/components/typography/KineticText";

export function InsightsExperience() {
  const categories = ["All", ...Array.from(new Set(TECHNICAL_INSIGHTS.map((i) => i.category)))];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered =
    selectedCategory === "All"
      ? TECHNICAL_INSIGHTS
      : TECHNICAL_INSIGHTS.filter((i) => i.category === selectedCategory);

  return (
    <div className="relative z-10 pb-20 pt-28 sm:pt-32 lg:pt-36">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]"
        >
          <Link href="/" className="transition-colors hover:text-[var(--ink-primary)]">
            Home
          </Link>
          <span>/</span>
          <span className="font-mono-tech uppercase tracking-[0.14em] text-[var(--accent-ink)]">
            Technical Insights
          </span>
        </nav>

        <div className="max-w-4xl">
          <span className="light-sweep-container inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 backdrop-blur-md">
            <BookOpen className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
            <span className="font-mono-tech text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--accent-ink)]">
              ARCHITECTURE NOTES &amp; ENGINEERING GUIDES
            </span>
          </span>

          <div className="mt-5 w-full [container-type:inline-size]">
            <KineticText
              as="h1"
              text="TECHNICAL INSIGHTS & SOFTWARE ARCHITECTURE."
              mode="words"
              triggerOnView={false}
              chromeGradient
              className="font-display text-[clamp(1.4rem,6.2cqw,4.1rem)] font-extrabold leading-[1.05] tracking-[-0.025em]"
            />
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            Practical notes on ERP systems, Flutter vs React Native trade-offs, PostgreSQL data
            modeling, Next.js technical SEO, and shipping dependable software products.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border px-4 py-2 font-mono-tech text-[0.68rem] uppercase tracking-[0.14em] transition-all cursor-pointer ${
                  active
                    ? "border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--ink-primary)] shadow-[var(--glow-accent)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-accent)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((article, idx) => (
            <motion.article
              key={article.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: MOTION_PRINCIPLES.easeCinematic,
              }}
              className="surface-glass group flex flex-col justify-between rounded-3xl p-6 sm:p-8 transition-colors hover:border-[var(--border-accent)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                    {article.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono-tech text-[0.62rem] text-[var(--ink-muted)]">
                    <Clock className="h-3 w-3" />
                    <span>{article.readingTime}</span>
                  </span>
                </div>

                <h2 className="font-display mt-3 text-xl font-bold leading-snug text-[var(--ink-primary)] sm:text-2xl">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="transition-colors group-hover:text-[var(--accent-ink)]"
                  >
                    {article.title}
                  </Link>
                </h2>

                <p className="mt-3 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                  {article.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                <span className="font-mono-tech text-[0.62rem] text-[var(--ink-muted)]">
                  Published {article.publishedAt}
                </span>
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-ink)]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
