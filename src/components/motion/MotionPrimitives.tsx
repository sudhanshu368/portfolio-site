"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  DURATION_SCALE,
  EASE_CINEMATIC,
  SPRING_PRESETS,
  VIEWPORT_REVEAL,
  supportsFinePointer,
  updatePointerCssVars,
} from "@/lib/motion";

/**
 * MotionProvider
 * Wraps the entire application in Framer Motion's reduced-motion policy so
 * OS-level prefers-reduced-motion settings take effect across every animation.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * ScrollProgressIndicator
 * GPU-composited hairline scroll meter pinned at the top of the viewport.
 * Drives scaleX via useScroll + useSpring with zero React re-renders on scroll.
 */
export function ScrollProgressIndicator() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, SPRING_PRESETS.progressBar);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px] bg-transparent"
    >
      <motion.div
        style={{ scaleX, transformOrigin: "left center" }}
        className="h-full w-full bg-gradient-to-r from-[var(--accent-deep)] via-[var(--accent-primary)] to-[var(--accent-peak)] shadow-[0_0_12px_var(--accent-primary)]"
      />
    </div>
  );
}

interface DepthTiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  perspective?: number;
  spotlight?: boolean;
  cursorMode?: "card" | "inspect" | "link" | "button";
}

/**
 * DepthTiltCard
 * Zero-rerender pointer-responsive 3D perspective card + spotlight highlight.
 * Uses MotionValues on fine-pointer desktop devices and disables tilt on
 * touch devices or when prefers-reduced-motion is active.
 */
export function DepthTiltCard({
  children,
  className = "",
  maxTilt = 6.5,
  perspective = 1100,
  spotlight = true,
  cursorMode,
}: DepthTiltCardProps) {
  const shouldReduce = useReducedMotion();
  const rxRaw = useMotionValue(0);
  const ryRaw = useMotionValue(0);
  const rotateX = useSpring(rxRaw, SPRING_PRESETS.tilt);
  const rotateY = useSpring(ryRaw, SPRING_PRESETS.tilt);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduce || e.pointerType === "touch" || !supportsFinePointer()) {
      return;
    }
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rxRaw.set(-ny * maxTilt * 2);
    ryRaw.set(nx * maxTilt * 2);

    if (spotlight) {
      updatePointerCssVars(e);
    }
  };

  const handlePointerLeave = () => {
    rxRaw.set(0);
    ryRaw.set(0);
  };

  return (
    <div style={{ perspective }} className="h-full w-full">
      <motion.div
        data-cursor={cursorMode}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          shouldReduce
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className={`${spotlight ? "spotlight-surface" : ""} h-full w-full ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface AnimatedCounterProps {
  target: number;
  padZero?: number;
  duration?: number;
  className?: string;
}

/**
 * AnimatedCounter
 * GSAP count-up observer for verified numeric statistics only.
 * Displays final value immediately when prefers-reduced-motion is enabled.
 */
export function AnimatedCounter({
  target,
  padZero = 2,
  duration = 1.4,
  className = "",
}: AnimatedCounterProps) {
  const numRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = numRef.current;
    if (!el) return;

    const format = (val: number) =>
      String(Math.round(val)).padStart(padZero, "0");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = format(target);
      return;
    }

    const state = { value: 0 };
    let tween: gsap.core.Tween | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            tween = gsap.to(state, {
              value: target,
              duration,
              ease: "power3.out",
              onUpdate: () => {
                el.textContent = format(state.value);
              },
            });
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      tween?.kill();
    };
  }, [duration, padZero, target]);

  return (
    <span ref={numRef} className={`tabular-nums ${className}`}>
      {String(target).padStart(padZero, "0")}
    </span>
  );
}

interface RotatingKeywordProps {
  words: readonly string[];
  intervalMs?: number;
  className?: string;
}

/**
 * RotatingKeyword
 * Smooth vertical masked text switcher for verified engineering disciplines.
 * Reserves exact line-height & longest width alignment so zero layout shift occurs.
 */
export function RotatingKeyword({
  words,
  intervalMs = 2800,
  className = "",
}: RotatingKeywordProps) {
  const shouldReduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (shouldReduce || words.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs, shouldReduce, words.length]);

  const longest = words.reduce((a, b) => (a.length >= b.length ? a : b), "");

  if (shouldReduce) {
    return <span className={className}>{words[0]}</span>;
  }

  return (
    <span className={`relative inline-grid overflow-hidden align-middle ${className}`}>
      {/* Invisible longest item holds exact width so sibling layout never shifts */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1 whitespace-nowrap">
        {longest}
      </span>
      <AnimatePresence initial={false}>
        <motion.span
          key={words[index]}
          initial={{ y: "65%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-65%", opacity: 0 }}
          transition={{ duration: 0.34, ease: EASE_CINEMATIC }}
          className="col-start-1 row-start-1 whitespace-nowrap"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

interface ParallaxDepthLayerProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

/**
 * ParallaxDepthLayer
 * Subtle GPU transform scroll parallax anchored to its host container.
 * Automatically flattens to static flow under prefers-reduced-motion.
 */
export function ParallaxDepthLayer({
  children,
  offset = 24,
  className = "",
}: ParallaxDepthLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={shouldReduce ? undefined : { y }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

interface SectionRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function SectionReveal({
  children,
  delay = 0,
  className = "",
}: SectionRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_REVEAL}
      transition={{
        duration: DURATION_SCALE.slow,
        delay,
        ease: EASE_CINEMATIC,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
