"use client";

import { useEffect, useMemo, useState } from "react";
import { navItems } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";

const SCENES: Record<string, { code: string; title: string }> = {
  home: { code: "SC-01", title: "PROLOGUE" },
  about: { code: "SC-02", title: "THE ARCHITECT" },
  skills: { code: "SC-03", title: "ARSENAL" },
  projects: { code: "SC-04", title: "SELECTED REEL" },
  experience: { code: "SC-05", title: "TIMELINE" },
  contact: { code: "SC-06", title: "TRANSMISSION" },
};

/**
 * Subtle cinema-camera viewfinder HUD (desktop only, fades out on Contact/Footer
 * so it never overlaps form controls).
 */
export default function CinematicHUD() {
  const ids = useMemo(() => navItems.map((n) => n.id), []);
  const active = useActiveSection(ids);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      setHidden(ratio > 0.88);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scene = SCENES[active] ?? SCENES.home;
  const hideAll = hidden || active === "contact";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-30 hidden transition-opacity duration-500 lg:block ${
        hideAll ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Subtle 4-corner cinema viewfinder brackets */}
      <div className="fixed left-5 top-20 h-4 w-4 border-l border-t border-emerald/35" />
      <div className="fixed right-5 top-20 h-4 w-4 border-r border-t border-emerald/35" />
      <div className="fixed bottom-5 left-5 h-4 w-4 border-b border-l border-emerald/35" />

      {/* Bottom-left live scene slate */}
      <div className="fixed bottom-6 left-7 flex items-center gap-3 rounded-full border border-line bg-ink/75 px-3.5 py-1.5 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-pulse-dot" />
        <span className="label-mono text-emerald">{scene.code}</span>
        <span className="h-2.5 w-px bg-line-soft" />
        <span className="label-mono text-muted">{scene.title}</span>
      </div>
    </div>
  );
}
