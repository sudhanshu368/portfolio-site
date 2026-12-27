"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  EASE_CINEMATIC,
  SPRING_PRESETS,
  VIEWPORT_REVEAL,
  supportsFinePointer,
  updatePointerCssVars,
} from "@/lib/motion";

export interface PortraitMotionPreset {
  floatAmplitude: number;
  floatDuration: number;
  floatDelay: number;
  parallaxOffset: number;
  revealDelay: number;
  maxTilt?: number;
}

interface CinematicPortraitFrameProps {
  children: React.ReactNode;
  preset: PortraitMotionPreset;
  className?: string;
  cursorMode?: "inspect" | "card" | "button" | "link";
}

/**
 * CinematicPortraitFrame
 * Purpose-built motion container for Sudhanshu Shekhar's 5 personal photographs:
 * 1. Smooth viewport entrance reveal (VIEWPORT_REVEAL, never stalls invisible).
 * 2. Differential scroll parallax driven by Framer Motion useScroll/useTransform.
 * 3. Calm, continuous independent vertical float (continues smoothly when idle).
 * 4. Gentle 3D depth tilt on fine-pointer desktop only (0 React re-renders;
 *    disabled automatically on touch screens and prefers-reduced-motion).
 * 5. Perimeter specular light reflection masked strictly away from the facial area.
 */
export function CinematicPortraitFrame({
  children,
  preset,
  className = "",
  cursorMode = "inspect",
}: CinematicPortraitFrameProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: hostRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [preset.parallaxOffset, -preset.parallaxOffset]
  );

  const maxTilt = preset.maxTilt ?? 4;
  const rxRaw = useMotionValue(0);
  const ryRaw = useMotionValue(0);
  const rotateX = useSpring(rxRaw, SPRING_PRESETS.tilt);
  const rotateY = useSpring(ryRaw, SPRING_PRESETS.tilt);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduce || e.pointerType === "touch" || !supportsFinePointer()) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rxRaw.set(-ny * maxTilt * 2);
    ryRaw.set(nx * maxTilt * 2);
    updatePointerCssVars(e);
  };

  const handlePointerLeave = () => {
    rxRaw.set(0);
    ryRaw.set(0);
  };

  return (
    <div ref={hostRef} className="h-full w-full">
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={VIEWPORT_REVEAL}
        transition={{
          duration: 0.75,
          delay: preset.revealDelay,
          ease: EASE_CINEMATIC,
        }}
        style={shouldReduce ? undefined : { y: parallaxY }}
        className="h-full w-full will-change-transform"
      >
        <motion.div
          animate={
            shouldReduce
              ? undefined
              : {
                  y: [0, -preset.floatAmplitude, 0],
                }
          }
          transition={
            shouldReduce
              ? undefined
              : {
                  duration: preset.floatDuration,
                  delay: preset.floatDelay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          style={{ perspective: 1100 }}
          className="h-full w-full"
        >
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
            className={`spotlight-surface group relative h-full w-full overflow-hidden ${className}`}
          >
            {children}

            {/* Moving Perimeter Light Reflection (radially masked away from face zone) */}
            {!shouldReduce && (
              <div
                aria-hidden="true"
                className="portrait-edge-reflection pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
              />
            )}
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
