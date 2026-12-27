"use client";

import React from "react";
import {
  Box,
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Globe,
  Layers,
  Palette,
  Send,
  Server,
  Smartphone,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";

const ICON_BY_NAME: Record<string, React.ComponentType<{ className?: string }>> = {
  Java: Cpu,
  Python: Terminal,
  Dart: Zap,
  JavaScript: Braces,
  TypeScript: FileCode2,
  React: Layers,
  "Next.js": Globe,
  HTML5: Code2,
  CSS3: Palette,
  "Tailwind CSS": Palette,
  Flutter: Smartphone,
  "React Native": Smartphone,
  "Node.js": Server,
  "REST APIs": Workflow,
  Firebase: Flame,
  Supabase: Database,
  PostgreSQL: Database,
  "Supabase Database": Database,
  Redis: Zap,
  "Firebase Firestore": Flame,
  Linux: Terminal,
  Docker: Box,
  VPS: Server,
  Git: GitBranch,
  GitHub: GitBranch,
  "GitHub Actions": Workflow,
  "CI/CD": Workflow,
  Vercel: Cloud,
  Render: Cloud,
  "VS Code": Code2,
  "Android Studio": Smartphone,
  Postman: Send,
  Figma: Palette,
};

const MONOGRAM_BY_NAME: Record<string, string> = {
  Java: "JV",
  Python: "PY",
  Dart: "DT",
  JavaScript: "JS",
  TypeScript: "TS",
  React: "RC",
  "Next.js": "NX",
  HTML5: "H5",
  CSS3: "C3",
  "Tailwind CSS": "TW",
  Flutter: "FL",
  "React Native": "RN",
  "Node.js": "ND",
  "REST APIs": "API",
  Firebase: "FB",
  Supabase: "SB",
  PostgreSQL: "PG",
  "Supabase Database": "SDB",
  Redis: "RD",
  "Firebase Firestore": "FS",
  Linux: "LX",
  Docker: "DK",
  VPS: "VPS",
  Git: "GIT",
  GitHub: "GH",
  "GitHub Actions": "GHA",
  "CI/CD": "CI",
  Vercel: "VC",
  Render: "RN",
  "VS Code": "VS",
  "Android Studio": "AS",
  Postman: "PM",
  Figma: "FG",
};

interface TechEmblemProps {
  name: string;
  active?: boolean;
}

/**
 * TechEmblem
 * Brushed metallic-chrome 3D bevel token pairing crisp Lucide geometry with
 * a subtle precision monogram badge, adapting cleanly to dark and light themes.
 */
export function TechEmblem({ name, active = false }: TechEmblemProps) {
  const Icon = ICON_BY_NAME[name] ?? Code2;
  const monogram = MONOGRAM_BY_NAME[name] ?? name.slice(0, 2).toUpperCase();

  return (
    <div
      className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 ${
        active
          ? "border-[var(--border-accent)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] shadow-[var(--glow-accent)] scale-105"
          : "border-[var(--border-strong)] bg-gradient-to-br from-[var(--bg-surface-strong)] to-[var(--bg-elevated)] text-[var(--ink-primary)] shadow-[var(--shadow-surface)] group-hover:border-[var(--border-accent)] group-hover:scale-105"
      }`}
    >
      {/* Top Metallic Specular Highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-1.5 top-1 h-px rounded-full bg-[var(--border-specular)]"
      />
      <Icon className="h-5 w-5" />
      <span
        className={`font-mono-tech absolute -bottom-1.5 -right-1.5 rounded-md border px-1 py-[1px] text-[0.5rem] font-bold leading-none tracking-[0.06em] ${
          active
            ? "border-[var(--border-accent)] bg-[var(--bg-canvas)] text-[var(--accent-ink)]"
            : "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)]"
        }`}
      >
        {monogram}
      </span>
    </div>
  );
}
