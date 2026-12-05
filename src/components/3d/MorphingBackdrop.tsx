"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;

  // Smooth value noise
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

  void main() {
    vec2 uv = vUv;
    vec2 p = uv * 2.2 - 1.1;
    p += uPointer * 0.08;

    float t = uTime * 0.14;
    float n1 = noise(p * 1.4 + vec2(t, -t * 0.7));
    float n2 = noise(p * 2.3 - vec2(t * 0.8, t * 0.5) + n1 * 0.65);
    float aurora = smoothstep(0.22, 0.88, n1 * 0.55 + n2 * 0.45);

    // Morph deep obsidian + emerald/jade palette across scroll progress
    vec3 cEmerald = vec3(0.0, 0.38, 0.26);
    vec3 cJade = vec3(0.0, 0.24, 0.17);
    vec3 cMint = vec3(0.04, 0.45, 0.32);

    vec3 a = mix(cEmerald, cJade, smoothstep(0.0, 0.55, uScroll));
    vec3 b = mix(cJade, cMint, smoothstep(0.25, 0.9, uScroll));
    vec3 col = mix(a, b, aurora);

    // Keep background deep obsidian black (#050706) with only a subtle emerald whisper
    float radial = 1.0 - smoothstep(0.15, 1.25, length(p * 0.72));
    vec3 base = vec3(0.012, 0.018, 0.015);
    vec3 finalCol = base + col * aurora * radial * 0.12;

    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

export default function MorphingBackdrop({
  scrollRef,
  pointerRef,
}: {
  scrollRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { size } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
    }),
    [size.height, size.width],
  );

  useFrame((state) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    matRef.current.uniforms.uScroll.value = THREE.MathUtils.lerp(
      matRef.current.uniforms.uScroll.value,
      scrollRef.current,
      0.06,
    );
    matRef.current.uniforms.uPointer.value.lerp(
      new THREE.Vector2(pointerRef.current.x, pointerRef.current.y),
      0.05,
    );
  });

  return (
    <mesh frustumCulled={false} renderOrder={-10}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERT}
        fragmentShader={FRAG}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}
