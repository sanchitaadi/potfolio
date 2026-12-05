"use client";

import { useEffect, useMemo, useState } from "react";
import { navItems } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";

const SECTION_TITLES = [
  { id: "home", num: "00", label: "Intro" },
  { id: "about", num: "01", label: "About" },
  { id: "skills", num: "02", label: "Skills" },
  { id: "projects", num: "03", label: "Work" },
  { id: "experience", num: "04", label: "Journey" },
  { id: "contact", num: "05", label: "Contact" },
];

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const ids = useMemo(() => navItems.map((n) => n.id), []);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const current = SECTION_TITLES.find((s) => s.id === active) ?? SECTION_TITLES[0];
  const hideOnBottom = active === "contact" || progress > 0.9;

  return (
    <>
      {/* Top hairline neon progress bar */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] bg-transparent"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-cyan via-violet to-magenta shadow-[0_0_12px_rgba(34,211,238,0.8)]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Bottom-right floating section counter — hidden on Contact/Footer so it never overlaps content */}
      <div
        className={`pointer-events-none fixed bottom-6 right-6 z-40 hidden items-center gap-3 rounded-full border border-line bg-ink/80 px-4 py-2 backdrop-blur-xl transition-opacity duration-300 lg:flex ${
          hideOnBottom ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden="true"
      >
        <span className="label-mono text-cyan">{current.num}</span>
        <span className="h-3 w-px bg-line-soft" />
        <span className="label-mono text-muted">05</span>
        <span className="h-1.5 w-1.5 rounded-full bg-magenta" />
        <span className="label-mono text-paper/85">{current.label}</span>
      </div>
    </>
  );
}
