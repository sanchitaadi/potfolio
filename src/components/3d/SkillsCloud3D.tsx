"use client";

import { Billboard, Environment, Lightformer, Line, OrbitControls, Text } from "@react-three/drei";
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

interface SkillNodeItem {
  name: string;
  category: string;
  pos: [number, number, number];
  color: string;
}

function SkillGlobe({
  reducedMotion,
  onHoverChange,
}: {
  reducedMotion: boolean;
  onHoverChange: (item: { name: string; category: string } | null) => void;
}) {
  const globeRef = useRef<THREE.Group>(null);
  const nucleusRef = useRef<THREE.Mesh>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  const items = useMemo<SkillNodeItem[]>(() => {
    const flat = skillCategories.flatMap((c) =>
      c.skills.map((s) => ({ name: s.name, category: c.title })),
    );
    const n = flat.length;
    const phi = Math.PI * (3 - Math.sqrt(5)); // golden angle

    return flat.map((entry, i) => {
      const y = 1 - (i / Math.max(1, n - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = phi * i;
      const radius = 2.65;
      return {
        name: entry.name,
        category: entry.category,
        pos: [Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius],
        color: COLORS[i % COLORS.length],
      };
    });
  }, []);

  const hoveredItem = useMemo(
    () => items.find((i) => i.name === hoveredName) ?? null,
    [hoveredName, items],
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (reducedMotion) return;

    if (globeRef.current && !hoveredName) {
      globeRef.current.rotation.y += dt * 0.14;
    }
    if (nucleusRef.current) {
      nucleusRef.current.rotation.y -= dt * 0.5;
      nucleusRef.current.rotation.x += dt * 0.25;
    }
    if (knotRef.current) {
      knotRef.current.rotation.x += dt * 0.22;
      knotRef.current.rotation.y += dt * 0.3;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.24;
      ringARef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.08;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * 0.18;
    }
  });

  return (
    <group ref={globeRef}>
      {/* Inner Glowing Crystal Nucleus */}
      <mesh ref={nucleusRef}>
        <octahedronGeometry args={[0.48, 0]} />
        <meshStandardMaterial
          color="#6dffd0"
          emissive="#00e5a0"
          emissiveIntensity={1.5}
          metalness={0.85}
          roughness={0.15}
        />
      </mesh>

      {/* Sculpted Metallic Emerald Torus-Knot */}
      <mesh ref={knotRef}>
        <torusKnotGeometry args={[0.88, 0.032, 128, 16, 2, 3]} />
        <meshStandardMaterial
          color="#00e5a0"
          emissive="#005e42"
          emissiveIntensity={0.6}
          metalness={0.95}
          roughness={0.14}
          envMapIntensity={2}
        />
      </mesh>

      {/* Geodesic Wireframe Core */}
      <mesh>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshStandardMaterial
          color="#00a878"
          emissive="#00e5a0"
          emissiveIntensity={0.35}
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>

      {/* Orbital Gyroscope Rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[1.85, 0.015, 12, 96]} />
        <meshStandardMaterial
          color="#00e5a0"
          emissive="#00e5a0"
          emissiveIntensity={0.5}
          metalness={0.95}
          roughness={0.15}
          transparent
          opacity={0.65}
        />
      </mesh>
      <mesh ref={ringBRef} rotation={[-Math.PI / 4, -Math.PI / 4, 0.4]}>
        <torusGeometry args={[2.1, 0.012, 12, 96]} />
        <meshStandardMaterial
          color="#6dffd0"
          emissive="#00a878"
          emissiveIntensity={0.45}
          metalness={0.95}
          roughness={0.15}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Active beam from core to hovered skill */}
      {hoveredItem && (
        <Line
          points={[
            [0, 0, 0],
            hoveredItem.pos,
          ]}
          color="#00e5a0"
          lineWidth={1.5}
          transparent
          opacity={0.85}
        />
      )}

      {/* Skill Nodes */}
      {items.map((item) => {
        const isHovered = hoveredName === item.name;
        return (
          <group key={item.name} position={item.pos}>
            <mesh
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredName(item.name);
                onHoverChange({ name: item.name, category: item.category });
              }}
              onPointerOut={() => {
                setHoveredName(null);
                onHoverChange(null);
              }}
            >
              <sphereGeometry args={[isHovered ? 0.12 : 0.06, 16, 16]} />
              <meshStandardMaterial
                color={isHovered ? "#ffffff" : item.color}
                emissive={item.color}
                emissiveIntensity={isHovered ? 2.4 : 1.0}
              />
            </mesh>
            <Billboard position={[0, 0.21, 0]}>
              <Text
                fontSize={isHovered ? 0.23 : 0.16}
                color={isHovered ? "#ffffff" : item.color}
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.015}
                outlineColor="#050706"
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
  const [activeSkill, setActiveSkill] = useState<{ name: string; category: string } | null>(null);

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
      className="relative h-[360px] w-full overflow-hidden rounded-3xl border border-line bg-card/55 backdrop-blur-md sm:h-[440px]"
      aria-label="Interactive 3D rotating skill orb — drag to orbit"
    >
      <div className="pointer-events-none absolute left-4 top-4 z-10 rounded-full border border-line bg-ink/80 px-3.5 py-1.5 backdrop-blur-md">
        <span className="label-mono text-emerald">Drag to Orbit 3D Stack</span>
      </div>

      {activeSkill && (
        <div className="pointer-events-none absolute bottom-4 left-4 z-10 rounded-full border border-emerald/40 bg-ink/85 px-4 py-1.5 backdrop-blur-md">
          <span className="label-mono text-paper">
            {activeSkill.name} <span className="text-emerald">• {activeSkill.category}</span>
          </span>
        </div>
      )}

      <CloudErrorBoundary>
        <Canvas
          dpr={isDesktop ? [1, 1.75] : [1, 1.25]}
          camera={{ position: [0, 0, 6.7], fov: 46 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.45} color="#a7ffe4" />
            <pointLight position={[5, 5, 5]} intensity={1.8} color="#00e5a0" />
            <pointLight position={[-5, -4, -4]} intensity={1.6} color="#00a878" />
            <Environment resolution={128}>
              <Lightformer
                form="ring"
                intensity={2.2}
                color="#00e5a0"
                position={[0, 4, 2]}
                scale={[5, 5, 1]}
                rotation={[Math.PI / 2, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={1.6}
                color="#ffffff"
                position={[4, 1, 3]}
                scale={[3, 5, 1]}
                target={[0, 0, 0]}
              />
            </Environment>
            <SkillGlobe reducedMotion={reducedMotion} onHoverChange={setActiveSkill} />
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
