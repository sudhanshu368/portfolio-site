"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Menu, Moon, Sun, X } from "lucide-react";
import { BRAND_IDENTITY, MOTION_PRINCIPLES, NAV_ITEMS } from "@/lib/design-system";
import { trackPortfolioEvent } from "@/lib/analytics";
import { withBasePath } from "@/lib/assets";
import { useTheme } from "@/components/theme/ThemeProvider";

export function Navbar() {
  const { theme, toggleTheme, mounted } = useTheme();
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const isHomeRoute = pathname === "/";

  const routeActiveId = pathname.startsWith("/services")
    ? "services"
    : pathname.startsWith("/insights")
      ? "insights"
      : pathname.startsWith("/hire-me")
        ? "hire-me"
        : pathname.startsWith("/projects")
          ? "projects"
          : null;

  const [activeId, setActiveId] = useState<string>(routeActiveId ?? "hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!isHomeRoute) {
      setActiveId(routeActiveId ?? "hero");
      const onScroll = () => setScrolled(window.scrollY > 28);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 28);

      const sections = NAV_ITEMS.filter((item) => item.kind === "section")
        .map((item) => document.getElementById(item.id))
        .filter(Boolean) as HTMLElement[];

      let current = "hero";
      const offset = window.innerHeight * 0.35;
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= offset) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHomeRoute, routeActiveId]);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (
    item: (typeof NAV_ITEMS)[number],
    event?: React.MouseEvent<HTMLAnchorElement>
  ) => {
    setMobileOpen(false);
    if (item.kind === "route") {
      setActiveId(item.id);
      if (item.id === "hire-me") {
        trackPortfolioEvent("hire_me_click", { source: "navbar" });
      }
      if (event) {
        event.preventDefault();
      }
      router.push(item.href);
      return;
    }

    setActiveId(item.id);
    if (event) {
      event.preventDefault();
    }

    const target = document.getElementById(item.id);
    if (isHomeRoute && target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (item.id === "contact" && target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    router.push(`/${item.href}`);
  };

  const resumeHref = withBasePath(BRAND_IDENTITY.resumePath);
  const isDark = !mounted || theme === "dark";

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4 lg:px-8">
        <div className="mx-auto max-w-[var(--container-max)]">
          <nav
            aria-label="Primary Navigation"
            className={`surface-nav flex items-center justify-between gap-2 rounded-full px-3 py-2 transition-all duration-300 sm:px-4 sm:py-2.5 lg:px-5 ${
              scrolled ? "scale-[0.995]" : ""
            }`}
          >
            {/* Brand Identity Mark */}
            <Link
              href="/#hero"
              onClick={(e) => {
                if (isHomeRoute) {
                  e.preventDefault();
                  const heroTarget = document.getElementById("hero");
                  heroTarget?.scrollIntoView({ behavior: "smooth", block: "start" });
                  setActiveId("hero");
                }
                setMobileOpen(false);
              }}
              className="group flex min-w-0 items-center gap-2.5 focus:outline-none lg:shrink-0"
            >
              <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-inner transition-transform duration-300 group-hover:scale-105">
                <svg
                  viewBox="0 0 32 32"
                  className="h-5 w-5"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="nav-s-chrome" x1="0" y1="0" x2="32" y2="32">
                      <stop offset="0%" stopColor="var(--chrome-1)" />
                      <stop offset="50%" stopColor="var(--chrome-3)" />
                      <stop offset="100%" stopColor="var(--accent-primary)" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M22.5 8.5C20.2 6.5 16.5 6 13.5 7.2C10.5 8.4 9.5 11.4 11.8 13.4C14.1 15.4 19.2 15.6 21.8 17.8C24.4 20 23.2 23.8 19.6 25C16.2 26.1 12.1 25.3 9.5 23.1"
                    stroke="url(#nav-s-chrome)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
                <span
                  className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[var(--accent-primary)] shadow-[0_0_8px_var(--accent-primary)]"
                  aria-hidden="true"
                />
              </span>

              <div className="min-w-0 leading-none">
                <span className="font-display block truncate text-[0.78rem] font-bold tracking-[0.14em] text-[var(--ink-primary)] sm:text-xs">
                  SUDHANSHU
                </span>
                <span className="font-mono-tech mt-0.5 hidden truncate text-[0.6rem] tracking-[0.2em] text-[var(--accent-ink)] min-[380px]:block">
                  {BRAND_IDENTITY.title}
                </span>
              </div>
            </Link>

            {/* Desktop Center Links */}
            <div className="hidden items-center gap-0.5 lg:flex xl:gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                const resolvedHref =
                  item.kind === "route" ? item.href : isHomeRoute ? item.href : `/${item.href}`;
                return (
                  <Link
                    key={item.id}
                    href={resolvedHref}
                    onClick={(e) => handleNavClick(item, e)}
                    className={`relative whitespace-nowrap rounded-full px-1.5 py-2 text-[0.58rem] font-medium tracking-[0.05em] uppercase transition-colors duration-200 xl:px-2.5 xl:text-[0.66rem] xl:tracking-[0.08em] 2xl:px-3 2xl:text-xs 2xl:tracking-[0.11em] ${
                      isActive
                        ? "text-[var(--ink-primary)]"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ duration: 0.35, ease: MOTION_PRINCIPLES.easeCinematic }}
                        className="absolute inset-0 -z-10 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)]"
                      />
                    )}
                    <span className="font-mono-tech mr-1.5 hidden text-[0.65rem] text-[var(--accent-ink)] 2xl:inline">
                      {item.index}
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Right Utility Controls */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <motion.button
                type="button"
                onClick={toggleTheme}
                whileTap={{ scale: 0.94 }}
                data-cursor="button"
                aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
                title={`Switch to ${isDark ? "light" : "dark"} mode`}
                className="group inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 text-xs font-medium text-[var(--ink-primary)] transition-all duration-300 hover:border-[var(--border-accent)] sm:px-3 cursor-pointer"
              >
                <span className="relative flex h-4 w-4 items-center justify-center overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    {isDark ? (
                      <motion.span
                        key="moon"
                        initial={{ rotate: -45, scale: 0.6, opacity: 0 }}
                        animate={{ rotate: 0, scale: 1, opacity: 1 }}
                        exit={{ rotate: 45, scale: 0.6, opacity: 0 }}
                        transition={{ duration: 0.22, ease: MOTION_PRINCIPLES.easePrecision }}
                        className="flex items-center justify-center"
                      >
                        <Moon className="h-3.5 w-3.5 text-[var(--accent-primary)] transition-transform duration-300 group-hover:-rotate-12" />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="sun"
                        initial={{ rotate: 45, scale: 0.6, opacity: 0 }}
                        animate={{ rotate: 0, scale: 1, opacity: 1 }}
                        exit={{ rotate: -45, scale: 0.6, opacity: 0 }}
                        transition={{ duration: 0.22, ease: MOTION_PRINCIPLES.easePrecision }}
                        className="flex items-center justify-center"
                      >
                        <Sun className="h-3.5 w-3.5 text-[var(--accent-ink)] transition-transform duration-300 group-hover:rotate-45" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
                <span className="font-mono-tech hidden text-[0.65rem] uppercase tracking-[0.14em] sm:inline">
                  {isDark ? "Dark" : "Light"}
                </span>
              </motion.button>

              <a
                href={resumeHref}
                download="Sudhanshu_Shekhar_Resume.pdf"
                className="hidden items-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-semibold tracking-[0.06em] text-[var(--btn-primary-fg)] transition-transform duration-200 hover:scale-[1.03] lg:inline-flex"
              >
                <span>RESUME</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileOpen}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)] lg:hidden cursor-pointer"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mobileOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -60, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 60, opacity: 0 }}
                      transition={{ duration: 0.16 }}
                    >
                      <X className="h-4 w-4" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ rotate: 60, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -60, opacity: 0 }}
                      transition={{ duration: 0.16 }}
                    >
                      <Menu className="h-4 w-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile & Tablet Fullscreen Architectural Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: MOTION_PRINCIPLES.easeCinematic }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[var(--bg-canvas)]/95 px-6 pb-8 pt-24 backdrop-blur-2xl lg:hidden"
          >
            <div className="architectural-grid pointer-events-none absolute inset-0 opacity-60" />

            <div className="relative z-10 flex flex-col gap-3">
              <p className="font-mono-tech text-[0.68rem] uppercase tracking-[0.24em] text-[var(--ink-muted)]">
                Navigation Index
              </p>

              <div className="mt-2 flex flex-col gap-2">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeId === item.id;
                  const resolvedHref =
                    item.kind === "route" ? item.href : isHomeRoute ? item.href : `/${item.href}`;
                  return (
                    <motion.a
                      key={item.id}
                      href={resolvedHref}
                      initial={{ opacity: 0, x: -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.05 * idx,
                        duration: 0.4,
                        ease: MOTION_PRINCIPLES.easeCinematic,
                      }}
                      onClick={(e) => handleNavClick(item, e)}
                      className={`flex items-baseline justify-between rounded-2xl border px-4 py-3.5 transition-colors ${
                        isActive
                          ? "border-[var(--border-accent)] bg-[var(--accent-soft)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                      }`}
                    >
                      <span className="font-display text-lg font-bold tracking-[0.06em] uppercase text-[var(--ink-primary)] sm:text-xl">
                        {item.label}
                      </span>
                      <span className="font-mono-tech text-xs text-[var(--accent-ink)]">
                        /{item.index}
                      </span>
                    </motion.a>
                  );
                })}
              </div>
            </div>

            <div className="relative z-10 mt-6 space-y-4">
              <div className="surface-glass rounded-2xl p-4">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <p className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      Role
                    </p>
                    <p className="mt-1 font-semibold text-[var(--ink-primary)]">
                      {BRAND_IDENTITY.title}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      Location
                    </p>
                    <p className="mt-1 font-semibold text-[var(--ink-primary)]">
                      {BRAND_IDENTITY.location}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      Education
                    </p>
                    <p className="mt-1 font-semibold text-[var(--ink-primary)]">
                      {BRAND_IDENTITY.educationShort}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      Born
                    </p>
                    <p className="mt-1 font-semibold text-[var(--ink-primary)]">
                      {BRAND_IDENTITY.dobShort}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={resumeHref}
                download="Sudhanshu_Shekhar_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--btn-primary-bg)] py-3.5 text-sm font-semibold tracking-[0.06em] text-[var(--btn-primary-fg)] shadow-[var(--glow-accent)]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
