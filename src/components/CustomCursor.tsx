"use client";

import { useEffect, useRef, useState } from "react";
import { useFinePointer } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "framer-motion";

/**
 * Morphing custom cursor with ambient neon glow, trailing reticle,
 * and contextual pill label (`VIEW`, `DRAG`) for elements with `data-cursor-text`.
 */
export default function CustomCursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;

  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string>("");

  useEffect(() => {
    if (!enabled) return;

    let tx = -200;
    let ty = -200;
    let gx = -200;
    let gy = -200;
    let rx = -200;
    let ry = -200;
    let active = false;
    let hovering = false;
    let currentLabel = "";
    let raf = 0;

    const interactiveSelector = "a, button, input, textarea, [data-cursor='interactive']";

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!active) {
        gx = tx;
        gy = ty;
        rx = tx;
        ry = ty;
        active = true;
        setVisible(true);
      }
      const target = e.target as Element | null;
      hovering = Boolean(target?.closest(interactiveSelector));

      const labelEl = target?.closest("[data-cursor-text]") as HTMLElement | null;
      const nextLabel = labelEl?.dataset.cursorText ?? "";
      if (nextLabel !== currentLabel) {
        currentLabel = nextLabel;
        setLabel(nextLabel);
      }
    };

    const onLeave = () => {
      active = false;
      setVisible(false);
      if (currentLabel) {
        currentLabel = "";
        setLabel("");
      }
    };

    const tick = () => {
      gx += (tx - gx) * 0.1;
      gy += (ty - gy) * 0.1;
      rx += (tx - rx) * 0.24;
      ry += (ty - ry) * 0.24;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${gx}px, ${gy}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        const scale = currentLabel ? 1.85 : hovering ? 1.55 : 1;
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${scale})`;
        ringRef.current.style.borderColor = hovering || currentLabel
          ? "rgba(0, 229, 160, 0.85)"
          : "rgba(0, 229, 160, 0.35)";
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`;
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className={`cursor-only pointer-events-none fixed inset-0 z-[90] transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    >
      {/* Ambient neon glow */}
      <div
        ref={glowRef}
        className="fixed left-0 top-0 h-[340px] w-[340px] rounded-full bg-gradient-to-tr from-cyan/[0.07] via-violet/[0.06] to-magenta/[0.05] blur-[75px] will-change-transform"
      />
      {/* Morphing ring */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-violet/45 bg-ink/30 backdrop-blur-[1px] transition-[border-color] duration-200 will-change-transform"
      >
        {label && (
          <span className="font-mono text-[6px] font-bold uppercase tracking-[0.16em] text-cyan">
            {label}
          </span>
        )}
      </div>
      {/* Precision dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_10px_rgba(34,211,238,0.95)] will-change-transform"
      />
    </div>
  );
}
