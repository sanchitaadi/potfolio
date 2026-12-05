"use client";

import { Billboard, OrbitControls, Text } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Component, Suspense, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";
import { skillCategories } from "@/data/portfolio";
import { useIsDesktop } from "@/hooks/useMediaQuery";

class CloudErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

const COLORS = ["#00e5a0", "#34d399", "#00a878", "#6dffd0"];

function SkillNodes({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const items = useMemo(() => {
    const flat = skillCategories.flatMap((c) => c.skills.map((s) => s.name));
    const n = flat.length;
    const phi = Math.PI * (3 - Math.sqrt(5)); // golden angle for even sphere distribution

    return flat.map((name, i) => {
      const y = 1 - (i / Math.max(1, n - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = phi * i;
      const radius = 2.25;
      return {
        name,
        pos: [Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius] as [
          number,
          number,
          number,
        ],
        color: COLORS[i % COLORS.length],
      };
    });
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.14;
  });

  return (
    <group ref={groupRef}>
      {/* Wireframe geodesic core */}
      <mesh>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshStandardMaterial
          color="#00a878"
          emissive="#00e5a0"
          emissiveIntensity={0.35}
          wireframe
          transparent
          opacity={0.25}
        />
      </mesh>

      {items.map((item) => {
        const isHovered = hovered === item.name;
        return (
          <group key={item.name} position={item.pos}>
            <mesh
              onPointerOver={(e) => {
                e.stopPropagation();
                setHovered(item.name);
              }}
              onPointerOut={() => setHovered(null)}
            >
              <sphereGeometry args={[isHovered ? 0.11 : 0.065, 16, 16]} />
              <meshStandardMaterial
                color={item.color}
                emissive={item.color}
                emissiveIntensity={isHovered ? 2.2 : 1.1}
              />
            </mesh>
            <Billboard position={[0, 0.22, 0]}>
              <Text
                fontSize={isHovered ? 0.24 : 0.19}
                color={isHovered ? "#ffffff" : item.color}
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.015}
                outlineColor="#04040a"
              >
                {item.name}
              </Text>
            </Billboard>
          </group>
        );
      })}
    </group>
  );
}

export default function SkillsCloud3D() {
  const isDesktop = useIsDesktop();
  const reducedMotion = Boolean(useReducedMotion());
  const [webglReady] = useState(() => {
    if (typeof document === "undefined") return true;
    try {
      const c = document.createElement("canvas");
      return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      return false;
    }
  });

  if (!webglReady) return null;

  return (
    <div
      data-cursor-text="DRAG"
      className="relative h-[320px] w-full overflow-hidden rounded-3xl border border-line bg-card/45 backdrop-blur-md sm:h-[380px]"
      aria-label="Interactive 3D rotating skill cloud — drag to orbit"
    >
      <div className="pointer-events-none absolute left-4 top-4 z-10 rounded-full border border-line bg-ink/75 px-3 py-1 backdrop-blur-md">
        <span className="label-mono text-cyan">Drag to Orbit 3D Stack</span>
      </div>

      <CloudErrorBoundary>
        <Canvas
          dpr={isDesktop ? [1, 1.75] : [1, 1.25]}
          camera={{ position: [0, 0, 5.8], fov: 46 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.6} />
            <pointLight position={[4, 4, 4]} intensity={1.5} color="#00e5a0" />
            <pointLight position={[-4, -4, -4]} intensity={1.5} color="#00a878" />
            <SkillNodes reducedMotion={reducedMotion} />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              enableDamping
              dampingFactor={0.06}
              rotateSpeed={0.75}
            />
          </Suspense>
        </Canvas>
      </CloudErrorBoundary>
    </div>
  );
}
