"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const VERT = /* glsl */ `
  attribute float aScale;
  attribute vec3 aColor;
  varying vec3 vColor;
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;

  void main() {
    vColor = aColor;
    vec3 pos = position;

    // Subtle organic wave & cursor repulsion
    float wave = sin(pos.x * 0.4 + uTime * 0.45) * cos(pos.z * 0.35 + uTime * 0.35);
    pos.y += wave * 0.45;
    pos.x += uPointer.x * 0.35 * (0.2 + abs(pos.z) * 0.02);
    pos.y += uPointer.y * 0.25 * (0.2 + abs(pos.z) * 0.02);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * (110.0 / max(1.0, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAG = /* glsl */ `
  precision mediump float;
  varying vec3 vColor;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float alpha = smoothstep(0.5, 0.1, dist) * 0.42;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

// Deterministic PRNG so particle positions are pure across renders
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function ParticleUniverse({
  count = 5400,
  scrollRef,
  pointerRef,
}: {
  count?: number;
  scrollRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const { positions, colors, scales } = useMemo(() => {
    const rand = mulberry32(42026);
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const scl = new Float32Array(count);

    const palette = [
      new THREE.Color("#00e5a0"),
      new THREE.Color("#00a878"),
      new THREE.Color("#6dffd0"),
      new THREE.Color("#d9f2ea"),
    ];

    for (let i = 0; i < count; i++) {
      // Distribute along a deep 3D galaxy tunnel from z = +8 to z = -48
      const arm = i % 3;
      const t = rand();
      const radius = 1.8 + Math.pow(rand(), 0.85) * 14;
      const angle = t * Math.PI * 6 + (arm * Math.PI * 2) / 3 + (rand() - 0.5) * 0.9;

      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = Math.sin(angle) * radius * 0.65 + (rand() - 0.5) * 2.4;
      pos[i * 3 + 2] = 6 - t * 54;

      const c = palette[Math.floor(rand() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;

      scl[i] = 0.45 + rand() * 1.15;
    }

    return { positions: pos, colors: col, scales: scl };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    [],
  );

  useFrame((state) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    matRef.current.uniforms.uScroll.value = scrollRef.current;
    matRef.current.uniforms.uPointer.value.lerp(
      new THREE.Vector2(pointerRef.current.x, pointerRef.current.y),
      0.06,
    );
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        vertexShader={VERT}
        fragmentShader={FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
