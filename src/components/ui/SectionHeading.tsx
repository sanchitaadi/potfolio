"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_OUT_EXPO } from "@/lib/motion";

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
    <div className={`grid gap-6 lg:grid-cols-12 lg:items-end ${className}`}>
      <div className="min-w-0 lg:col-span-8">
        <motion.p
          className="label-mono mb-4 flex items-center gap-3 text-muted"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-emerald">({index})</span>
          <span className="h-px w-10 bg-emerald/40" aria-hidden="true" />
          {label}
        </motion.p>

        <h2 id={id} className="text-display text-[clamp(2rem,5.6vw,5.4rem)]">
          {lines.map((line, i) => (
            <motion.span
              key={line}
              className={`block ${i === accentLine ? "text-gradient-emerald" : "text-paper"}`}
              initial={
                reduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: 18, clipPath: "inset(0 100% 0 0)" }
              }
              whileInView={
                reduced
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, clipPath: "inset(0 0% 0 0)" }
              }
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.85, delay: i * 0.1, ease: EASE_OUT_EXPO }}
            >
              {line}
            </motion.span>
          ))}
        </h2>
      </div>

      {aside && (
        <motion.div
          className="min-w-0 lg:col-span-4 lg:pb-1"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.75, delay: 0.14, ease: EASE_OUT_EXPO }}
        >
          {aside}
        </motion.div>
      )}
    </div>
  );
}
