import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass, FolderGit2 } from "lucide-react";
import { BRAND_IDENTITY } from "@/lib/design-system";

export default function NotFound() {
  return (
    <section className="relative z-10 flex min-h-[75dvh] items-center justify-center px-4 py-28 sm:px-6 lg:px-8">
      <div className="surface-glass mx-auto max-w-2xl rounded-3xl p-6 text-center sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-3.5 py-1.5">
          <Compass className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
          <span className="font-mono-tech text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent-ink)]">
            404 // ROUTE NOT FOUND
          </span>
        </div>

        <h1 className="font-display chrome-text mt-6 text-[clamp(2.8rem,8vw,5.2rem)] font-extrabold leading-none tracking-[-0.03em]">
          404
        </h1>

        <p className="font-display mt-3 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
          This route does not exist in the portfolio archive.
        </p>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--ink-secondary)]">
          Return to {BRAND_IDENTITY.name}&apos;s Software Engineer overview or
          browse the verified project case studies.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-3 text-xs font-semibold tracking-[0.04em] text-[var(--btn-primary-fg)] shadow-[var(--glow-accent)] transition-transform hover:scale-[1.03] sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio Overview</span>
          </Link>

          <Link
            href="/#projects"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)] sm:w-auto"
          >
            <FolderGit2 className="h-4 w-4 text-[var(--accent-ink)]" />
            <span>Explore Selected Works</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
