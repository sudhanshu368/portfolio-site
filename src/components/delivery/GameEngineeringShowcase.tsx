"use client";

import React, { useEffect, useRef, useState } from "react";
import { Box, CheckCircle2, Gamepad2, Layers } from "lucide-react";
import { GAME_ENGINEERING_DATA } from "@/lib/delivery-data";
import { useTheme } from "@/components/theme/ThemeProvider";

type GameMode = "2d" | "3d";

interface Entity2D {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hitFlash: number;
}

export function GameEngineeringShowcase() {
  const { theme, mounted } = useTheme();
  const [mode, setMode] = useState<GameMode>("3d");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let angle = 0;

    const entities: Entity2D[] = Array.from({ length: 7 }, (_, i) => ({
      x: 50 + i * 32,
      y: 45 + (i % 3) * 35,
      vx: (i % 2 === 0 ? 1 : -1) * (1.1 + i * 0.14),
      vy: (i % 3 === 0 ? 1 : -1) * (0.95 + i * 0.12),
      r: 8 + (i % 3) * 4,
      hitFlash: 0,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(200, rect.width);
      height = Math.max(180, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const activeTheme = mounted ? theme : "dark";
    const accent = activeTheme === "dark" ? "#c8ff00" : "#4c7a00";
    const wire = activeTheme === "dark" ? "rgba(226,232,240,0.45)" : "rgba(15,23,42,0.38)";
    const fillSoft = activeTheme === "dark" ? "rgba(200,255,0,0.14)" : "rgba(145,209,0,0.22)";

    // Octahedron / Cube 3D vertices & edges for crisp lightweight 3D projection
    const vertices: [number, number, number][] = [
      [-1, -1, -1],
      [1, -1, -1],
      [1, 1, -1],
      [-1, 1, -1],
      [-1, -1, 1],
      [1, -1, 1],
      [1, 1, 1],
      [-1, 1, 1],
    ];
    const edges: [number, number][] = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      if (mode === "2d") {
        // 2D Physics & Collision Loop
        for (let i = 0; i < entities.length; i++) {
          const e = entities[i];
          if (!prefersReduced) {
            e.x += e.vx;
            e.y += e.vy;

            if (e.x - e.r < 8 || e.x + e.r > width - 8) {
              e.vx *= -1;
              e.x = Math.max(e.r + 8, Math.min(width - e.r - 8, e.x));
              e.hitFlash = 1;
            }
            if (e.y - e.r < 8 || e.y + e.r > height - 8) {
              e.vy *= -1;
              e.y = Math.max(e.r + 8, Math.min(height - e.r - 8, e.y));
              e.hitFlash = 1;
            }

            if (pointerRef.current.active) {
              const px = pointerRef.current.x * width;
              const py = pointerRef.current.y * height;
              const dx = e.x - px;
              const dy = e.y - py;
              const d = Math.hypot(dx, dy);
              if (d < 70 && d > 1) {
                e.vx += (dx / d) * 0.25;
                e.vy += (dy / d) * 0.25;
              }
            }

            // Clamp velocity
            const speed = Math.hypot(e.vx, e.vy);
            if (speed > 2.6) {
              e.vx = (e.vx / speed) * 2.6;
              e.vy = (e.vy / speed) * 2.6;
            }
          }

          for (let j = i + 1; j < entities.length; j++) {
            const other = entities[j];
            const dist = Math.hypot(e.x - other.x, e.y - other.y);
            if (dist < e.r + other.r + 2) {
              e.hitFlash = 1;
              other.hitFlash = 1;
              const nx = (e.x - other.x) / Math.max(1, dist);
              const ny = (e.y - other.y) / Math.max(1, dist);
              e.vx += nx * 0.35;
              e.vy += ny * 0.35;
              other.vx -= nx * 0.35;
              other.vy -= ny * 0.35;
            }
          }

          e.hitFlash *= 0.92;

          ctx.beginPath();
          ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
          ctx.fillStyle = e.hitFlash > 0.2 ? accent : fillSoft;
          ctx.fill();
          ctx.strokeStyle = e.hitFlash > 0.2 ? accent : wire;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      } else {
        // Lightweight Real-Time 3D Matrix Projection
        if (!prefersReduced) {
          angle += 0.015;
        }
        const rx =
          angle * 0.65 + (pointerRef.current.active ? (pointerRef.current.y - 0.5) * 1.4 : 0);
        const ry =
          angle + (pointerRef.current.active ? (pointerRef.current.x - 0.5) * 1.8 : 0);

        const cosY = Math.cos(ry);
        const sinY = Math.sin(ry);
        const cosX = Math.cos(rx);
        const sinX = Math.sin(rx);
        const scale = Math.min(width, height) * 0.25;

        const projected = vertices.map(([vx, vy, vz]) => {
          const x1 = vx * cosY - vz * sinY;
          const z1 = vx * sinY + vz * cosY;
          const y2 = vy * cosX - z1 * sinX;
          const z2 = vy * sinX + z1 * cosX;
          const perspective = 3.2 / (3.2 - z2 * 0.65);
          return {
            px: width / 2 + x1 * scale * perspective,
            py: height / 2 + y2 * scale * perspective,
          };
        });

        ctx.strokeStyle = accent;
        ctx.lineWidth = 2;
        for (const [a, b] of edges) {
          ctx.beginPath();
          ctx.moveTo(projected[a].px, projected[a].py);
          ctx.lineTo(projected[b].px, projected[b].py);
          ctx.stroke();
        }

        for (const p of projected) {
          ctx.beginPath();
          ctx.arc(p.px, p.py, 4, 0, Math.PI * 2);
          ctx.fillStyle = accent;
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [mode, mounted, theme]);

  const currentData =
    mode === "2d" ? GAME_ENGINEERING_DATA.twoD : GAME_ENGINEERING_DATA.threeD;

  return (
    <div className="surface-glass mt-12 rounded-3xl p-5 sm:mt-16 sm:p-8 lg:p-10">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3 py-1">
            <Gamepad2 className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
            <span className="font-mono-tech text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent-ink)]">
              INTERACTIVE SIMULATION &amp; RENDERING
            </span>
          </div>

          <h3 className="font-display mt-3 text-[clamp(1.3rem,2.4vw,2.15rem)] font-extrabold tracking-[-0.02em] text-[var(--ink-primary)]">
            2D &amp; 3D GAME DEVELOPMENT
          </h3>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
            Exploring interactive mechanics, collision systems, spatial
            lighting, and real-time rendering—clearly distinguishing hands-on
            experience from the broader engine ecosystem.
          </p>
        </div>

        {/* 2D / 3D Interactive Mode Switcher */}
        <div
          role="tablist"
          aria-label="Game engineering modes"
          className="flex flex-wrap gap-2"
        >
          {(
            [
              { id: "2d", label: "2D Mechanics" },
              { id: "3d", label: "3D Spatial" },
            ] as const
          ).map((tab) => {
            const isSelected = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setMode(tab.id)}
                className={`min-h-[40px] rounded-full border px-4 py-1.5 font-mono-tech text-[0.65rem] uppercase tracking-[0.14em] transition-all cursor-pointer ${
                  isSelected
                    ? "border-[var(--border-accent)] bg-[var(--btn-primary-bg)] font-semibold text-[var(--btn-primary-fg)] shadow-[var(--glow-accent)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left: Live Interactive 2D/3D Simulation Canvas */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="font-mono-tech inline-flex items-center gap-1.5 text-[0.6rem] uppercase tracking-[0.16em] text-[var(--accent-ink)]">
                {mode === "2d" ? (
                  <Layers className="h-3.5 w-3.5" />
                ) : (
                  <Box className="h-3.5 w-3.5" />
                )}
                LIVE {mode.toUpperCase()} SANDBOX
              </span>
              <span className="font-mono-tech text-[0.58rem] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                MOVE POINTER TO INTERACT
              </span>
            </div>

            <canvas
              ref={canvasRef}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                pointerRef.current = {
                  x: (e.clientX - r.left) / Math.max(1, r.width),
                  y: (e.clientY - r.top) / Math.max(1, r.height),
                  active: true,
                };
              }}
              onPointerLeave={() => {
                pointerRef.current.active = false;
              }}
              className="h-[220px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/75 sm:h-[250px]"
            />
          </div>
        </div>

        {/* Right: Mode Pillars + Honest Experience vs Ecosystem Breakdown */}
        <div className="flex flex-col gap-5 lg:col-span-7">
          <div>
            <h4 className="font-display text-lg font-bold text-[var(--ink-primary)] sm:text-xl">
              {currentData.label}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
              {currentData.summary}
            </p>

            <div className="mt-4 grid grid-cols-1 gap-2 min-[380px]:grid-cols-2 sm:grid-cols-3">
              {currentData.pillars.map((pillar) => (
                <div
                  key={pillar}
                  className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 px-3 py-2 text-xs font-medium text-[var(--ink-primary)]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" />
                  <span>{pillar}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-soft)] p-4">
              <span className="font-mono-tech text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)]">
                HANDS-ON EXPERIENCE
              </span>
              <div className="mt-2.5 space-y-2">
                {GAME_ENGINEERING_DATA.personalExperienceStack.map((item) => (
                  <div key={item.name}>
                    <p className="font-display text-xs font-bold text-[var(--ink-primary)]">
                      {item.name}
                    </p>
                    <p className="text-[0.72rem] text-[var(--ink-secondary)]">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-4">
              <span className="font-mono-tech text-[0.6rem] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                BROADER ENGINE ECOSYSTEM
              </span>
              <p className="mt-1 text-[0.72rem] text-[var(--ink-secondary)]">
                Industry ecosystem tooling referenced for architecture context:
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {GAME_ENGINEERING_DATA.broaderEcosystem.map((engine) => (
                  <span
                    key={engine}
                    className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-[0.62rem] text-[var(--ink-primary)]"
                  >
                    {engine}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
