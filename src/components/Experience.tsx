"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Briefcase, Code2, GraduationCap, Sparkles } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { timeline, type TimelineKind } from "@/data/portfolio";

const KIND_META: Record<TimelineKind, { label: string; icon: typeof Briefcase }> = {
  education: { label: "Education", icon: GraduationCap },
  experience: { label: "Experience", icon: Briefcase },
  internship: { label: "Internship", icon: Briefcase },
  projects: { label: "Projects", icon: Code2 },
  learning: { label: "Learning", icon: Sparkles },
};

export default function Experience() {
  const lineRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !lineRef.current || !trackRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: trackRef.current,
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        },
      );
    }, trackRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      className="relative z-10 overflow-hidden border-t border-line-soft bg-ink/55 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <div className="container-x relative z-10">
        <SectionHeading
          id="experience-heading"
          index="04"
          label="Experience"
          lines={["MY", "JOURNEY."]}
          accentLine={1}
          aside={
            <p className="text-sm leading-relaxed text-muted">
              Education, hands-on industry work, independent builds, and continuous technical
              growth.
            </p>
          }
        />

        <div ref={trackRef} className="relative mt-16 pl-7 sm:pl-10">
          {/* Static track */}
          <div
            className="absolute bottom-2 left-[11px] top-2 w-px bg-line-soft sm:left-[15px]"
            aria-hidden="true"
          />
          {/* Animated emerald progress spine */}
          <div
            ref={lineRef}
            className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-gradient-to-b from-emerald via-emerald to-emerald-deep shadow-[0_0_12px_rgba(0,229,160,0.6)] sm:left-[15px]"
            aria-hidden="true"
          />

          <ol className="space-y-8">
            {timeline.map((entry, idx) => {
              const meta = KIND_META[entry.kind];
              const Icon = meta.icon;

              return (
                <Reveal key={`${entry.title}-${idx}`} as="li" delay={idx * 0.06} className="relative">
                  {/* Timeline node */}
                  <span
                    className="absolute -left-[25px] top-6 flex h-5 w-5 items-center justify-center rounded-full border border-emerald/60 bg-ink shadow-[0_0_14px_rgba(0,229,160,0.45)] sm:-left-[33px] sm:h-6 sm:w-6"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-emerald animate-pulse-dot" />
                  </span>

                  <div className="group rounded-2xl border border-line bg-card/75 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald/55 hover:shadow-[0_12px_36px_-12px_rgba(0,229,160,0.22)] sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="label-mono inline-flex items-center gap-2 rounded-full border border-emerald/25 bg-emerald/10 px-3 py-1 text-emerald">
                        <Icon size={12} aria-hidden="true" />
                        {meta.label}
                      </span>
                      <span className="label-mono text-muted">{entry.period}</span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-extrabold tracking-tight text-paper sm:text-2xl">
                      {entry.title}
                    </h3>

                    {(entry.organization || entry.location) && (
                      <p className="mt-1 text-sm font-medium text-emerald/90">
                        {entry.organization}
                        {entry.organization && entry.location ? " · " : ""}
                        {entry.location && <span className="text-muted">{entry.location}</span>}
                      </p>
                    )}

                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                      {entry.description}
                    </p>

                    {(entry.highlights?.length || entry.link) && (
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-line-soft pt-4">
                        {entry.highlights && entry.highlights.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {entry.highlights.map((item) => (
                              <span
                                key={item}
                                className="rounded-full border border-line-soft bg-ink-2 px-3 py-1 text-xs text-paper/80"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        )}

                        {entry.link && (
                          <a
                            href={entry.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald transition-colors hover:text-paper"
                          >
                            {entry.link.label}
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
