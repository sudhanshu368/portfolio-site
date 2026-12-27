"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Award, BadgeCheck, FileImage, Trophy } from "lucide-react";
import { CERTIFICATIONS_AND_ACHIEVEMENTS } from "@/lib/journey-data";
import { MOTION_PRINCIPLES } from "@/lib/design-system";

export function CertificationsShowcase() {
  const [selectedId, setSelectedId] = useState<string>(
    CERTIFICATIONS_AND_ACHIEVEMENTS[0].id
  );

  return (
    <div className="mt-14 lg:mt-20">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 font-mono-tech text-[0.66rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
          <BadgeCheck className="h-4 w-4" />
          <span>VERIFIED CERTIFICATIONS &amp; CODING ACHIEVEMENTS</span>
        </div>
        <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
          04 VERIFIED RECORDS
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CERTIFICATIONS_AND_ACHIEVEMENTS.map((cert, idx) => {
          const isSelected = cert.id === selectedId;
          const Icon = cert.kind === "Certification" ? Award : Trophy;

          return (
            <motion.button
              key={cert.id}
              type="button"
              onClick={() => setSelectedId(cert.id)}
              onMouseEnter={() => setSelectedId(cert.id)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                delay: 0.05 * idx,
                duration: 0.5,
                ease: MOTION_PRINCIPLES.easeCinematic,
              }}
              className={`group flex flex-col justify-between rounded-3xl border p-5 text-left transition-all duration-300 cursor-pointer ${
                isSelected
                  ? "border-[var(--border-accent)] bg-[var(--accent-soft)] shadow-[var(--shadow-surface)] -translate-y-0.5"
                  : "surface-glass hover:border-[var(--border-strong)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                      isSelected
                        ? "border-[var(--border-accent)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]"
                        : "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[var(--accent-ink)]">
                    {cert.issuer} · {cert.year}
                  </span>
                </div>

                <span className="font-mono-tech mt-4 block text-[0.58rem] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  {cert.kind}
                </span>
                <h3 className="font-display mt-1 text-base font-bold leading-snug text-[var(--ink-primary)]">
                  {cert.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {cert.detail}
                </p>
              </div>

              {/* Explicit Certificate Asset Slot Placeholder */}
              {cert.hasAssetPlaceholder && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)]/65 px-3 py-2">
                  <FileImage className="h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" />
                  <span className="font-mono-tech text-[0.58rem] leading-tight text-[var(--ink-muted)]">
                    {cert.assetNote}
                  </span>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
