"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from "@/lib/motion";

interface SectionHeadingProps {
  id?: string;
  index: string;
  label: string;
  lines: string[];
  /** Index of the line rendered with the emerald accent. */
  accentLine?: number;
  aside?: ReactNode;
  className?: string;
}

/**
 * Editorial section header: numbered mono label + huge masked headline.
 */
export default function SectionHeading({
  id,
  index,
  label,
  lines,
  accentLine = lines.length - 1,
  aside,
  className = "",
}: SectionHeadingProps) {
  const reduced = useReducedMotion();

  return (
    <div className={`grid gap-8 lg:grid-cols-12 lg:items-end ${className}`}>
      <div className="min-w-0 lg:col-span-8">
        <motion.p
          className="label-mono mb-6 flex items-center gap-3 text-muted"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.8 }}
        >
          <span className="text-emerald">({index})</span>
          <span className="h-px w-10 bg-emerald/40" aria-hidden="true" />
          {label}
        </motion.p>

        <h2 id={id} className="text-display text-[clamp(2rem,6vw,5.8rem)]">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className={`block ${i === accentLine ? "text-gradient-emerald" : "text-paper"}`}
                initial={reduced ? { opacity: 0 } : { y: "105%" }}
                whileInView={reduced ? { opacity: 1 } : { y: "0%" }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 1.1, delay: i * 0.09, ease: EASE_OUT_EXPO }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h2>
      </div>

      {aside && (
        <motion.div
          className="min-w-0 lg:col-span-4 lg:pb-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE_OUT_EXPO }}
        >
          {aside}
        </motion.div>
      )}
    </div>
  );
}
