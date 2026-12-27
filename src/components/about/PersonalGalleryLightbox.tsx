"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from "lucide-react";
import { withBasePath } from "@/lib/assets";
import { MOTION_PRINCIPLES } from "@/lib/design-system";
import {
  CinematicPortraitFrame,
  type PortraitMotionPreset,
} from "@/components/about/CinematicPortraitFrame";

export interface PersonalPhotoItem {
  id: string;
  src: string;
  width: number;
  height: number;
  label: string;
  caption: string;
  role: string;
  objectPosition: string;
  motionPreset: PortraitMotionPreset;
}

export const PERSONAL_GALLERY_PHOTOS: PersonalPhotoItem[] = [
  {
    id: "profile",
    src: "/images/portrait/sudhanshu-profile.webp",
    width: 768,
    height: 1024,
    label: "Primary About Profile",
    role: "Primary Profile",
    caption:
      "Sudhanshu Shekhar — Software Engineer portrait in textured cream sweater at workspace.",
    objectPosition: "50% 18%",
    motionPreset: {
      floatAmplitude: 4.5,
      floatDuration: 7.4,
      floatDelay: 0,
      parallaxOffset: 16,
      revealDelay: 0.04,
      maxTilt: 4.5,
    },
  },
  {
    id: "professional",
    src: "/images/portrait/sudhanshu-professional.webp",
    width: 582,
    height: 1024,
    label: "Professional Introduction",
    role: "Seated Studio Portrait",
    caption:
      "Focused on end-to-end software architecture, product engineering, and production craft.",
    objectPosition: "50% 14%",
    motionPreset: {
      floatAmplitude: 4,
      floatDuration: 8.2,
      floatDelay: 0.6,
      parallaxOffset: 22,
      revealDelay: 0.08,
      maxTilt: 4,
    },
  },
  {
    id: "outdoor",
    src: "/images/portrait/sudhanshu-outdoor.webp",
    width: 768,
    height: 1024,
    label: "Lakeside Walk at Dusk",
    role: "Outdoor Lifestyle Story",
    caption:
      "Full-body outdoor evening portrait along Bengaluru lakeside canopy.",
    objectPosition: "50% 12%",
    motionPreset: {
      floatAmplitude: 5,
      floatDuration: 9.0,
      floatDelay: 1.1,
      parallaxOffset: -18,
      revealDelay: 0.14,
      maxTilt: 4,
    },
  },
  {
    id: "closeup",
    src: "/images/portrait/sudhanshu-closeup.webp",
    width: 768,
    height: 1024,
    label: "Workspace Perspective",
    role: "Portrait Gallery · Close-Up",
    caption:
      "Evening close-up portrait at personal workstation under warm ambient lighting.",
    objectPosition: "50% 22%",
    motionPreset: {
      floatAmplitude: 3.5,
      floatDuration: 6.8,
      floatDelay: 0.35,
      parallaxOffset: 12,
      revealDelay: 0.18,
      maxTilt: 3.5,
    },
  },
  {
    id: "lifestyle",
    src: "/images/portrait/sudhanshu-lifestyle.webp",
    width: 768,
    height: 1024,
    label: "Warm Evening Study",
    role: "Portrait Gallery · Lifestyle",
    caption:
      "Relaxed seated lifestyle portrait in warm amber indoor illumination.",
    objectPosition: "50% 16%",
    motionPreset: {
      floatAmplitude: 4.2,
      floatDuration: 7.9,
      floatDelay: 0.9,
      parallaxOffset: -14,
      revealDelay: 0.24,
      maxTilt: 3.5,
    },
  },
];

export function PersonalGalleryLightbox() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const stepPhoto = useCallback((dir: -1 | 1) => {
    setLightboxIdx((prev) => {
      if (prev === null) return null;
      return (
        (prev + dir + PERSONAL_GALLERY_PHOTOS.length) %
        PERSONAL_GALLERY_PHOTOS.length
      );
    });
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowLeft") stepPhoto(-1);
      if (e.key === "ArrowRight") stepPhoto(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIdx, stepPhoto]);

  const professionalPhoto = PERSONAL_GALLERY_PHOTOS[1];
  const outdoorPhoto = PERSONAL_GALLERY_PHOTOS[2];
  const closeupPhoto = PERSONAL_GALLERY_PHOTOS[3];
  const lifestylePhoto = PERSONAL_GALLERY_PHOTOS[4];

  const activeLightboxPhoto =
    lightboxIdx !== null ? PERSONAL_GALLERY_PHOTOS[lightboxIdx] : null;

  return (
    <div className="mt-10 lg:mt-14">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 font-mono-tech text-[0.65rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
          <Camera className="h-3.5 w-3.5" />
          <span>PERSONAL STORY &amp; PORTRAIT GALLERY</span>
        </div>
        <button
          type="button"
          onClick={() => setLightboxIdx(0)}
          className="font-mono-tech inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1 text-[0.6rem] uppercase tracking-[0.16em] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)] cursor-pointer"
        >
          <Expand className="h-3 w-3 text-[var(--accent-ink)]" />
          <span>Open Full 05-Photo Viewer</span>
        </button>
      </div>

      {/* Editorial Asymmetric Composition across Remaining 4 Unique Photographs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-stretch">
        {/* Striped Shirt Seated Portrait -> Professional Introduction */}
        <div className="lg:col-span-4">
          <CinematicPortraitFrame
            preset={professionalPhoto.motionPreset}
            cursorMode="inspect"
            className="surface-glass rounded-3xl p-3"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(1)}
              aria-label={`Inspect ${professionalPhoto.label} photograph`}
              className="flex h-full w-full flex-col justify-between text-left cursor-pointer"
            >
              <div className="relative aspect-[3/4.2] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath(professionalPhoto.src)}
                  alt={professionalPhoto.caption}
                  width={professionalPhoto.width}
                  height={professionalPhoto.height}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: professionalPhoto.objectPosition }}
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                />
                <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition-transform group-hover:scale-105">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="mt-3 px-1 pb-1">
                <span className="font-mono-tech block text-[0.58rem] uppercase tracking-[0.16em] text-[var(--accent-ink)]">
                  02 {"//"} {professionalPhoto.role}
                </span>
                <h4 className="font-display mt-0.5 text-base font-bold text-[var(--ink-primary)]">
                  {professionalPhoto.label}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {professionalPhoto.caption}
                </p>
              </div>
            </button>
          </CinematicPortraitFrame>
        </div>

        {/* Outdoor Full-Body Lakeside Portrait -> Personal Lifestyle / Editorial Story */}
        <div className="lg:col-span-4">
          <CinematicPortraitFrame
            preset={outdoorPhoto.motionPreset}
            cursorMode="inspect"
            className="surface-glass rounded-3xl p-3"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(2)}
              aria-label={`Inspect ${outdoorPhoto.label} photograph`}
              className="flex h-full w-full flex-col justify-between text-left cursor-pointer"
            >
              <div className="relative aspect-[3/4.2] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath(outdoorPhoto.src)}
                  alt={outdoorPhoto.caption}
                  width={outdoorPhoto.width}
                  height={outdoorPhoto.height}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: outdoorPhoto.objectPosition }}
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                />
                <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition-transform group-hover:scale-105">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="mt-3 px-1 pb-1">
                <span className="font-mono-tech block text-[0.58rem] uppercase tracking-[0.16em] text-[var(--accent-ink)]">
                  03 {"//"} {outdoorPhoto.role}
                </span>
                <h4 className="font-display mt-0.5 text-base font-bold text-[var(--ink-primary)]">
                  {outdoorPhoto.label}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {outdoorPhoto.caption}
                </p>
              </div>
            </button>
          </CinematicPortraitFrame>
        </div>

        {/* Right Stacked Pair: Black T-shirt Close-Up + Brown Shirt Lifestyle Portrait */}
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-4">
          <GalleryCompactTile
            photo={closeupPhoto}
            globalIndex={3}
            onOpen={setLightboxIdx}
          />
          <GalleryCompactTile
            photo={lifestylePhoto}
            globalIndex={4}
            onOpen={setLightboxIdx}
          />
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {activeLightboxPhoto && lightboxIdx !== null && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`${activeLightboxPhoto.label} gallery preview`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={() => setLightboxIdx(null)}
                onTouchStart={(e) => {
                  touchStartX.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  if (touchStartX.current === null) return;
                  const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
                  const dx = endX - touchStartX.current;
                  if (Math.abs(dx) > 45) {
                    stepPhoto(dx < 0 ? 1 : -1);
                  }
                  touchStartX.current = null;
                }}
                className="fixed inset-0 z-[110] flex items-center justify-center bg-[var(--bg-modal-backdrop)] p-3 backdrop-blur-xl sm:p-6"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: 8 }}
                  transition={{
                    duration: 0.3,
                    ease: MOTION_PRINCIPLES.easeCinematic,
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className="surface-glass relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[var(--border-strong)] p-4 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
                    <div>
                      <span className="font-mono-tech text-[0.6rem] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                        PHOTO 0{lightboxIdx + 1} / 0{PERSONAL_GALLERY_PHOTOS.length}{" "}
                        {"//"} {activeLightboxPhoto.role}
                      </span>
                      <h3 className="font-display mt-0.5 text-base font-bold text-[var(--ink-primary)] sm:text-lg">
                        {activeLightboxPhoto.label}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setLightboxIdx(null)}
                      aria-label="Close photo lightbox"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)] cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="relative mt-4 flex flex-1 items-center justify-center overflow-hidden rounded-2xl bg-[var(--bg-media-stage)] p-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath(activeLightboxPhoto.src)}
                      alt={activeLightboxPhoto.caption}
                      width={activeLightboxPhoto.width}
                      height={activeLightboxPhoto.height}
                      className="max-h-[62dvh] w-auto max-w-full rounded-xl object-contain"
                    />
                  </div>

                  <div className="mt-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                    <p className="text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                      {activeLightboxPhoto.caption}
                    </p>

                    <div className="flex shrink-0 items-center gap-2 self-end sm:self-auto">
                      <button
                        type="button"
                        onClick={() => stepPhoto(-1)}
                        aria-label="Previous photograph"
                        className="inline-flex h-10 items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)] cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        <span>Prev</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => stepPhoto(1)}
                        aria-label="Next photograph"
                        className="inline-flex h-10 items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)] cursor-pointer"
                      >
                        <span>Next</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}

function GalleryCompactTile({
  photo,
  globalIndex,
  onOpen,
}: {
  photo: PersonalPhotoItem;
  globalIndex: number;
  onOpen: (idx: number) => void;
}) {
  return (
    <div className="flex-1">
      <CinematicPortraitFrame
        preset={photo.motionPreset}
        cursorMode="inspect"
        className="surface-glass rounded-3xl p-3"
      >
        <button
          type="button"
          onClick={() => onOpen(globalIndex)}
          aria-label={`Inspect ${photo.label} photograph`}
          className="flex h-full w-full items-center gap-4 text-left cursor-pointer"
        >
          <div className="relative h-44 w-32 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] sm:h-48 sm:w-36">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={withBasePath(photo.src)}
              alt={photo.caption}
              width={photo.width}
              height={photo.height}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: photo.objectPosition }}
              className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
            />
            <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md">
              <Expand className="h-3 w-3" />
            </span>
          </div>

          <div className="min-w-0 flex-1 pr-2">
            <span className="font-mono-tech block text-[0.58rem] uppercase tracking-[0.16em] text-[var(--accent-ink)]">
              0{globalIndex + 1} {"//"} {photo.role}
            </span>
            <h4 className="font-display mt-1 text-base font-bold text-[var(--ink-primary)]">
              {photo.label}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {photo.caption}
            </p>
          </div>
        </button>
      </CinematicPortraitFrame>
    </div>
  );
}
