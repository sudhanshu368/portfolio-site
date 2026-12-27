"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Loader2,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
} from "lucide-react";
import { BRAND_IDENTITY, MOTION_PRINCIPLES } from "@/lib/design-system";
import { withBasePath } from "@/lib/assets";
import { KineticText } from "@/components/typography/KineticText";

const ENQUIRY_CATEGORIES = [
  "Mobile App Development",
  "Website Development",
  "E-commerce Application",
  "ERP / CRM Software",
  "Custom Software Development",
  "Game Development",
  "AI Automation",
  "Existing App / Software Query",
  "Other",
] as const;

const ACCEPTED_ENGAGEMENTS = [
  "Mobile Applications (Android, iOS & Flutter)",
  "Modern Web Platforms & Websites",
  "E-Commerce & Booking Systems",
  "ERP, CRM & Operational Dashboards",
  "Custom Business Workflow Software",
  "2D / 3D Interactive Game Projects",
] as const;

const EMAIL_REGEX = /^[^\s@<>()[\]\\,;:\s@"]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  enquiryType: string;
  budget: string;
  projectDescription: string;
  companyWebsite: string; // honeypot
}

const INITIAL_FORM: FormState = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  enquiryType: "Mobile App Development",
  budget: "",
  projectDescription: "",
  companyWebsite: "",
};

type SubmitStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string; confirmationSent?: boolean }
  | { state: "error"; message: string };

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });
  const [formStartedAt, setFormStartedAt] = useState<number>(0);

  useEffect(() => {
    setFormStartedAt(Date.now());
  }, []);

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
    if (status.state === "error" || status.state === "success") {
      setStatus({ state: "idle" });
    }
  };

  const validateClient = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = "Enter your full name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!ENQUIRY_CATEGORIES.includes(form.enquiryType as (typeof ENQUIRY_CATEGORIES)[number])) {
      nextErrors.enquiryType = "Select an enquiry category.";
    }
    if (form.projectDescription.trim().length < 15) {
      nextErrors.projectDescription =
        "Share at least 15 characters describing your app or software scope.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status.state === "submitting") return;
    if (!validateClient()) return;

    setStatus({ state: "submitting" });

    try {
      const endpoint = withBasePath("/api/contact/");
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          formStartedAt,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
        confirmationSent?: boolean;
      };

      if (!response.ok || !data.ok) {
        setStatus({
          state: "error",
          message:
            data.error ??
            "Could not deliver your enquiry right now. Please reach out directly by email.",
        });
        return;
      }

      setStatus({
        state: "success",
        message:
          data.message ??
          "Thank you! Your app or software enquiry has been delivered.",
        confirmationSent: data.confirmationSent,
      });
      setForm(INITIAL_FORM);
      setFormStartedAt(Date.now());
    } catch {
      setStatus({
        state: "error",
        message:
          "Network error while sending your enquiry. Please verify your connection or use direct email.",
      });
    }
  };

  const inputBaseClass =
    "mt-1.5 w-full rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--border-accent)] focus:outline-none";

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: MOTION_PRINCIPLES.easeCinematic }}
          className="mb-5 flex flex-wrap items-center gap-3"
        >
          <span className="light-sweep-container inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 backdrop-blur-md">
            <Mail className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
            <span className="font-mono-tech text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--accent-ink)]">
              09 // SOFTWARE &amp; APP ENQUIRIES
            </span>
          </span>
        </motion.div>

        {/* Character-by-Character Main Heading */}
        <div className="w-full [container-type:inline-size]">
          <KineticText
            as="h2"
            text="START A SOFTWARE ENQUIRY."
            mode="chars"
            triggerOnView
            chromeGradient
            lightSweep
            className="font-display text-[clamp(1.5rem,6cqw,4.3rem)] font-extrabold leading-[0.98] tracking-[-0.025em]"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left Column: Enquiry Scope & Direct Channels */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="surface-glass rounded-3xl p-6 sm:p-8">
              <span className="font-mono-tech text-[0.64rem] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                PROJECT SCOPE &amp; COLLABORATION
              </span>
              <h3 className="font-display mt-2 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                Discuss App, Web, ERP or Custom Software Ideas
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                Reach out for product builds, feature extensions on existing apps,
                custom business software, e-commerce workflows, interactive games,
                or AI-assisted automation tooling.
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
                {ACCEPTED_ENGAGEMENTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs text-[var(--ink-primary)] sm:text-[0.84rem]"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-glass rounded-3xl p-6">
              <div className="space-y-3.5 text-xs">
                <a
                  href={`mailto:${BRAND_IDENTITY.email}`}
                  className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)]"
                >
                  <span className="inline-flex min-w-0 items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent-ink)]" />
                    <span className="truncate font-medium">{BRAND_IDENTITY.email}</span>
                  </span>
                </a>

                <a
                  href={BRAND_IDENTITY.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)]"
                >
                  <span className="inline-flex min-w-0 items-center gap-2.5">
                    <Github className="h-4 w-4 shrink-0 text-[var(--accent-ink)]" />
                    <span className="truncate font-medium">github.com/sudhanshu368</span>
                  </span>
                </a>

                <div className="flex items-center gap-2.5 px-1 text-[var(--ink-muted)]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" />
                  <span>{BRAND_IDENTITY.location} · {BRAND_IDENTITY.title}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Resend Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-glass rounded-3xl p-6 sm:p-8"
            >
              {/* Hidden Anti-Spam Honeypot */}
              <div aria-hidden="true" className="sr-only">
                <label htmlFor="companyWebsite">Website</label>
                <input
                  id="companyWebsite"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.companyWebsite}
                  onChange={(e) => updateField("companyWebsite", e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="font-mono-tech block text-[0.65rem] uppercase tracking-[0.16em] text-[var(--ink-secondary)]"
                  >
                    Full Name <span className="text-[var(--accent-ink)]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={form.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    className={inputBaseClass}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-500">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono-tech block text-[0.65rem] uppercase tracking-[0.16em] text-[var(--ink-secondary)]"
                  >
                    Email Address <span className="text-[var(--accent-ink)]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    className={inputBaseClass}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="font-mono-tech block text-[0.65rem] uppercase tracking-[0.16em] text-[var(--ink-secondary)]"
                  >
                    Phone Number (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 ..."
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className={inputBaseClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="font-mono-tech block text-[0.65rem] uppercase tracking-[0.16em] text-[var(--ink-secondary)]"
                  >
                    Company / Business Name (Optional)
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    placeholder="Organization or venture"
                    value={form.company}
                    onChange={(e) => updateField("company", e.target.value)}
                    className={inputBaseClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-enquiryType"
                    className="font-mono-tech block text-[0.65rem] uppercase tracking-[0.16em] text-[var(--ink-secondary)]"
                  >
                    Enquiry Type <span className="text-[var(--accent-ink)]">*</span>
                  </label>
                  <select
                    id="contact-enquiryType"
                    name="enquiryType"
                    value={form.enquiryType}
                    onChange={(e) => updateField("enquiryType", e.target.value)}
                    aria-invalid={Boolean(errors.enquiryType)}
                    className={inputBaseClass}
                  >
                    {ENQUIRY_CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  {errors.enquiryType && (
                    <p className="mt-1 text-xs text-red-500">{errors.enquiryType}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="font-mono-tech block text-[0.65rem] uppercase tracking-[0.16em] text-[var(--ink-secondary)]"
                  >
                    Project Budget (Optional)
                  </label>
                  <input
                    id="contact-budget"
                    name="budget"
                    type="text"
                    placeholder="e.g. Flexible / Milestone-based"
                    value={form.budget}
                    onChange={(e) => updateField("budget", e.target.value)}
                    className={inputBaseClass}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-description"
                  className="font-mono-tech block text-[0.65rem] uppercase tracking-[0.16em] text-[var(--ink-secondary)]"
                >
                  Project Description <span className="text-[var(--accent-ink)]">*</span>
                </label>
                <textarea
                  id="contact-description"
                  name="projectDescription"
                  rows={5}
                  required
                  placeholder="Describe your app or software goals, target platforms (Mobile/Web/ERP/Game), and any existing query or timeline..."
                  value={form.projectDescription}
                  onChange={(e) => updateField("projectDescription", e.target.value)}
                  aria-invalid={Boolean(errors.projectDescription)}
                  className={`${inputBaseClass} resize-y`}
                />
                {errors.projectDescription && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.projectDescription}
                  </p>
                )}
              </div>

              {/* Status Feedback Banner */}
              {status.state === "success" && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-soft)] p-4 text-xs text-[var(--ink-primary)] sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ink)]" />
                  <div>
                    <p className="font-semibold">{status.message}</p>
                    {status.confirmationSent && (
                      <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                        A confirmation copy was also dispatched to your email address.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {status.state === "error" && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2.5 rounded-2xl border border-red-500/40 bg-red-500/10 p-4 text-xs text-[var(--ink-primary)] sm:text-sm"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                  <p>{status.message}</p>
                </div>
              )}

              <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div className="inline-flex items-center gap-2 font-mono-tech text-[0.6rem] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                  <span>Server-Side Resend Delivery</span>
                </div>

                <button
                  type="submit"
                  disabled={status.state === "submitting"}
                  data-cursor="button"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--btn-primary-fg)] shadow-[var(--glow-accent)] transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto cursor-pointer"
                >
                  {status.state === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      <span>Send Project Enquiry</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
