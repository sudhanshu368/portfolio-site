"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import { MOTION_PRINCIPLES } from "@/lib/design-system";

type RevealMode = "chars" | "words";
type HeadingTag = "h1" | "h2" | "h3" | "p" | "span" | "div";

interface KineticTextProps {
  text: string;
  as?: HeadingTag;
  mode?: RevealMode;
  delay?: number;
  stagger?: number;
  duration?: number;
  className?: string;
  charClassName?: string;
  lightSweep?: boolean;
  chromeGradient?: boolean;
  accentWord?: string;
  accentClassName?: string;
  triggerOnView?: boolean;
}

/**
 * KineticText
 * Architectural letter-masked and word-masked kinetic reveal powered by GSAP,
 * supporting both immediate hero entrance and scroll-triggered section reveals.
 */
export function KineticText({
  text,
  as: Tag = "div",
  mode = "chars",
  delay = 0,
  stagger,
  duration = 0.85,
  className = "",
  charClassName = "",
  lightSweep = false,
  chromeGradient = false,
  accentWord,
  accentClassName = "",
  triggerOnView = false,
}: KineticTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const items = root.querySelectorAll<HTMLElement>("[data-kinetic-unit]");
    if (items.length === 0) return;

    if (prefersReduced) {
      gsap.set(items, { yPercent: 0, opacity: 1, rotateX: 0 });
      return;
    }

    const animateIn = () => {
      gsap.fromTo(
        items,
        {
          yPercent: 118,
          opacity: 0,
          rotateX: 28,
        },
        {
          yPercent: 0,
          opacity: 1,
          rotateX: 0,
          duration,
          delay,
          ease: "power4.out",
          stagger:
            stagger ??
            (mode === "chars"
              ? MOTION_PRINCIPLES.charStagger
              : MOTION_PRINCIPLES.wordStagger),
          clearProps: "transform",
        }
      );
    };

    if (!triggerOnView) {
      const ctx = gsap.context(animateIn, root);
      return () => ctx.revert();
    }

    gsap.set(items, { yPercent: 118, opacity: 0, rotateX: 28 });

    let ctx: gsap.Context | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            ctx = gsap.context(animateIn, root);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(root);

    return () => {
      observer.disconnect();
      ctx?.revert();
    };
  }, [delay, duration, mode, stagger, text, triggerOnView]);

  const words = text.split(" ");

  const content =
    mode === "words" ? (
      words.map((word, wordIdx) => {
        const isAccent = accentWord && word.includes(accentWord);
        return (
          <React.Fragment key={`${word}-${wordIdx}`}>
            <span className="inline-block overflow-hidden align-bottom py-[0.04em]">
              <span
                data-kinetic-unit
                className={`inline-block will-change-transform ${
                  isAccent ? accentClassName : charClassName
                } ${chromeGradient && !isAccent ? "chrome-text" : ""}`}
              >
                {word}
              </span>
            </span>
            {wordIdx < words.length - 1 ? " " : ""}
          </React.Fragment>
        );
      })
    ) : (
      words.map((word, wordIdx) => {
        const isAccent = accentWord && word.includes(accentWord);
        return (
          <React.Fragment key={`${word}-${wordIdx}`}>
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((char, charIdx) => (
                <span
                  key={`${char}-${charIdx}`}
                  className="inline-block overflow-hidden align-bottom py-[0.03em]"
                >
                  <span
                    data-kinetic-unit
                    className={`inline-block will-change-transform ${
                      isAccent ? accentClassName : charClassName
                    } ${chromeGradient && !isAccent ? "chrome-text" : ""}`}
                  >
                    {char}
                  </span>
                </span>
              ))}
            </span>
            {wordIdx < words.length - 1 ? " " : ""}
          </React.Fragment>
        );
      })
    );

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      aria-label={text}
      className={`${lightSweep ? "light-sweep-container" : ""} ${className}`}
    >
      <span aria-hidden="true" className="inline-block w-full">
        {content}
      </span>
    </Tag>
  );
}

interface LightSweepBadgeProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Metallic LightSweep frame for eyebrow badges and architectural callouts.
 */
export function LightSweepBadge({ children, className = "" }: LightSweepBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: MOTION_PRINCIPLES.easeCinematic }}
      className={`light-sweep-container inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 backdrop-blur-md ${className}`}
    >
      {children}
    </motion.div>
  );
}
