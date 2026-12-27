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
  /** Idle vertical floating amplitude in pixels (0 disables float; 3-4px for primary portrait) */
  floatAmplitude: number;
  floatDuration: number;
  floatDelay: number;
  /** Scroll-driven inner vertical parallax displacement in pixels */
  verticalParallaxOffset: number;
  /** Scroll-driven inner horizontal parallax displacement in pixels */
  horizontalParallaxOffset?: number;
  /** Smooth reveal entrance + gentle zoom settle */
  gentleRevealZoom?: boolean;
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
 * Restrained motion container uniting viewport reveal, continuous idle float
 * (3-4px on primary), desktop fine-pointer 3D depth tilt, and masked edge shimmer
 * leaving the facial zone strictly unobstructed.
 * Outer wrappers stay flush along grid baselines while inner image containers
 * apply scroll parallax inside overflow-hidden bounds.
 */
export function CinematicPortraitFrame({
  children,
  preset,
  className = "",
  cursorMode = "inspect",
}: CinematicPortraitFrameProps) {
  const shouldReduce = useReducedMotion();
  const maxTilt = preset.maxTilt ?? 3.5;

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

  const hasFloat = preset.floatAmplitude > 0;

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 16,
        scale: preset.gentleRevealZoom ? 0.97 : 0.99,
      }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_REVEAL}
      transition={{
        duration: preset.gentleRevealZoom ? 0.92 : 0.72,
        delay: preset.revealDelay,
        ease: EASE_CINEMATIC,
      }}
      className="h-full w-full"
    >
      <motion.div
        animate={
          shouldReduce || !hasFloat
            ? undefined
            : {
                y: [0, -preset.floatAmplitude, 0],
              }
        }
        transition={
          shouldReduce || !hasFloat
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
  );
}

interface PortraitParallaxMediaProps {
  children: React.ReactNode;
  verticalOffset?: number;
  horizontalOffset?: number;
  className?: string;
}

/**
 * PortraitParallaxMedia
 * Applies vertical and/or horizontal scroll-linked parallax inside an
 * overflow-hidden frame with a 1.05 bleed scale so card borders never misalign.
 */
export function PortraitParallaxMedia({
  children,
  verticalOffset = 0,
  horizontalOffset = 0,
  className = "",
}: PortraitParallaxMediaProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [verticalOffset, -verticalOffset]
  );
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [-horizontalOffset, horizontalOffset]
  );

  const hasParallax = verticalOffset !== 0 || horizontalOffset !== 0;

  return (
    <div ref={ref} className={`h-full w-full overflow-hidden ${className}`}>
      <motion.div
        style={
          shouldReduce || !hasParallax
            ? undefined
            : {
                y,
                x,
                scale: 1.05,
              }
        }
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
