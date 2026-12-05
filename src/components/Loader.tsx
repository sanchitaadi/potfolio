"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { useIntro } from "@/components/providers/IntroProvider";
import { lockScroll } from "@/lib/scroll";
import { EASE_IN_OUT, EASE_OUT_EXPO } from "@/lib/motion";
import { profile } from "@/data/portfolio";

const SEEN_KEY = "aa-intro-seen";

export default function Loader() {
  const { markReady } = useIntro();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  const dismiss = useCallback(() => {
    setVisible(false);
    markReady();
    lockScroll(false);
  }, [markReady]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }

    const duration = reduced ? 100 : seen ? 450 : 1350;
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
        dismiss();
      }
    };
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      lockScroll(false);
    };
  }, [dismiss]);

  const letters = `${profile.logo.first}.${profile.logo.second}`.split("");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex flex-col bg-ink"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.75, ease: EASE_IN_OUT }}
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-35 mask-radial-fade" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[42vmax] w-[42vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald/10 blur-[120px]" />

          <div className="container-x relative flex justify-end pt-6">
            <button
              type="button"
              onClick={dismiss}
              className="label-mono rounded-full border border-line bg-card/80 px-4 py-1.5 text-muted transition-colors hover:border-emerald hover:text-emerald"
            >
              Skip →
            </button>
          </div>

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
                  transition={{ duration: 0.75, delay: 0.03 + i * 0.025, ease: EASE_OUT_EXPO }}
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
              className="h-full bg-gradient-to-r from-emerald to-emerald-deep shadow-[0_0_20px_rgba(0,229,160,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
