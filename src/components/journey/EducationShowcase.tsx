"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION_RECORDS } from "@/lib/journey-data";
import { MOTION_PRINCIPLES } from "@/lib/design-system";

export function EducationShowcase() {
  return (
    <div className="mt-14 lg:mt-20">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 font-mono-tech text-[0.66rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
          <GraduationCap className="h-4 w-4" />
          <span>VERIFIED ACADEMIC &amp; EDUCATIONAL IDENTITY</span>
        </div>
        <span className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
          03 ACADEMIC MILESTONES
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {EDUCATION_RECORDS.map((edu, idx) => {
          const isPrimary = idx === 0;
          return (
            <motion.article
              key={edu.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                delay: 0.06 * idx,
                duration: 0.55,
                ease: MOTION_PRINCIPLES.easeCinematic,
              }}
              className={`surface-glass relative overflow-hidden rounded-3xl p-5 sm:p-6 ${
                isPrimary
                  ? "border-[var(--border-accent)] lg:col-span-6"
                  : "lg:col-span-3"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.16em] text-[var(--accent-ink)]">
                  {edu.period}
                </span>
                <span className="font-mono-tech inline-flex items-center gap-1 rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-2.5 py-1 text-[0.6rem] font-semibold text-[var(--accent-ink)]">
                  <Award className="h-3 w-3" />
                  {edu.result}
                </span>
              </div>

              <h3 className="font-display mt-4 text-lg font-bold leading-snug text-[var(--ink-primary)] sm:text-xl">
                {edu.degree}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[var(--accent-ink)] sm:text-sm">
                {edu.discipline}
              </p>

              <div className="mt-3 flex items-start gap-1.5 text-xs text-[var(--ink-secondary)]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" />
                <span>
                  {edu.institution}, {edu.location}
                </span>
              </div>

              <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                <ul className="space-y-1.5">
                  {edu.highlights.map((item) => (
                    <li
                      key={item}
                      className="text-xs leading-relaxed text-[var(--ink-secondary)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
