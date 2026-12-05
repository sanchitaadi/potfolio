"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

interface ShapeData {
  position: [number, number, number];
  scale: number;
  speed: number;
  phase: number;
}

/**
 * Instanced floating geometric crystals/rings scattered along the scroll-camera tunnel.
 */
export default function FloatingShapes({ count = 28 }: { count?: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const shapes = useMemo<ShapeData[]>(() => {
    const arr: ShapeData[] = [];
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const angle = i * 2.39996; // golden angle
      const radius = 3.8 + (i % 5) * 1.1;
      arr.push({
        position: [
          Math.cos(angle) * radius,
          Math.sin(angle) * radius * 0.65,
          -2 - t * 40,
        ],
        scale: 0.22 + (i % 4) * 0.14,
        speed: 0.25 + (i % 3) * 0.12,
        phase: i * 0.7,
      });
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < shapes.length; i++) {
      const s = shapes[i];
      dummy.position.set(
        s.position[0] + Math.sin(t * s.speed + s.phase) * 0.35,
        s.position[1] + Math.cos(t * s.speed * 0.8 + s.phase) * 0.35,
        s.position[2],
      );
      dummy.rotation.set(t * s.speed, t * s.speed * 0.7, s.phase);
      dummy.scale.setScalar(s.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} frustumCulled={false}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color="#00e5a0"
        emissive="#00a878"
        emissiveIntensity={0.45}
        metalness={0.85}
        roughness={0.2}
        wireframe
        transparent
        opacity={0.38}
      />
    </instancedMesh>
  );
}
