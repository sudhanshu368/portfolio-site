import type { Transition, Variants } from "framer-motion";
import { MOTION_PRINCIPLES } from "@/lib/design-system";

/**
 * Global Motion Language Constants
 * Centralized easing curves, duration scale, springs, and reveal variants
 * built atop MOTION_PRINCIPLES so every section shares one cohesive cadence.
 */
export const EASE_CINEMATIC = MOTION_PRINCIPLES.easeCinematic;
export const EASE_PRECISION = MOTION_PRINCIPLES.easePrecision;
export const EASE_EXIT = [0.4, 0, 1, 1] as const;

export const DURATION_SCALE = {
  instant: 0.14,
  fast: MOTION_PRINCIPLES.durationFast,
  base: MOTION_PRINCIPLES.durationBase,
  slow: MOTION_PRINCIPLES.durationSlow,
  cinematic: 1.05,
} as const;

export const STAGGER_SCALE = {
  micro: 0.03,
  fast: 0.055,
  base: 0.085,
  relaxed: 0.12,
} as const;

export const SPRING_PRESETS = {
  magnetic: { stiffness: 320, damping: 24, mass: 0.5 },
  tilt: { stiffness: 220, damping: 22, mass: 0.6 },
  cursorOuter: { stiffness: 280, damping: 26, mass: 0.45 },
  cursorInner: { stiffness: 680, damping: 36, mass: 0.2 },
  progressBar: { stiffness: 180, damping: 30, restDelta: 0.001 },
} as const;

export const TRANSITION_CINEMATIC: Transition = {
  duration: DURATION_SCALE.base,
  ease: EASE_CINEMATIC,
};

export const TRANSITION_PRECISION: Transition = {
  duration: DURATION_SCALE.fast,
  ease: EASE_PRECISION,
};

/**
 * Viewport configuration using "some" threshold so tall sections on mobile
 * never stall permanently at opacity: 0.
 */
export const VIEWPORT_REVEAL = {
  once: true,
  amount: "some" as const,
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION_SCALE.slow,
      delay,
      ease: EASE_CINEMATIC,
    },
  }),
};

export const depthCardVariants: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.98 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.68,
      delay,
      ease: EASE_CINEMATIC,
    },
  }),
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: (staggerChildren: number = STAGGER_SCALE.fast) => ({
    transition: {
      staggerChildren,
      delayChildren: 0.04,
    },
  }),
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE_CINEMATIC,
    },
  },
};

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function supportsFinePointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/**
 * Zero-rerender pointer highlight helper: updates CSS custom properties directly
 * on the hovered card element so GPU gradients track the pointer cleanly.
 */
export function updatePointerCssVars(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType === "touch") return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  el.style.setProperty("--mx", `${x.toFixed(1)}px`);
  el.style.setProperty("--my", `${y.toFixed(1)}px`);
}
