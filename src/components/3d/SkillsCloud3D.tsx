"use client";

import { Billboard, Environment, Float, Lightformer, Line, OrbitControls, Text } from "@react-three/drei";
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

const COLORS = ["#00e5a0", "#6dffd0", "#34d399", "#00a878"];

interface SkillNodeItem {
  name: string;
  category: string;
  pos: [number, number, number];
  color: string;
}

function SkillGlobe({
  simplified,
  reducedMotion,
  onHoverChange,
}: {
  simplified: boolean;
  reducedMotion: boolean;
  onHoverChange: (item: { name: string; category: string } | null) => void;
}) {
  const globeRef = useRef<THREE.Group>(null);
  const nucleusRef = useRef<THREE.Mesh>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Group>(null);
  const ringBRef = useRef<THREE.Group>(null);
  const ringCRef = useRef<THREE.Group>(null);
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  const items = useMemo<SkillNodeItem[]>(() => {
    const flat = skillCategories.flatMap((c) =>
      c.skills.map((s) => ({ name: s.name, category: c.title })),
    );
    const n = flat.length;
    const phi = Math.PI * (3 - Math.sqrt(5));

    return flat.map((entry, i) => {
      const y = 1 - (i / Math.max(1, n - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = phi * i;
      const radius = 2.72;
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
      nucleusRef.current.rotation.y -= dt * 0.55;
      nucleusRef.current.rotation.x += dt * 0.28;
    }
    if (knotRef.current) {
      knotRef.current.rotation.x += dt * 0.22;
      knotRef.current.rotation.y += dt * 0.32;
    }
    if (cageRef.current) {
      cageRef.current.rotation.y -= dt * 0.1;
      cageRef.current.scale.setScalar(1 + Math.sin(t * 1.4) * 0.02);
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.28;
      ringARef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.08;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * 0.2;
      ringBRef.current.rotation.y = -Math.PI / 4 + Math.cos(t * 0.35) * 0.08;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.z += dt * 0.14;
    }
  });

  const segments = simplified ? 32 : 56;

  return (
    <Float
      speed={reducedMotion ? 0 : 1.1}
      rotationIntensity={reducedMotion ? 0 : 0.08}
      floatIntensity={reducedMotion ? 0 : 0.25}
    >
      <group ref={globeRef}>
        {/* 1. Inner Glowing Emerald Crystal Nucleus */}
        <mesh ref={nucleusRef}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#6dffd0"
            emissive="#00e5a0"
            emissiveIntensity={1.7}
            metalness={0.85}
            roughness={0.12}
          />
        </mesh>

        {/* 2. Sculpted Metallic Emerald Torus-Knot */}
        <mesh ref={knotRef}>
          <torusKnotGeometry args={[0.82, 0.042, simplified ? 96 : 144, 18, 2, 3]} />
          <meshStandardMaterial
            color="#00e5a0"
            emissive="#006647"
            emissiveIntensity={0.65}
            metalness={0.95}
            roughness={0.14}
            envMapIntensity={2.2}
          />
        </mesh>

        {/* 3. Refractive Emerald Glass Shell */}
        <mesh>
          <sphereGeometry args={[1.25, segments, segments]} />
          <meshPhysicalMaterial
            color="#06241a"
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

        {/* 4. Geodesic Wireframe Lattice */}
        <mesh ref={cageRef}>
          <icosahedronGeometry args={[1.48, 1]} />
          <meshStandardMaterial
            color="#00a878"
            emissive="#00e5a0"
            emissiveIntensity={0.45}
            wireframe
            transparent
            opacity={0.25}
          />
        </mesh>

        {/* 5. Orbital Gyroscope Rings with Satellite Nodes */}
        <group ref={ringARef} rotation={[Math.PI / 3, 0.2, 0]}>
          <mesh>
            <torusGeometry args={[1.82, 0.016, 12, 96]} />
            <meshStandardMaterial
              color="#00e5a0"
              emissive="#00e5a0"
              emissiveIntensity={0.55}
              metalness={0.95}
              roughness={0.15}
              transparent
              opacity={0.75}
            />
          </mesh>
          <mesh position={[1.82, 0, 0]}>
            <sphereGeometry args={[0.055, 14, 14]} />
            <meshStandardMaterial color="#6dffd0" emissive="#00e5a0" emissiveIntensity={1.8} />
          </mesh>
        </group>

        <group ref={ringBRef} rotation={[-Math.PI / 4, -Math.PI / 4, 0.4]}>
          <mesh>
            <torusGeometry args={[2.08, 0.013, 12, 96]} />
            <meshStandardMaterial
              color="#6dffd0"
              emissive="#00a878"
              emissiveIntensity={0.5}
              metalness={0.95}
              roughness={0.15}
              transparent
              opacity={0.6}
            />
          </mesh>
          <mesh position={[0, 2.08, 0]}>
            <octahedronGeometry args={[0.055, 0]} />
            <meshStandardMaterial color="#6dffd0" emissive="#00e5a0" emissiveIntensity={1.8} />
          </mesh>
        </group>

        {!simplified && (
          <group ref={ringCRef} rotation={[Math.PI / 2.2, -0.5, 0.6]}>
            <mesh>
              <torusGeometry args={[2.32, 0.009, 10, 96]} />
              <meshStandardMaterial
                color="#00a878"
                emissive="#00e5a0"
                emissiveIntensity={0.55}
                metalness={0.9}
                roughness={0.2}
                transparent
                opacity={0.55}
              />
            </mesh>
          </group>
        )}

        {/* Active laser beam from core to hovered skill */}
        {hoveredItem && (
          <Line
            points={[
              [0, 0, 0],
              hoveredItem.pos,
            ]}
            color="#00e5a0"
            lineWidth={1.6}
            transparent
            opacity={0.9}
          />
        )}

        {/* Orbiting Tech Skill Nodes */}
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
                <sphereGeometry args={[isHovered ? 0.12 : 0.058, 14, 14]} />
                <meshStandardMaterial
                  color={isHovered ? "#ffffff" : item.color}
                  emissive={item.color}
                  emissiveIntensity={isHovered ? 2.5 : 1.1}
                />
              </mesh>
              <Billboard position={[0, 0.21, 0]}>
                <Text
                  fontSize={isHovered ? 0.24 : 0.165}
                  color={isHovered ? "#ffffff" : item.color}
                  anchorX="center"
                  anchorY="middle"
                  outlineWidth={0.016}
                  outlineColor="#050706"
                >
                  {item.name}
                </Text>
              </Billboard>
            </group>
          );
        })}
      </group>
    </Float>
  );
}

export default function SkillsCloud3D() {
  const isDesktop = useIsDesktop();
  const simplified = !isDesktop;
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
      className="relative h-[400px] w-full select-none sm:h-[500px]"
      aria-label="Interactive 3D rotating skill orb — drag to orbit"
    >
      {/* Soft ambient emerald glow directly behind the floating orb — no box or border */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[65%] w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald/[0.09] blur-[110px]"
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute left-1/2 top-2 z-10 -translate-x-1/2 rounded-full border border-line bg-ink/70 px-3.5 py-1 backdrop-blur-md">
        <span className="label-mono text-emerald">Drag to Orbit 3D Stack</span>
      </div>

      {activeSkill && (
        <div className="pointer-events-none absolute bottom-2 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-emerald/40 bg-ink/85 px-4 py-1.5 backdrop-blur-md">
          <span className="label-mono text-paper">
            {activeSkill.name} <span className="text-emerald">• {activeSkill.category}</span>
          </span>
        </div>
      )}

      <CloudErrorBoundary>
        <Canvas
          dpr={simplified ? [1, 1.35] : [1, 1.85]}
          camera={{ position: [0, 0, 6.4], fov: 46 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.4} color="#a7ffe4" />
            <directionalLight position={[4, 5, 4]} intensity={1.9} color="#d6fff1" />
            <pointLight position={[5, 5, 5]} intensity={1.8} color="#00e5a0" />
            <pointLight position={[-5, -4, -4]} intensity={1.8} color="#00a878" />
            <Environment resolution={128}>
              <Lightformer
                form="ring"
                intensity={2.4}
                color="#00e5a0"
                position={[0, 4, 2]}
                scale={[5, 5, 1]}
                rotation={[Math.PI / 2, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={1.8}
                color="#ffffff"
                position={[4, 1, 3]}
                scale={[3, 5, 1]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={1.5}
                color="#00a878"
                position={[-4, -2, -2]}
                scale={[4, 4, 1]}
                target={[0, 0, 0]}
              />
            </Environment>
            <SkillGlobe
              simplified={simplified}
              reducedMotion={reducedMotion}
              onHoverChange={setActiveSkill}
            />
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
