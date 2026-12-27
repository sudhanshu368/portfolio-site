"use client";

import React from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { SPRING_PRESETS, supportsFinePointer } from "@/lib/motion";

type ButtonVariant = "primary-volt" | "chrome-outline" | "ghost-hud";

interface CinematicButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  href?: string;
  download?: string | boolean;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  className?: string;
  ariaLabel?: string;
  target?: string;
  rel?: string;
}

export function CinematicButton({
  children,
  variant = "primary-volt",
  href,
  download,
  onClick,
  className = "",
  ariaLabel,
  target,
  rel,
}: CinematicButtonProps) {
  const shouldReduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_PRESETS.magnetic);
  const y = useSpring(rawY, SPRING_PRESETS.magnetic);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduce || e.pointerType === "touch" || !supportsFinePointer()) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    rawX.set((e.clientX - (rect.left + rect.width / 2)) * 0.14);
    rawY.set((e.clientY - (rect.top + rect.height / 2)) * 0.18);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const variantClasses: Record<ButtonVariant, string> = {
    "primary-volt":
      "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)] shadow-[var(--glow-accent)] border border-transparent font-semibold",
    "chrome-outline":
      "bg-[var(--btn-chrome-bg)] text-[var(--btn-chrome-fg)] border border-[var(--border-strong)] hover:border-[var(--border-accent)] hover:bg-[var(--btn-chrome-hover)] shadow-[var(--shadow-surface)] backdrop-blur-md font-medium",
    "ghost-hud":
      "bg-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] font-medium",
  };

  const sharedClasses = `group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-sm tracking-[0.04em] transition-colors duration-300 select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] ${variantClasses[variant]} ${className}`;

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[180%]"
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
      </span>
    </>
  );

  return (
    <motion.div
      data-cursor="button"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={shouldReduce ? undefined : { x, y }}
      whileTap={shouldReduce ? undefined : { scale: 0.97 }}
      className="inline-flex"
    >
      {href ? (
        <a
          href={href}
          download={download}
          onClick={onClick}
          aria-label={ariaLabel}
          target={target}
          rel={rel}
          className={sharedClasses}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
