"use client";

import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*";

/**
 * Kinetic text that scrambles/decodes on hover (and optionally on mount),
 * respecting prefers-reduced-motion.
 */
export default function KineticText({
  text,
  className = "",
  scrambleOnHover = true,
}: {
  text: string;
  className?: string;
  scrambleOnHover?: boolean;
}) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const runScramble = useCallback(() => {
    if (reduced || !scrambleOnHover) return;
    cancelAnimationFrame(rafRef.current);
    const start = performance.now();
    const duration = 520;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const revealed = Math.floor(progress * text.length);

      const next = text
        .split("")
        .map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx < revealed) return ch;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");

      setDisplay(next);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [reduced, scrambleOnHover, text]);

  return (
    <span onPointerEnter={runScramble} className={className}>
      {display}
    </span>
  );
}
