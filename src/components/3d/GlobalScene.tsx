"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, ChromaticAberration, EffectComposer, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";
import { useIsDesktop } from "@/hooks/useMediaQuery";
import MorphingBackdrop from "./MorphingBackdrop";
import ParticleUniverse from "./ParticleUniverse";
import FloatingShapes from "./FloatingShapes";

class WebGLErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/**
 * Flies the camera smoothly along the Z-axis tunnel as the user scrolls,
 * with subtle mouse parallax.
 */
function ScrollCameraRig({
  scrollRef,
  pointerRef,
  reducedMotion,
}: {
  scrollRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}) {
  const smoothedScroll = useRef(0);

  useFrame((state) => {
    const cam = state.camera;
    smoothedScroll.current = THREE.MathUtils.lerp(
      smoothedScroll.current,
      scrollRef.current,
      0.06,
    );

    const targetZ = 5 - smoothedScroll.current * 36;
    const targetX = reducedMotion ? 0 : pointerRef.current.x * 0.65 + Math.sin(smoothedScroll.current * Math.PI * 2) * 0.8;
    const targetY = reducedMotion ? 0 : pointerRef.current.y * 0.45;

    cam.position.x = THREE.MathUtils.lerp(cam.position.x, targetX, 0.05);
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, targetY, 0.05);
    cam.position.z = targetZ;
    cam.lookAt(targetX * 0.2, targetY * 0.2, targetZ - 10);
  });

  return null;
}

export default function GlobalScene() {
  const isDesktop = useIsDesktop();
  const reducedMotion = Boolean(useReducedMotion());
  const scrollRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  const [webglReady] = useState(() => {
    if (typeof document === "undefined") return true;
    try {
      const c = document.createElement("canvas");
      return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    const onPointer = (e: PointerEvent) => {
      if (reducedMotion) return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [reducedMotion]);

  if (!webglReady) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    >
      <WebGLErrorBoundary>
        <Canvas
          dpr={isDesktop ? [1, 1.75] : [1, 1.25]}
          camera={{ position: [0, 0, 5], fov: 55, near: 0.1, far: 90 }}
          gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
        >
          <Suspense fallback={null}>
            <MorphingBackdrop scrollRef={scrollRef} pointerRef={pointerRef} />

            <ambientLight intensity={0.4} />
            <pointLight position={[5, 5, 5]} intensity={1.6} color="#00e5a0" />
            <pointLight position={[-6, -4, -12]} intensity={1.8} color="#00a878" />

            <ScrollCameraRig
              scrollRef={scrollRef}
              pointerRef={pointerRef}
              reducedMotion={reducedMotion}
            />

            <ParticleUniverse
              count={isDesktop ? 5400 : 1800}
              scrollRef={scrollRef}
              pointerRef={pointerRef}
            />

            <FloatingShapes count={isDesktop ? 28 : 12} />

            {isDesktop && !reducedMotion && (
              <EffectComposer multisampling={0}>
                <Bloom
                  intensity={0.55}
                  luminanceThreshold={0.5}
                  luminanceSmoothing={0.8}
                  mipmapBlur
                />
                <ChromaticAberration
                  blendFunction={BlendFunction.NORMAL}
                  offset={new THREE.Vector2(0.0005, 0.0005)}
                  radialModulation={false}
                  modulationOffset={0.15}
                />
                <Vignette eskil={false} offset={0.22} darkness={0.65} />
              </EffectComposer>
            )}
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
