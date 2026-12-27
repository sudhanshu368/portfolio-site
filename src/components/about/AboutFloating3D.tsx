"use client";

import React, { useEffect, useRef } from "react";
import type { ThemeMode } from "@/lib/design-system";

/**
 * AboutFloating3D
 * Lightweight real-time 3D-projected icosahedron & orbital rings rendered on
 * HTML5 2D canvas—preserving tactile interactive 3D depth inside the About
 * dossier without opening a second WebGL context.
 */
export function AboutFloating3D({ theme }: { theme: ThemeMode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });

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

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(120, rect.width);
      height = Math.max(120, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const isDark = theme === "dark";
    const accent = isDark ? "#c8ff00" : "#4c7a00";
    const chrome = isDark ? "rgba(226, 232, 240, 0.72)" : "rgba(15, 23, 42, 0.68)";

    // Octahedron + outer ring points
    const vertices: [number, number, number][] = [
      [0, 1.15, 0],
      [1.05, 0, 0],
      [0, 0, 1.05],
      [-1.05, 0, 0],
      [0, 0, -1.05],
      [0, -1.15, 0],
    ];
    const edges: [number, number][] = [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [5, 1], [5, 2], [5, 3], [5, 4],
      [1, 2], [2, 3], [3, 4], [4, 1],
    ];

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      if (!prefersReduced) angle += 0.016;

      const rx = angle * 0.55 + (pointerRef.current.active ? pointerRef.current.y * 0.8 : 0.3);
      const ry = angle + (pointerRef.current.active ? pointerRef.current.x * 1.1 : 0);

      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const scale = Math.min(width, height) * 0.32;

      const proj = vertices.map(([vx, vy, vz]) => {
        const x1 = vx * cosY - vz * sinY;
        const z1 = vx * sinY + vz * cosY;
        const y2 = vy * cosX - z1 * sinX;
        const z2 = vy * sinX + z1 * cosX;
        const p = 3.2 / (3.2 - z2 * 0.5);
        return {
          x: width / 2 + x1 * scale * p,
          y: height / 2 + y2 * scale * p,
        };
      });

      // Orbital ring
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.rotate(angle * 0.35);
      ctx.beginPath();
      ctx.ellipse(0, 0, scale * 1.38, scale * 0.52, 0.35, 0, Math.PI * 2);
      ctx.strokeStyle = chrome;
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.restore();

      // Wireframe Octahedron
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.75;
      for (const [a, b] of edges) {
        ctx.beginPath();
        ctx.moveTo(proj[a].x, proj[a].y);
        ctx.lineTo(proj[b].x, proj[b].y);
        ctx.stroke();
      }

      for (const p of proj) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [theme]);

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: (e.clientX - r.left) / Math.max(1, r.width) - 0.5,
          y: (e.clientY - r.top) / Math.max(1, r.height) - 0.5,
          active: true,
        };
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      className="h-full w-full"
      aria-label="Interactive 3D Architectural Polyhedron"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
