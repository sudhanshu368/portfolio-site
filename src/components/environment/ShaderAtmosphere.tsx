"use client";

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import type { ThemeMode } from "@/lib/design-system";
import type { SectionMoodId } from "@/lib/environment-moods";
import { SECTION_MOODS } from "@/lib/environment-moods";

const HAZE_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const HAZE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uIntensity;
  uniform float uIsDark;
  uniform vec2 uMouse;
  uniform vec3 uBaseColor;
  uniform vec3 uGlowA;
  uniform vec3 uGlowB;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.085;

    // Subtle organic smoke & volumetric drift
    vec2 flowUv = uv * vec2(2.6, 2.1) + vec2(t * 0.55, -t * 0.35 + uScroll * 0.45);
    float haze1 = fbm(flowUv);
    float haze2 = fbm(flowUv * 1.45 - vec2(t * 0.4, t * 0.25));
    float organicHaze = smoothstep(0.28, 0.88, haze1 * 0.62 + haze2 * 0.38);

    // Diagonal volumetric light scattering beams
    float beamCoord = (uv.x * 0.78 + uv.y * 0.52) - t * 0.18 + uScroll * 0.2;
    float beam = pow(max(0.0, sin(beamCoord * 5.2)), 4.0) * (0.45 + 0.55 * haze1);

    // Mouse-responsive radial spotlight
    float distToMouse = distance(uv, uMouse);
    float mouseSpot = smoothstep(0.62, 0.0, distToMouse);

    // Compose controlled atmospheric colors without washing out foreground text
    vec3 col = uBaseColor;
    float hazeStrength = mix(0.09, 0.14, uIsDark) * uIntensity;
    float beamStrength = mix(0.07, 0.11, uIsDark) * uIntensity;
    float spotStrength = mix(0.11, 0.16, uIsDark) * uIntensity;

    col = mix(col, uGlowB, organicHaze * 0.42);
    col += uGlowA * (organicHaze * hazeStrength);
    col += uGlowA * (beam * beamStrength);
    col += uGlowA * (mouseSpot * spotStrength);

    // Subtle studio vignette at outer edges
    float edgeDist = distance(uv, vec2(0.5, 0.48));
    float vignette = smoothstep(0.32, 0.95, edgeDist);
    col = mix(col, uBaseColor * mix(0.92, 0.65, uIsDark), vignette * 0.52);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function ShaderAtmosphere({
  theme,
  moodId,
  pointer,
  scrollNorm,
  reducedMotion,
}: {
  theme: ThemeMode;
  moodId: SectionMoodId;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  scrollNorm: React.MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  const { viewport } = useThree();
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uIntensity: { value: 1 },
      uIsDark: { value: 1 },
      uMouse: { value: new THREE.Vector2(0.62, 0.65) },
      uBaseColor: { value: new THREE.Color("#040507") },
      uGlowA: { value: new THREE.Color("#c8ff00") },
      uGlowB: { value: new THREE.Color("#1b2436") },
    }),
    []
  );

  const targetColors = useMemo(
    () => ({
      base: new THREE.Color("#040507"),
      glowA: new THREE.Color("#c8ff00"),
      glowB: new THREE.Color("#1b2436"),
    }),
    []
  );

  useFrame((state, delta) => {
    const mat = materialRef.current;
    if (!mat) return;

    const palette = SECTION_MOODS[moodId][theme];
    targetColors.base.set(palette.base);
    targetColors.glowA.set(palette.glowA);
    targetColors.glowB.set(palette.glowB);

    const lerpAmt = Math.min(1, delta * 2.8);
    mat.uniforms.uBaseColor.value.lerp(targetColors.base, lerpAmt);
    mat.uniforms.uGlowA.value.lerp(targetColors.glowA, lerpAmt);
    mat.uniforms.uGlowB.value.lerp(targetColors.glowB, lerpAmt);
    mat.uniforms.uIntensity.value = THREE.MathUtils.lerp(
      mat.uniforms.uIntensity.value,
      palette.intensity,
      lerpAmt
    );
    mat.uniforms.uIsDark.value = THREE.MathUtils.lerp(
      mat.uniforms.uIsDark.value,
      theme === "dark" ? 1 : 0,
      lerpAmt
    );

    if (!reducedMotion) {
      mat.uniforms.uTime.value = state.clock.getElapsedTime();
    }

    mat.uniforms.uScroll.value = THREE.MathUtils.lerp(
      mat.uniforms.uScroll.value,
      scrollNorm.current,
      Math.min(1, delta * 4.0)
    );

    // Convert normalized pointer [-1, 1] -> shader UV [0, 1]
    const targetMx = pointer.current.x * 0.5 + 0.5;
    const targetMy = 1.0 - (pointer.current.y * 0.5 + 0.5);
    mat.uniforms.uMouse.value.x = THREE.MathUtils.lerp(
      mat.uniforms.uMouse.value.x,
      targetMx,
      Math.min(1, delta * 3.2)
    );
    mat.uniforms.uMouse.value.y = THREE.MathUtils.lerp(
      mat.uniforms.uMouse.value.y,
      targetMy,
      Math.min(1, delta * 3.2)
    );
  });

  // Scale plane generously so it always covers frustum at z = -8
  const planeScaleX = Math.max(24, viewport.width * 2.4);
  const planeScaleY = Math.max(18, viewport.height * 2.4);

  return (
    <mesh position={[0, 0, -8]} renderOrder={-10}>
      <planeGeometry args={[planeScaleX, planeScaleY, 1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={HAZE_VERTEX_SHADER}
        fragmentShader={HAZE_FRAGMENT_SHADER}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uPointerWorld;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    pos.x += sin(uTime * 0.32 + aPhase) * 0.22;
    pos.y += cos(uTime * 0.26 + aPhase * 1.3) * 0.18;

    // Gentle pointer repulsion in XY space
    vec2 diff = pos.xy - uPointerWorld;
    float d = length(diff);
    if (d < 2.2 && d > 0.01) {
      pos.xy += normalize(diff) * (1.0 - d / 2.2) * 0.28;
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aSize * uPixelRatio * (18.0 / max(1.0, -mvPosition.z));
    vAlpha = 0.45 + 0.45 * sin(uTime * 0.9 + aPhase);
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;

  void main() {
    float dist = distance(gl_PointCoord, vec2(0.5));
    if (dist > 0.5) discard;
    float soft = smoothstep(0.5, 0.06, dist);
    gl_FragColor = vec4(uColor, soft * vAlpha * uOpacity);
  }
`;

function ParticleLayer({
  count,
  spread,
  zRange,
  baseSize,
  color,
  opacity,
  pointer,
  reducedMotion,
}: {
  count: number;
  spread: [number, number];
  zRange: [number, number];
  baseSize: number;
  color: string;
  opacity: number;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}) {
  const { viewport, gl } = useThree();
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const { geometry, uniforms } = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * spread[0];
      positions[i * 3 + 1] = (Math.random() - 0.5) * spread[1];
      positions[i * 3 + 2] =
        zRange[0] + Math.random() * (zRange[1] - zRange[0]);
      sizes[i] = baseSize * (0.65 + Math.random() * 0.95);
      phases[i] = Math.random() * Math.PI * 2;
    }

    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geom.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geom.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

    const u = {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
      uPointerWorld: { value: new THREE.Vector2(0, 0) },
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
    };

    return { geometry: geom, uniforms: u };
  }, [baseSize, color, count, gl, opacity, spread, zRange]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  const targetColor = useMemo(() => new THREE.Color(), []);

  useFrame((state, delta) => {
    const mat = matRef.current;
    if (!mat) return;

    targetColor.set(color);
    mat.uniforms.uColor.value.lerp(targetColor, Math.min(1, delta * 3.5));
    mat.uniforms.uOpacity.value = THREE.MathUtils.lerp(
      mat.uniforms.uOpacity.value,
      opacity,
      Math.min(1, delta * 3.5)
    );

    if (!reducedMotion) {
      mat.uniforms.uTime.value = state.clock.getElapsedTime();
    }

    mat.uniforms.uPointerWorld.value.x = THREE.MathUtils.lerp(
      mat.uniforms.uPointerWorld.value.x,
      pointer.current.x * (viewport.width * 0.5),
      Math.min(1, delta * 4.0)
    );
    mat.uniforms.uPointerWorld.value.y = THREE.MathUtils.lerp(
      mat.uniforms.uPointerWorld.value.y,
      -pointer.current.y * (viewport.height * 0.5),
      Math.min(1, delta * 4.0)
    );
  });

  return (
    <points geometry={geometry}>
      <shaderMaterial
        ref={matRef}
        vertexShader={PARTICLE_VERTEX_SHADER}
        fragmentShader={PARTICLE_FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  );
}

export function MultiDepthParticles({
  theme,
  moodId,
  isMobile,
  pointer,
  reducedMotion,
}: {
  theme: ThemeMode;
  moodId: SectionMoodId;
  isMobile: boolean;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}) {
  const palette = SECTION_MOODS[moodId][theme];
  const neutralColor = theme === "dark" ? "#cbd5e1" : "#334155";
  const fgCount = isMobile ? 22 : 42;
  const midCount = isMobile ? 26 : 52;
  const bgCount = isMobile ? 24 : 46;

  return (
    <group>
      {/* Layer 1: Accent Micro-Embers (Foreground Depth) */}
      <ParticleLayer
        count={fgCount}
        spread={[13, 9]}
        zRange={[-0.6, 1.4]}
        baseSize={2.4}
        color={palette.accent}
        opacity={theme === "dark" ? 0.85 : 0.72}
        pointer={pointer}
        reducedMotion={reducedMotion}
      />
      {/* Layer 2: Metallic Dust (Midground Depth) */}
      <ParticleLayer
        count={midCount}
        spread={[16, 11]}
        zRange={[-3.2, -0.8]}
        baseSize={1.7}
        color={neutralColor}
        opacity={theme === "dark" ? 0.55 : 0.45}
        pointer={pointer}
        reducedMotion={reducedMotion}
      />
      {/* Layer 3: Deep Atmospheric Starfield (Far Depth) */}
      <ParticleLayer
        count={bgCount}
        spread={[20, 14]}
        zRange={[-6.2, -3.5]}
        baseSize={1.25}
        color={palette.glowA}
        opacity={theme === "dark" ? 0.35 : 0.28}
        pointer={pointer}
        reducedMotion={reducedMotion}
      />
    </group>
  );
}
