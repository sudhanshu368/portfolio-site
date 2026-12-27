"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { SPRING_PRESETS } from "@/lib/motion";

type CursorIntent = "default" | "button" | "link" | "card" | "inspect";

const INTENT_LABELS: Record<CursorIntent, string> = {
  default: "",
  button: "",
  link: "GO",
  card: "EXPLORE",
  inspect: "INSPECT",
};

/**
 * CustomCursor
 * Context-aware precision cursor for desktop fine-pointer devices only.
 * - Uses Framer Motion MotionValues + springs for 0 React re-renders per pixel move.
 * - Never hides the native cursor unless fine-pointer non-reduced-motion is verified
 *   AND a valid non-touch pointermove has occurred; restores native cursor immediately
 *   on touch interaction, pointer exit, or cleanup.
 */
export function CustomCursor() {
  const shouldReduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [intent, setIntent] = useState<CursorIntent>("default");
  const visibleRef = useRef(false);
  const [visible, setVisible] = useState(false);

  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);

  const outerX = useSpring(pointerX, SPRING_PRESETS.cursorOuter);
  const outerY = useSpring(pointerY, SPRING_PRESETS.cursorOuter);
  const innerX = useSpring(pointerX, SPRING_PRESETS.cursorInner);
  const innerY = useSpring(pointerY, SPRING_PRESETS.cursorInner);

  useEffect(() => {
    if (typeof window === "undefined" || shouldReduce) {
      document.documentElement.removeAttribute("data-custom-cursor");
      setEnabled(false);
      return;
    }

    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mediaQuery.matches) {
      document.documentElement.removeAttribute("data-custom-cursor");
      setEnabled(false);
      return;
    }

    setEnabled(true);

    const resolveIntent = (target: EventTarget | null): CursorIntent => {
      if (!(target instanceof Element)) return "default";
      const customEl = target.closest<HTMLElement>("[data-cursor]");
      const explicit = customEl?.dataset.cursor;
      if (
        explicit === "inspect" ||
        explicit === "card" ||
        explicit === "link" ||
        explicit === "button"
      ) {
        return explicit;
      }
      if (target.closest("button, [role='tab'], [role='button']")) {
        return "button";
      }
      if (target.closest("a[href]")) {
        return "link";
      }
      return "default";
    };

    const showCursor = () => {
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
        document.documentElement.setAttribute("data-custom-cursor", "active");
      }
    };

    const hideCursor = () => {
      if (visibleRef.current) {
        visibleRef.current = false;
        setVisible(false);
        setIntent("default");
        document.documentElement.removeAttribute("data-custom-cursor");
      }
    };

    let currentIntent: CursorIntent = "default";

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        hideCursor();
        return;
      }
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);
      showCursor();

      const nextIntent = resolveIntent(e.target);
      if (nextIntent !== currentIntent) {
        currentIntent = nextIntent;
        setIntent(nextIntent);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        hideCursor();
      }
    };

    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (!e.matches) {
        hideCursor();
        setEnabled(false);
      } else {
        setEnabled(true);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.addEventListener("mouseleave", hideCursor);
    window.addEventListener("blur", hideCursor);
    mediaQuery.addEventListener("change", handleMediaChange);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("mouseleave", hideCursor);
      window.removeEventListener("blur", hideCursor);
      mediaQuery.removeEventListener("change", handleMediaChange);
      document.documentElement.removeAttribute("data-custom-cursor");
    };
  }, [pointerX, pointerY, shouldReduce]);

  if (!enabled || shouldReduce) {
    return null;
  }

  const label = INTENT_LABELS[intent];
  const hasLabel = label.length > 0;
  const ringSize = hasLabel ? 56 : intent === "button" ? 42 : 30;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] overflow-hidden"
    >
      {/* Outer Precision Follower Ring */}
      <motion.div
        style={{
          x: outerX,
          y: outerY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          scale: intent === "button" ? 1.08 : 1,
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className={`flex items-center justify-center rounded-full border transition-colors duration-200 ${
          hasLabel
            ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] backdrop-blur-sm"
            : intent === "button"
              ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/10"
              : "border-[var(--border-strong)]"
        }`}
      >
        {hasLabel && (
          <span className="font-mono-tech text-[0.5rem] font-bold uppercase tracking-[0.14em] text-[var(--accent-ink)]">
            {label}
          </span>
        )}
      </motion.div>

      {/* Inner Crisp Center Reticle */}
      <motion.div
        style={{
          x: innerX,
          y: innerY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible && !hasLabel ? 1 : 0,
          scale: intent === "button" ? 0.65 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="h-2 w-2 rounded-full bg-[var(--accent-primary)] shadow-[0_0_10px_var(--accent-primary)]"
      />
    </div>
  );
}
