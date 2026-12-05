"use client";

import { Environment, Float, Lightformer, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Component, Suspense, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { useIsDesktop } from "@/hooks/useMediaQuery";

class CanvasErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function StaticOrbFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center" aria-hidden="true">
      <div className="h-56 w-56 rounded-full border border-cyan/30 bg-radial from-cyan/30 via-violet/15 to-transparent shadow-[0_0_90px_rgba(34,211,238,0.4)] sm:h-72 sm:w-72" />
      <div className="absolute h-72 w-72 rotate-12 rounded-full border border-violet/30 sm:h-96 sm:w-96" />
      <div className="absolute h-64 w-64 -rotate-45 rounded-full border border-magenta/20 sm:h-80 sm:w-80" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  3D Distorted Crystal Core + Orbiting Rings + Burst                        */
/* -------------------------------------------------------------------------- */
function NeonCore({
  simplified,
  reducedMotion,
  pointerRef,
  burstAt,
}: {
  simplified: boolean;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  burstAt: number;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const blobRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const burstWaveRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const sinceBurst = burstAt > 0 ? Math.max(0, (performance.now() - burstAt) / 1000) : 99;
    const isBursting = sinceBurst < 1.3;

    if (rootRef.current) {
      const targetX = reducedMotion ? 0 : pointerRef.current.y * 0.4;
      const targetY = reducedMotion ? 0 : pointerRef.current.x * 0.5 + t * 0.16;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, 0.06);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetY,
        reducedMotion ? 0.05 : 0.08,
      );
      const targetScale = isBursting ? 1.14 : 1;
      const base = simplified ? 0.92 : 1.04;
      rootRef.current.scale.lerp(
        new THREE.Vector3(base * targetScale, base * targetScale, base * targetScale),
        0.12,
      );
    }

    if (burstWaveRef.current) {
      if (isBursting) {
        const s = 1 + sinceBurst * 2.8;
        burstWaveRef.current.visible = true;
        burstWaveRef.current.scale.setScalar(s);
        const mat = burstWaveRef.current.material as THREE.MeshBasicMaterial;
        mat.opacity = Math.max(0, 0.75 * (1 - sinceBurst / 1.3));
      } else {
        burstWaveRef.current.visible = false;
      }
    }

    if (reducedMotion) return;

    const spinBoost = isBursting ? 3.2 : 1;
    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.28 * spinBoost;
      ringARef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.5) * 0.1;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * 0.22 * spinBoost;
      ringBRef.current.rotation.y = -Math.PI / 4 + Math.cos(t * 0.4) * 0.1;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.z += dt * 0.15 * spinBoost;
    }
  });

  const segments = simplified ? 32 : 64;

  return (
    <Float
      speed={reducedMotion ? 0 : 1.5}
      rotationIntensity={reducedMotion ? 0 : 0.22}
      floatIntensity={reducedMotion ? 0 : 0.48}
    >
      <group ref={rootRef}>
        {/* Distorted liquid-crystal emerald core */}
        <mesh ref={blobRef}>
          <icosahedronGeometry args={[1.05, simplified ? 4 : 6]} />
          <MeshDistortMaterial
            color="#041c14"
            emissive="#00e5a0"
            emissiveIntensity={0.32}
            roughness={0.12}
            metalness={0.85}
            distort={reducedMotion ? 0 : 0.34}
            speed={reducedMotion ? 0 : 2.1}
            envMapIntensity={2.2}
          />
        </mesh>

        {/* Outer wireframe crystal cage */}
        <mesh>
          <icosahedronGeometry args={[1.32, 1]} />
          <meshStandardMaterial
            color="#00a878"
            emissive="#00e5a0"
            emissiveIntensity={0.75}
            wireframe
            transparent
            opacity={0.45}
          />
        </mesh>

        {/* Orbiting Emerald Ring A */}
        <mesh ref={ringARef} rotation={[Math.PI / 3, 0.25, 0]}>
          <torusGeometry args={[1.72, 0.022, simplified ? 10 : 18, segments]} />
          <meshStandardMaterial
            color="#00e5a0"
            emissive="#00e5a0"
            emissiveIntensity={0.65}
            metalness={0.95}
            roughness={0.15}
          />
        </mesh>

        {/* Orbiting Mint-Emerald Ring B */}
        <mesh ref={ringBRef} rotation={[-Math.PI / 4, -Math.PI / 4, 0.3]}>
          <torusGeometry args={[2.0, 0.016, simplified ? 10 : 18, segments]} />
          <meshStandardMaterial
            color="#6dffd0"
            emissive="#00a878"
            emissiveIntensity={0.6}
            metalness={0.95}
            roughness={0.14}
          />
        </mesh>

        {/* Outer Jade Ring C */}
        {!simplified && (
          <mesh ref={ringCRef} rotation={[Math.PI / 2.2, -0.45, 0.6]}>
            <torusGeometry args={[2.28, 0.01, 10, 96]} />
            <meshStandardMaterial
              color="#00a878"
              emissive="#00e5a0"
              emissiveIntensity={0.7}
              metalness={0.9}
              roughness={0.2}
              transparent
              opacity={0.8}
            />
          </mesh>
        )}

        {/* Easter-egg shockwave ring */}
        <mesh ref={burstWaveRef} visible={false}>
          <torusGeometry args={[1.2, 0.035, 12, 64]} />
          <meshBasicMaterial color="#00e5a0" transparent opacity={0.75} />
        </mesh>
      </group>
    </Float>
  );
}

function SceneContent({
  simplified,
  reducedMotion,
  pointerRef,
  burstAt,
}: {
  simplified: boolean;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  burstAt: number;
}) {
  return (
    <>
      <ambientLight intensity={0.3} color="#a7ffe4" />
      <directionalLight position={[4, 5, 4]} intensity={1.8} color="#d6fff1" />
      <pointLight position={[-4, -3, -2]} intensity={2.4} color="#00e5a0" distance={12} />
      <pointLight position={[0, 3.5, 2]} intensity={1.4} color="#00a878" distance={10} />

      <Environment resolution={simplified ? 128 : 256}>
        <Lightformer
          form="ring"
          intensity={2.5}
          color="#00e5a0"
          position={[0, 4, 2]}
          scale={[6, 6, 1]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.0}
          color="#ffffff"
          position={[5, 1, 3]}
          scale={[3, 6, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#00a878"
          position={[-5, -2, -2]}
          scale={[4, 4, 1]}
          target={[0, 0, 0]}
        />
      </Environment>

      <NeonCore
        simplified={simplified}
        reducedMotion={reducedMotion}
        pointerRef={pointerRef}
        burstAt={burstAt}
      />

      {!reducedMotion && (
        <Sparkles
          count={simplified ? 24 : 55}
          scale={5.2}
          size={simplified ? 1.8 : 2.4}
          speed={0.4}
          opacity={0.7}
          color="#00e5a0"
        />
      )}
    </>
  );
}

export default function Hero3D() {
  const isDesktop = useIsDesktop();
  const reducedMotion = Boolean(useReducedMotion());
  const simplified = !isDesktop;
  const pointerRef = useRef({ x: 0, y: 0 });
  const [burstAt, setBurstAt] = useState(0);
  const [easterCount, setEasterCount] = useState(0);

  const [webglReady] = useState(() => {
    if (typeof document === "undefined") return true;
    try {
      const canvas = document.createElement("canvas");
      return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch {
      return false;
    }
  });

  const dpr = useMemo<[number, number]>(
    () => (simplified ? [1, 1.5] : [1, 2]),
    [simplified],
  );

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (simplified || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
  }

  function handlePointerLeave() {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  }

  function triggerEasterEgg() {
    setBurstAt(performance.now());
    setEasterCount((c) => c + 1);
  }

  if (!webglReady) {
    return <StaticOrbFallback />;
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={triggerEasterEgg}
      className="group relative h-full w-full cursor-pointer select-none"
      aria-label="Interactive 3D crystal sphere — click to pulse"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerEasterEgg();
        }
      }}
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-cyan/15 via-violet/15 to-magenta/15 blur-[90px]"
        aria-hidden="true"
      />

      <CanvasErrorBoundary fallback={<StaticOrbFallback />}>
        <Canvas
          dpr={dpr}
          camera={{ position: [0, 0, 5.4], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          className="h-full w-full"
        >
          <Suspense fallback={null}>
            <SceneContent
              simplified={simplified}
              reducedMotion={reducedMotion}
              pointerRef={pointerRef}
              burstAt={burstAt}
            />
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>

      {/* Subtle Easter-egg hint & pulse feedback */}
      <AnimatePresence>
        {easterCount > 0 && (
          <motion.div
            key={easterCount}
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-cyan/40 bg-ink/85 px-3.5 py-1 text-[10px] font-mono uppercase tracking-[0.2em] text-cyan backdrop-blur-md"
          >
            ✦ Core Overcharged ×{easterCount}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
