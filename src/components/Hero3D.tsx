"use client";

import { Environment, Float, Lightformer, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Component, Suspense, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { useIsDesktop } from "@/hooks/useMediaQuery";

export type CameraPreset = "orbit" | "dolly" | "crane" | "bullet" | "handheld";
export type LensFocal = "24mm" | "50mm" | "85mm";
export type SubjectSpeed = 0.5 | 1 | 2;

const LENS_FOV: Record<LensFocal, number> = {
  "24mm": 56,
  "50mm": 42,
  "85mm": 28,
};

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
      <div className="h-56 w-56 rounded-full border border-emerald/30 bg-radial from-emerald/30 via-emerald-deep/10 to-transparent shadow-[0_0_90px_rgba(0,229,160,0.35)] sm:h-72 sm:w-72" />
      <div className="absolute h-72 w-72 rotate-12 rounded-full border border-emerald/25 sm:h-96 sm:w-96" />
      <div className="absolute h-64 w-64 -rotate-45 rounded-full border border-emerald/15 sm:h-80 sm:w-80" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Higgsfield Cinema Studio Camera Director (Camera Motion + Focal Length)   */
/* -------------------------------------------------------------------------- */
function CameraDirector({
  preset,
  lens,
  reducedMotion,
}: {
  preset: CameraPreset;
  lens: LensFocal;
  reducedMotion: boolean;
}) {
  useFrame((state) => {
    const cam = state.camera as THREE.PerspectiveCamera;
    const baseFov = LENS_FOV[lens];
    const distScale = lens === "85mm" ? 1.38 : lens === "24mm" ? 0.84 : 1.0;

    if (reducedMotion) {
      if (Math.abs(cam.fov - baseFov) > 0.05) {
        cam.fov = THREE.MathUtils.lerp(cam.fov, baseFov, 0.1);
        cam.updateProjectionMatrix();
      }
      return;
    }

    const t = state.clock.elapsedTime;
    let tx = 0;
    let ty = 0;
    let tz = 5.4 * distScale;
    let targetFov = baseFov;

    if (preset === "orbit") {
      tx = Math.sin(t * 0.45) * 0.72 * distScale;
      ty = Math.cos(t * 0.35) * 0.38 * distScale;
      tz = 5.35 * distScale;
    } else if (preset === "dolly") {
      // Hitchcock dolly-zoom counter-push
      const wave = Math.sin(t * 0.85) * 0.5 + 0.5;
      tz = THREE.MathUtils.lerp(4.4 * distScale, 6.3 * distScale, wave);
      targetFov = THREE.MathUtils.lerp(baseFov + 11, Math.max(20, baseFov - 9), wave);
      tx = Math.sin(t * 0.3) * 0.25;
      ty = Math.cos(t * 0.3) * 0.15;
    } else if (preset === "crane") {
      // Sweeping vertical crane rise & tilt
      const rise = Math.sin(t * 0.65);
      tx = Math.cos(t * 0.35) * 0.55;
      ty = 0.95 + rise * 0.85;
      tz = (5.2 - rise * 0.45) * distScale;
    } else if (preset === "bullet") {
      tx = Math.sin(t * 1.15) * 1.45 * distScale;
      ty = 0.55 + Math.sin(t * 0.6) * 0.22;
      tz = 4.95 * distScale;
    } else if (preset === "handheld") {
      tx = Math.sin(t * 1.9) * 0.14 + Math.cos(t * 3.1) * 0.06;
      ty = Math.cos(t * 2.2) * 0.12 + Math.sin(t * 3.7) * 0.05;
      tz = (5.15 + Math.sin(t * 1.3) * 0.15) * distScale;
    }

    cam.position.x = THREE.MathUtils.lerp(cam.position.x, tx, 0.06);
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, ty, 0.06);
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, tz, 0.06);
    if (Math.abs(cam.fov - targetFov) > 0.05) {
      cam.fov = THREE.MathUtils.lerp(cam.fov, targetFov, 0.06);
      cam.updateProjectionMatrix();
    }
    cam.lookAt(0, 0, 0);
  });

  return null;
}

/* -------------------------------------------------------------------------- */
/*  Subject Layer: Emerald Gyroscope + Torus-Knot Core + Orbiting Satellites  */
/* -------------------------------------------------------------------------- */
function EmeraldGyroscope({
  simplified,
  reducedMotion,
  pointerRef,
  burstAt,
  preset,
  subjectSpeed,
}: {
  simplified: boolean;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  burstAt: number;
  preset: CameraPreset;
  subjectSpeed: SubjectSpeed;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const nucleusRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Group>(null);
  const ringBRef = useRef<THREE.Group>(null);
  const ringCRef = useRef<THREE.Group>(null);
  const burstWaveRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const sinceBurst = burstAt > 0 ? Math.max(0, (performance.now() - burstAt) / 1000) : 99;
    const isBursting = sinceBurst < 1.3;
    const timeScale = (preset === "bullet" ? 0.25 : 1) * subjectSpeed;

    if (rootRef.current) {
      const targetX = reducedMotion ? 0 : pointerRef.current.y * 0.4;
      const targetY = reducedMotion ? 0 : pointerRef.current.x * 0.5 + t * 0.14 * timeScale;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, 0.06);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetY,
        reducedMotion ? 0.05 : 0.08,
      );
      const targetScale = isBursting ? 1.12 : 1;
      const base = simplified ? 0.88 : 1.0;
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

    const spinBoost = (isBursting ? 3.2 : 1) * timeScale;

    if (knotRef.current) {
      knotRef.current.rotation.x += dt * 0.28 * spinBoost;
      knotRef.current.rotation.y += dt * 0.36 * spinBoost;
    }
    if (nucleusRef.current) {
      nucleusRef.current.rotation.y -= dt * 0.55 * spinBoost;
      nucleusRef.current.rotation.z += dt * 0.25 * spinBoost;
    }
    if (cageRef.current) {
      cageRef.current.rotation.y -= dt * 0.12 * timeScale;
      const pulse = 1 + Math.sin(t * 1.4 * subjectSpeed) * 0.025;
      cageRef.current.scale.setScalar(pulse);
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.32 * spinBoost;
      ringARef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.45) * 0.1;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * 0.24 * spinBoost;
      ringBRef.current.rotation.y = -Math.PI / 4 + Math.cos(t * 0.38) * 0.1;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.z += dt * 0.16 * spinBoost;
    }
  });

  const segments = simplified ? 32 : 64;

  return (
    <Float
      speed={reducedMotion ? 0 : preset === "bullet" ? 0.5 : 1.4 * subjectSpeed}
      rotationIntensity={reducedMotion ? 0 : 0.2}
      floatIntensity={reducedMotion ? 0 : 0.42}
    >
      <group ref={rootRef}>
        <mesh ref={nucleusRef}>
          <octahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color="#6dffd0"
            emissive="#00e5a0"
            emissiveIntensity={1.6}
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>

        <mesh ref={knotRef}>
          <torusKnotGeometry args={[0.74, 0.052, simplified ? 96 : 160, simplified ? 14 : 24, 2, 3]} />
          <meshStandardMaterial
            color="#00e5a0"
            emissive="#005e42"
            emissiveIntensity={0.65}
            metalness={0.95}
            roughness={0.14}
            envMapIntensity={2.2}
          />
        </mesh>

        <mesh>
          <sphereGeometry args={[1.18, segments, segments]} />
          <meshPhysicalMaterial
            color="#07281d"
            emissive="#003826"
            emissiveIntensity={0.18}
            roughness={0.07}
            metalness={0.05}
            transmission={simplified ? 0.65 : 0.88}
            thickness={1.4}
            ior={1.46}
            clearcoat={1}
            clearcoatRoughness={0.05}
            attenuationColor="#00e5a0"
            attenuationDistance={1.4}
            envMapIntensity={2.0}
          />
        </mesh>

        <mesh ref={cageRef}>
          <icosahedronGeometry args={[1.38, 1]} />
          <meshStandardMaterial
            color="#00a878"
            emissive="#00e5a0"
            emissiveIntensity={0.55}
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>

        <group ref={ringARef} rotation={[Math.PI / 3, 0.25, 0]}>
          <mesh>
            <torusGeometry args={[1.68, 0.02, simplified ? 10 : 18, segments]} />
            <meshStandardMaterial
              color="#00e5a0"
              emissive="#00e5a0"
              emissiveIntensity={0.6}
              metalness={0.95}
              roughness={0.15}
            />
          </mesh>
          <mesh position={[1.68, 0, 0]}>
            <sphereGeometry args={[0.065, 16, 16]} />
            <meshStandardMaterial color="#6dffd0" emissive="#00e5a0" emissiveIntensity={1.8} />
          </mesh>
          <mesh position={[-1.68, 0, 0]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshStandardMaterial color="#00e5a0" emissive="#00e5a0" emissiveIntensity={1.4} />
          </mesh>
        </group>

        <group ref={ringBRef} rotation={[-Math.PI / 4, -Math.PI / 4, 0.3]}>
          <mesh>
            <torusGeometry args={[1.95, 0.015, simplified ? 10 : 18, segments]} />
            <meshStandardMaterial
              color="#6dffd0"
              emissive="#00a878"
              emissiveIntensity={0.55}
              metalness={0.95}
              roughness={0.14}
            />
          </mesh>
          <mesh position={[0, 1.95, 0]}>
            <octahedronGeometry args={[0.065, 0]} />
            <meshStandardMaterial color="#6dffd0" emissive="#00e5a0" emissiveIntensity={1.8} />
          </mesh>
          <mesh position={[0, -1.95, 0]}>
            <octahedronGeometry args={[0.05, 0]} />
            <meshStandardMaterial color="#00a878" emissive="#00e5a0" emissiveIntensity={1.4} />
          </mesh>
        </group>

        {!simplified && (
          <group ref={ringCRef} rotation={[Math.PI / 2.2, -0.45, 0.6]}>
            <mesh>
              <torusGeometry args={[2.22, 0.01, 10, 96]} />
              <meshStandardMaterial
                color="#00a878"
                emissive="#00e5a0"
                emissiveIntensity={0.65}
                metalness={0.9}
                roughness={0.2}
                transparent
                opacity={0.75}
              />
            </mesh>
            <mesh position={[2.22, 0, 0]}>
              <sphereGeometry args={[0.05, 14, 14]} />
              <meshStandardMaterial color="#6dffd0" emissive="#00e5a0" emissiveIntensity={1.6} />
            </mesh>
          </group>
        )}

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
  preset,
  lens,
  subjectSpeed,
}: {
  simplified: boolean;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  burstAt: number;
  preset: CameraPreset;
  lens: LensFocal;
  subjectSpeed: SubjectSpeed;
}) {
  return (
    <>
      <ambientLight intensity={0.32} color="#a7ffe4" />
      <directionalLight position={[4, 5, 4]} intensity={1.9} color="#d6fff1" />
      <pointLight position={[-4, -3, -2]} intensity={2.4} color="#00e5a0" distance={12} />
      <pointLight position={[0, 3.5, 2]} intensity={1.4} color="#00a878" distance={10} />

      <CameraDirector preset={preset} lens={lens} reducedMotion={reducedMotion} />

      <Environment resolution={simplified ? 128 : 256}>
        <Lightformer
          form="ring"
          intensity={2.6}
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

      <EmeraldGyroscope
        simplified={simplified}
        reducedMotion={reducedMotion}
        pointerRef={pointerRef}
        burstAt={burstAt}
        preset={preset}
        subjectSpeed={subjectSpeed}
      />

      {!reducedMotion && (
        <Sparkles
          count={simplified ? 6 : 16}
          scale={5.0}
          size={1.6}
          speed={0.32}
          opacity={0.45}
          color="#00e5a0"
        />
      )}
    </>
  );
}

export default function Hero3D({
  preset = "orbit",
  lens = "50mm",
  subjectSpeed = 1,
}: {
  preset?: CameraPreset;
  lens?: LensFocal;
  subjectSpeed?: SubjectSpeed;
}) {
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
      aria-label="Interactive 3D emerald gyroscope — click to pulse"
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
        className="pointer-events-none absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald/[0.12] blur-[90px]"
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
              preset={preset}
              lens={lens}
              subjectSpeed={subjectSpeed}
            />
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>

      <AnimatePresence>
        {easterCount > 0 && (
          <motion.div
            key={easterCount}
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-emerald/40 bg-ink/85 px-3.5 py-1 text-[10px] font-mono uppercase tracking-[0.2em] text-emerald backdrop-blur-md"
          >
            ✦ Core Overcharged ×{easterCount}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
