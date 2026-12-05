"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useIntro } from "@/components/providers/IntroProvider";
import { lockScroll } from "@/lib/scroll";
import { EASE_IN_OUT, EASE_OUT_EXPO } from "@/lib/motion";
import { profile } from "@/data/portfolio";

const SEEN_KEY = "aa-intro-seen";

export default function Loader() {
  const { markReady } = useIntro();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }

    const duration = reduced ? 120 : seen ? 550 : 1600;
    lockScroll(true);

    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setVisible(false);
        markReady();
        lockScroll(false);
      }
    };
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      lockScroll(false);
    };
  }, [markReady]);

  const letters = `${profile.logo.first}.${profile.logo.second}`.split("");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex flex-col bg-ink"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.9, ease: EASE_IN_OUT }}
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-35 mask-radial-fade" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[42vmax] w-[42vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-cyan/15 via-violet/15 to-magenta/10 blur-[120px]" />

          <div className="relative flex flex-1 items-center justify-center px-6">
            <p
              className="text-display flex overflow-hidden text-[clamp(2.25rem,9vw,6.8rem)] text-paper"
              aria-hidden="true"
            >
              {letters.map((ch, i) => (
                <motion.span
                  key={i}
                  className={ch === "." ? "text-gradient-emerald" : undefined}
                  initial={{ y: "115%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, delay: 0.04 + i * 0.03, ease: EASE_OUT_EXPO }}
                >
                  {ch}
                </motion.span>
              ))}
            </p>
          </div>

          <div className="container-x relative flex items-end justify-between pb-8 sm:pb-10">
            <div className="label-mono text-muted">
              <span className="block text-paper">{profile.role}</span>
              <span>Initializing 3D Experience</span>
            </div>
            <span className="text-display text-[clamp(3rem,10vw,8rem)] tabular-nums leading-none text-gradient-emerald">
              {String(progress).padStart(3, "0")}
            </span>
          </div>

          <div className="absolute bottom-0 left-0 h-[2px] w-full bg-line-soft">
            <div
              className="h-full bg-gradient-to-r from-cyan via-violet to-magenta shadow-[0_0_20px_rgba(34,211,238,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
