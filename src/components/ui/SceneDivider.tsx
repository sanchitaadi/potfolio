"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Anamorphic emerald light-beam divider that expands on scroll between scenes.
 */
export default function SceneDivider({ label }: { label: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !wrapRef.current || !beamRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        beamRef.current,
        { scaleX: 0.12, opacity: 0.35 },
        {
          scaleX: 1,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 90%",
            end: "top 45%",
            scrub: 0.6,
          },
        },
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="container-x relative z-10 flex items-center gap-4 py-2" aria-hidden="true">
      <div
        ref={beamRef}
        className="h-px flex-1 origin-left bg-gradient-to-r from-emerald/70 via-emerald/30 to-transparent shadow-[0_0_16px_rgba(0,229,160,0.45)]"
      />
      <span className="label-mono shrink-0 text-[10px] text-emerald/75">{label}</span>
    </div>
  );
}
