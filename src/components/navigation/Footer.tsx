"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUp,
  ArrowUpRight,
  Download,
  Github,
  Mail,
  MapPin,
  Moon,
  Phone,
  Sun,
} from "lucide-react";
import { BRAND_IDENTITY, NAV_ITEMS } from "@/lib/design-system";
import { trackPortfolioEvent } from "@/lib/analytics";
import { withBasePath } from "@/lib/assets";
import { useTheme } from "@/components/theme/ThemeProvider";

export function Footer() {
  const { theme, toggleTheme, mounted } = useTheme();
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const isHomeRoute = pathname === "/";
  const isDark = !mounted || theme === "dark";
  const resumeHref = withBasePath(BRAND_IDENTITY.resumePath);

  const handleLinkClick = (
    item: (typeof NAV_ITEMS)[number],
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();
    if (item.kind === "route") {
      if (item.id === "hire-me") {
        trackPortfolioEvent("hire_me_click", { source: "footer" });
      }
      router.push(item.href);
      return;
    }

    const el = document.getElementById(item.id);
    if ((isHomeRoute || item.id === "contact") && el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    router.push(`/${item.href}`);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 backdrop-blur-md">
      <div className="mx-auto max-w-[var(--container-max)] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="surface-glass rounded-3xl p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Brand Column */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-display text-sm font-extrabold text-[var(--accent-ink)]">
                  {BRAND_IDENTITY.monogram}
                </span>
                <div>
                  <p className="font-display text-base font-bold tracking-[0.06em] text-[var(--ink-primary)] sm:text-lg">
                    {BRAND_IDENTITY.name}
                  </p>
                  <p className="font-mono-tech text-[0.62rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                    {BRAND_IDENTITY.title}
                  </p>
                </div>
              </div>

              <p className="mt-4 max-w-md text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                {BRAND_IDENTITY.supportingTagline}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                  {BRAND_IDENTITY.locationFull} · From {BRAND_IDENTITY.homeRegion}
                </span>
                <span aria-hidden="true">·</span>
                <span>{BRAND_IDENTITY.educationShort}</span>
              </div>
            </div>

            {/* Navigation Matrix */}
            <div className="lg:col-span-4">
              <p className="font-mono-tech text-[0.62rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                PORTFOLIO &amp; SERVICES
              </p>
              <nav aria-label="Footer Navigation" className="mt-3 grid grid-cols-2 gap-2">
                {NAV_ITEMS.map((item) => {
                  const resolvedHref =
                    item.kind === "route"
                      ? item.href
                      : isHomeRoute
                        ? item.href
                        : `/${item.href}`;
                  return (
                    <Link
                      key={item.id}
                      href={resolvedHref}
                      onClick={(e) => handleLinkClick(item, e)}
                      className="inline-flex min-h-[36px] items-center gap-2 rounded-xl px-2 py-1 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--ink-primary)]"
                    >
                      <span className="font-mono-tech text-[0.58rem] text-[var(--accent-ink)]">
                        {item.index}
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Actions & Theme Control */}
            <div className="flex flex-col gap-3 lg:col-span-3">
              <p className="font-mono-tech text-[0.62rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                CONNECT &amp; CONTROLS
              </p>

              <a
                href={`mailto:${BRAND_IDENTITY.email}`}
                onClick={() => trackPortfolioEvent("email_link_click")}
                className="inline-flex min-h-[42px] items-center justify-between gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)]"
              >
                <span className="inline-flex min-w-0 items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" />
                  <span className="truncate">Email Sudhanshu</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
              </a>

              <a
                href={BRAND_IDENTITY.phoneHref}
                onClick={() => trackPortfolioEvent("phone_link_click")}
                className="inline-flex min-h-[42px] items-center justify-between gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)]"
              >
                <span className="inline-flex min-w-0 items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" />
                  <span className="truncate">{BRAND_IDENTITY.phone}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
              </a>

              <a
                href={BRAND_IDENTITY.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-between gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)]"
              >
                <span className="inline-flex items-center gap-2">
                  <Github className="h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" />
                  <span>GitHub Archive</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
              </a>

              <div className="flex items-center gap-2">
                <a
                  href={resumeHref}
                  download="Sudhanshu_Shekhar_Resume.pdf"
                  onClick={() => trackPortfolioEvent("resume_download", { source: "footer" })}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-2xl bg-[var(--btn-primary-bg)] px-3.5 py-2 text-xs font-semibold text-[var(--btn-primary-fg)] transition-transform hover:scale-[1.02]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Resume PDF</span>
                </a>

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
                  className="inline-flex h-[42px] items-center justify-center gap-1.5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)] cursor-pointer"
                >
                  {isDark ? (
                    <Moon className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  ) : (
                    <Sun className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                  )}
                  <span className="font-mono-tech text-[0.62rem] uppercase">
                    {isDark ? "Dark" : "Light"}
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-subtle)] pt-5 sm:flex-row sm:items-center">
            <p className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              {BRAND_IDENTITY.name} — {BRAND_IDENTITY.title} · {BRAND_IDENTITY.mainTagline}
            </p>

            <div className="flex items-center gap-3">
              {!isHomeRoute && (
                <Link
                  href="/"
                  className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[var(--accent-ink)] hover:underline"
                >
                  Home Overview
                </Link>
              )}
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono-tech text-[0.6rem] uppercase tracking-[0.16em] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)] cursor-pointer"
              >
                <ArrowUp className="h-3 w-3 text-[var(--accent-ink)]" />
                <span>Top</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
