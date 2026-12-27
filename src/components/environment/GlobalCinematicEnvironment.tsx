"use client";

import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { usePathname } from "next/navigation";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import type { ThemeMode } from "@/lib/design-system";
import { useTheme } from "@/components/theme/ThemeProvider";
import { SECTION_MOODS, type SectionMoodId } from "@/lib/environment-moods";
import {
  MultiDepthParticles,
  ShaderAtmosphere,
} from "@/components/environment/ShaderAtmosphere";

class GlobalWebGLBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function createMetallicSShape(): THREE.Shape {
  const shape = new THREE.Shape();
  shape.moveTo(0.82, 1.32);
  shape.bezierCurveTo(0.45, 1.62, -0.35, 1.66, -0.78, 1.28);
  shape.bezierCurveTo(-1.12, 0.98, -1.16, 0.44, -0.82, 0.14);
  shape.bezierCurveTo(-0.54, -0.1, 0.08, -0.16, 0.42, -0.32);
  shape.bezierCurveTo(0.66, -0.43, 0.72, -0.72, 0.52, -0.92);
  shape.bezierCurveTo(0.28, -1.14, -0.26, -1.14, -0.66, -0.86);
  shape.lineTo(-0.98, -1.24);
  shape.bezierCurveTo(-0.46, -1.66, 0.42, -1.66, 0.88, -1.26);
  shape.bezierCurveTo(1.24, -0.94, 1.24, -0.34, 0.86, -0.02);
  shape.bezierCurveTo(0.56, 0.22, -0.08, 0.26, -0.42, 0.42);
  shape.bezierCurveTo(-0.64, 0.52, -0.64, 0.82, -0.42, 0.98);
  shape.bezierCurveTo(-0.18, 1.14, 0.3, 1.12, 0.58, 0.9);
  shape.lineTo(0.82, 1.32);
  return shape;
}

function createEnergySpineCurve(zOffset: number): THREE.CatmullRomCurve3 {
  return new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.66, 1.12, zOffset),
    new THREE.Vector3(0.05, 1.32, zOffset + (zOffset > 0 ? 0.04 : -0.04)),
    new THREE.Vector3(-0.64, 0.95, zOffset),
    new THREE.Vector3(-0.62, 0.32, zOffset),
    new THREE.Vector3(0.04, 0.02, zOffset + (zOffset > 0 ? 0.02 : -0.02)),
    new THREE.Vector3(0.72, -0.28, zOffset),
    new THREE.Vector3(0.7, -0.95, zOffset),
    new THREE.Vector3(0.0, -1.32, zOffset + (zOffset > 0 ? 0.04 : -0.04)),
    new THREE.Vector3(-0.78, -1.04, zOffset),
  ]);
}

function createSoftHaloTexture(inner: string, mid: string): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const g = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  g.addColorStop(0, inner);
  g.addColorStop(0.45, mid);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function CinematicLightingRig({
  theme,
  moodId,
  pointer,
  reducedMotion,
}: {
  theme: ThemeMode;
  moodId: SectionMoodId;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}) {
  const spotRef = useRef<THREE.SpotLight>(null);
  const sweepDirRef = useRef<THREE.DirectionalLight>(null);
  const rimRef = useRef<THREE.PointLight>(null);
  const isDark = theme === "dark";
  const palette = SECTION_MOODS[moodId][theme];
  const targetAccent = useMemo(() => new THREE.Color(), []);

  useFrame((state, delta) => {
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    targetAccent.set(palette.accent);

    if (spotRef.current) {
      spotRef.current.color.lerp(targetAccent, Math.min(1, delta * 3));
      spotRef.current.position.x = THREE.MathUtils.lerp(
        spotRef.current.position.x,
        -3.5 + pointer.current.x * 2.4 + Math.sin(t * 0.35) * 1.1,
        Math.min(1, delta * 2.5)
      );
      spotRef.current.position.y = THREE.MathUtils.lerp(
        spotRef.current.position.y,
        4.2 - pointer.current.y * 1.8 + Math.cos(t * 0.28) * 0.8,
        Math.min(1, delta * 2.5)
      );
    }

    if (sweepDirRef.current) {
      sweepDirRef.current.position.x = 4.2 + Math.sin(t * 0.42) * 2.2;
      sweepDirRef.current.position.y = 5.5 + Math.cos(t * 0.3) * 1.4;
    }

    if (rimRef.current) {
      rimRef.current.color.lerp(targetAccent, Math.min(1, delta * 3));
    }
  });

  return (
    <>
      <ambientLight intensity={isDark ? 0.36 : 0.88} />
      <directionalLight
        ref={sweepDirRef}
        position={[4.5, 6.2, 5.5]}
        intensity={isDark ? 2.5 : 2.9}
        color={isDark ? "#ffffff" : "#fffef8"}
      />
      <spotLight
        ref={spotRef}
        position={[-4.0, 4.2, 4.0]}
        angle={0.5}
        penumbra={0.85}
        intensity={isDark ? 4.0 : 2.4}
        color={palette.accent}
      />
      <pointLight
        ref={rimRef}
        position={[3.4, -2.5, -2.5]}
        intensity={isDark ? 2.2 : 1.5}
        color={palette.accent}
      />

      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 0.2]}>
          <Lightformer
            form="rect"
            intensity={isDark ? 3.8 : 4.4}
            color="#ffffff"
            scale={[10, 4, 1]}
            position={[0, 5, -5]}
          />
          <Lightformer
            form="rect"
            intensity={isDark ? 3.0 : 2.0}
            color="#c8ff00"
            scale={[6, 2.2, 1]}
            position={[-6, 1, 2]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            form="ring"
            intensity={isDark ? 2.4 : 2.9}
            color="#e2e8f0"
            scale={5}
            position={[5, -2, 3]}
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#94a3b8"
            scale={[12, 2, 1]}
            position={[0, -5, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
        </group>
      </Environment>
    </>
  );
}

function HeroSculptureGroup({
  theme,
  moodId,
  showHeroS,
  isMobile,
  pointer,
  scrollYRef,
  reducedMotion,
}: {
  theme: ThemeMode;
  moodId: SectionMoodId;
  showHeroS: boolean;
  isMobile: boolean;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  scrollYRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  const { viewport } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const spinRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const midRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  const sGeometry = useMemo(() => {
    const geom = new THREE.ExtrudeGeometry(createMetallicSShape(), {
      depth: 0.36,
      bevelEnabled: true,
      bevelSegments: 12,
      steps: 2,
      bevelSize: 0.068,
      bevelThickness: 0.095,
      curveSegments: 52,
    });
    geom.center();
    geom.computeVertexNormals();
    return geom;
  }, []);

  const frontSpineGeometry = useMemo(
    () => new THREE.TubeGeometry(createEnergySpineCurve(0.28), 96, 0.02, 12, false),
    []
  );
  const backSpineGeometry = useMemo(
    () => new THREE.TubeGeometry(createEnergySpineCurve(-0.28), 96, 0.018, 12, false),
    []
  );

  const isDark = theme === "dark";
  const auraTexture = useMemo(
    () =>
      createSoftHaloTexture(
        isDark ? "rgba(200, 255, 0, 0.22)" : "rgba(132, 204, 22, 0.2)",
        isDark ? "rgba(200, 255, 0, 0.06)" : "rgba(132, 204, 22, 0.05)"
      ),
    [isDark]
  );

  useEffect(() => {
    return () => {
      sGeometry.dispose();
      frontSpineGeometry.dispose();
      backSpineGeometry.dispose();
    };
  }, [sGeometry, frontSpineGeometry, backSpineGeometry]);

  useEffect(() => {
    return () => {
      auraTexture?.dispose();
    };
  }, [auraTexture]);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    if (!showHeroS) {
      rootRef.current.visible = false;
      return;
    }

    const vh = typeof window !== "undefined" ? Math.max(1, window.innerHeight) : 900;
    const scrollProgress = scrollYRef.current / vh;

    // Hide cleanly once scrolled completely past the Hero viewport
    if (scrollProgress > 1.35) {
      rootRef.current.visible = false;
      return;
    }
    rootRef.current.visible = true;

    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    const scrollWorldY = scrollProgress * viewport.height;

    const baseX = isMobile ? 0 : viewport.width * 0.225;
    const baseY = isMobile ? viewport.height * 0.235 : 0.03;
    const targetScale = isMobile
      ? Math.min(0.55, Math.max(0.42, viewport.width * 0.13))
      : Math.min(0.88, Math.max(0.7, viewport.width * 0.08));

    rootRef.current.position.set(baseX, baseY + scrollWorldY, 0);
    rootRef.current.scale.setScalar(targetScale);

    if (spinRef.current) {
      const targetY = pointer.current.x * 0.45 + Math.sin(t * 0.55) * 0.18;
      const targetX = -pointer.current.y * 0.24 + Math.cos(t * 0.45) * 0.07;
      spinRef.current.rotation.y = THREE.MathUtils.lerp(
        spinRef.current.rotation.y,
        targetY,
        Math.min(1, delta * 3.8)
      );
      spinRef.current.rotation.x = THREE.MathUtils.lerp(
        spinRef.current.rotation.x,
        targetX,
        Math.min(1, delta * 3.8)
      );
    }

    if (outerRingRef.current && !reducedMotion) {
      outerRingRef.current.rotation.z = t * 0.2;
      outerRingRef.current.rotation.x = Math.PI * 0.36 + Math.sin(t * 0.35) * 0.09;
    }
    if (midRingRef.current && !reducedMotion) {
      midRingRef.current.rotation.z = -t * 0.26;
      midRingRef.current.rotation.y = t * 0.14;
    }
    if (innerRingRef.current && !reducedMotion) {
      innerRingRef.current.rotation.x = -Math.PI * 0.22 + t * 0.18;
      innerRingRef.current.rotation.y = -t * 0.22;
    }
  });

  const chromeColor = isDark ? "#e4eaf4" : "#1c2330";
  const ringColor = isDark ? "#96a0b3" : "#475569";
  const accentColor = SECTION_MOODS[moodId][theme].accent;

  return (
    <group ref={rootRef}>
      {auraTexture && (
        <sprite position={[0, 0, -1.6]} scale={[5.4, 5.4, 1]}>
          <spriteMaterial
            map={auraTexture}
            transparent
            depthWrite={false}
            blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
          />
        </sprite>
      )}

      <Float
        speed={reducedMotion ? 0 : 1.7}
        rotationIntensity={reducedMotion ? 0 : 0.2}
        floatIntensity={reducedMotion ? 0 : 0.4}
      >
        <group ref={spinRef}>
          <mesh geometry={sGeometry}>
            <meshPhysicalMaterial
              color={chromeColor}
              metalness={0.98}
              roughness={isDark ? 0.09 : 0.16}
              clearcoat={1}
              clearcoatRoughness={0.07}
              reflectivity={1}
              iridescence={0.32}
              iridescenceIOR={1.35}
              envMapIntensity={isDark ? 1.85 : 1.45}
            />
          </mesh>

          <mesh geometry={frontSpineGeometry}>
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={isDark ? 2.1 : 1.1}
              roughness={0.2}
              metalness={0.2}
            />
          </mesh>
          <mesh geometry={backSpineGeometry}>
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={isDark ? 1.5 : 0.8}
              roughness={0.25}
              metalness={0.2}
            />
          </mesh>

          <mesh ref={outerRingRef} rotation={[Math.PI * 0.36, 0.2, 0]}>
            <torusGeometry args={[1.74, 0.012, 14, 110]} />
            <meshStandardMaterial
              color={ringColor}
              metalness={0.94}
              roughness={0.16}
              envMapIntensity={1.5}
            />
          </mesh>

          <mesh ref={midRingRef} rotation={[-Math.PI * 0.28, 0.4, 0]}>
            <torusGeometry args={[1.48, 0.01, 14, 96]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={isDark ? 1.3 : 0.65}
              metalness={0.65}
              roughness={0.22}
            />
          </mesh>

          <mesh ref={innerRingRef} rotation={[Math.PI * 0.18, -0.5, 0.3]}>
            <torusGeometry args={[1.22, 0.008, 12, 84]} />
            <meshStandardMaterial
              color={ringColor}
              metalness={0.92}
              roughness={0.18}
              transparent
              opacity={0.72}
            />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

const ARTIFACT_NODES = [
  { pos: [-4.6, 2.3, -3.2] as [number, number, number], scale: 0.38, speed: 0.22 },
  { pos: [4.8, -2.1, -3.8] as [number, number, number], scale: 0.44, speed: -0.18 },
  { pos: [-3.9, -2.4, -2.6] as [number, number, number], scale: 0.3, speed: 0.28 },
  { pos: [3.2, 2.6, -4.2] as [number, number, number], scale: 0.34, speed: -0.24 },
] as const;

function AmbientFloatingArtifacts({
  theme,
  moodId,
  scrollNorm,
  reducedMotion,
}: {
  theme: ThemeMode;
  moodId: SectionMoodId;
  scrollNorm: React.MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  const refs = useRef<(THREE.Group | null)[]>([]);
  const isDark = theme === "dark";
  const chromeColor = isDark ? "#b8c2d4" : "#374151";
  const accentColor = SECTION_MOODS[moodId][theme].accent;

  useFrame((state, delta) => {
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    refs.current.forEach((group, idx) => {
      if (!group) return;
      const cfg = ARTIFACT_NODES[idx];
      if (!reducedMotion) {
        group.rotation.x = t * cfg.speed * 0.7;
        group.rotation.y = t * cfg.speed;
      }
      const targetY =
        cfg.pos[1] +
        Math.sin(t * 0.45 + idx) * 0.25 +
        (scrollNorm.current - 0.5) * (idx % 2 === 0 ? 1.2 : -1.2);
      group.position.y = THREE.MathUtils.lerp(
        group.position.y,
        targetY,
        Math.min(1, delta * 2.5)
      );
    });
  });

  return (
    <group>
      {ARTIFACT_NODES.map((cfg, idx) => (
        <group
          key={idx}
          ref={(el) => {
            refs.current[idx] = el;
          }}
          position={cfg.pos}
          scale={cfg.scale}
        >
          <mesh>
            <octahedronGeometry args={[0.9, 0]} />
            <meshPhysicalMaterial
              color={chromeColor}
              metalness={0.94}
              roughness={0.18}
              transparent
              opacity={isDark ? 0.42 : 0.34}
            />
          </mesh>
          <mesh scale={1.35}>
            <torusGeometry args={[0.95, 0.025, 10, 48]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={isDark ? 0.75 : 0.35}
              transparent
              opacity={0.48}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function FallbackAtmosphere({ theme }: { theme: ThemeMode }) {
  const isDark = theme === "dark";
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background: isDark
          ? "radial-gradient(circle at 65% 30%, rgba(200,255,0,0.12), #040507 62%)"
          : "radial-gradient(circle at 65% 30%, rgba(168,230,0,0.18), #eef0ea 64%)",
      }}
    >
      <div className="architectural-grid absolute inset-0 opacity-60" />
    </div>
  );
}

export function GlobalCinematicEnvironment() {
  const { theme, mounted } = useTheme();
  const pathname = usePathname();
  const [moodId, setMoodId] = useState<SectionMoodId>("hero");
  const [canRenderWebGL, setCanRenderWebGL] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const pointer = useRef({ x: 0, y: 0 });
  const scrollYRef = useRef(0);
  const scrollNorm = useRef(0);

  const activeTheme: ThemeMode = mounted ? theme : "dark";
  const showHeroS = pathname === "/" || pathname === "";

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      const gl =
        c.getContext("webgl2") ||
        c.getContext("webgl") ||
        c.getContext("experimental-webgl");
      if (!gl) setCanRenderWebGL(false);
    } catch {
      setCanRenderWebGL(false);
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMq);

    const onResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    onResize();
    window.addEventListener("resize", onResize);

    return () => {
      mq.removeEventListener("change", onMq);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointer.current.y = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const onScroll = () => {
      scrollYRef.current = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollNorm.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      if (pathname?.startsWith("/projects")) {
        setMoodId("case-study");
        return;
      }
      if (pathname?.startsWith("/services")) {
        setMoodId("capabilities");
        return;
      }
      if (pathname?.startsWith("/hire-me")) {
        setMoodId("contact");
        return;
      }
      if (pathname?.startsWith("/insights")) {
        setMoodId("philosophy");
        return;
      }

      const sectionOrder: SectionMoodId[] = [
        "hero",
        "about",
        "philosophy",
        "capabilities",
        "ecosystem",
        "projects",
        "journey",
        "delivery",
        "contact",
      ];
      let resolved: SectionMoodId = "hero";
      const offset = window.innerHeight * 0.42;
      for (const id of sectionOrder) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            resolved = id;
          }
        }
      }
      setMoodId(resolved);
    };

    const onDomainPulse = (e: Event) => {
      const detail = (e as CustomEvent<{ x?: string; y?: string }>).detail;
      if (detail?.x) {
        const px = parseFloat(detail.x) / 100;
        if (!Number.isNaN(px)) pointer.current.x = (px - 0.5) * 2;
      }
      if (detail?.y) {
        const py = parseFloat(detail.y) / 100;
        if (!Number.isNaN(py)) pointer.current.y = (py - 0.5) * 2;
      }
    };

    onScroll();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("portfolio:domain-pulse", onDomainPulse);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("portfolio:domain-pulse", onDomainPulse);
    };
  }, [pathname]);

  if (!canRenderWebGL) {
    return <FallbackAtmosphere theme={activeTheme} />;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <GlobalWebGLBoundary fallback={<FallbackAtmosphere theme={activeTheme} />}>
        <Canvas
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          camera={{ position: [0, 0, 7.6], fov: 38 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: "high-performance",
          }}
          className="h-full w-full"
        >
          <ShaderAtmosphere
            theme={activeTheme}
            moodId={moodId}
            pointer={pointer}
            scrollNorm={scrollNorm}
            reducedMotion={reducedMotion}
          />
          <CinematicLightingRig
            theme={activeTheme}
            moodId={moodId}
            pointer={pointer}
            reducedMotion={reducedMotion}
          />
          <MultiDepthParticles
            theme={activeTheme}
            moodId={moodId}
            isMobile={isMobile}
            pointer={pointer}
            reducedMotion={reducedMotion}
          />
          <AmbientFloatingArtifacts
            theme={activeTheme}
            moodId={moodId}
            scrollNorm={scrollNorm}
            reducedMotion={reducedMotion}
          />
          <HeroSculptureGroup
            theme={activeTheme}
            moodId={moodId}
            showHeroS={showHeroS}
            isMobile={isMobile}
            pointer={pointer}
            scrollYRef={scrollYRef}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </GlobalWebGLBoundary>

      {/* Subtle Crisp Architectural Coordinate Grid Overlay */}
      <div className="architectural-grid pointer-events-none absolute inset-0 opacity-45" />
    </div>
  );
}
