"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Briefcase, Code2, GraduationCap, Sparkles } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { nowLearning, timeline, type TimelineKind } from "@/data/portfolio";
import { scrollToSection } from "@/lib/scroll";

const KIND_META: Record<
  TimelineKind,
  {
    label: string;
    icon: typeof Briefcase;
    badgeClass: string;
    nodeClass: string;
  }
> = {
  experience: {
    label: "Work",
    icon: Briefcase,
    badgeClass: "border-emerald/40 bg-emerald/15 text-emerald",
    nodeClass: "border-emerald bg-emerald",
  },
  internship: {
    label: "Internship",
    icon: Briefcase,
    badgeClass: "border-emerald/40 bg-emerald/15 text-emerald",
    nodeClass: "border-emerald bg-emerald",
  },
  projects: {
    label: "Projects",
    icon: Code2,
    badgeClass: "border-[#6dffd0]/35 bg-[#6dffd0]/10 text-[#6dffd0]",
    nodeClass: "border-[#6dffd0] bg-[#6dffd0]",
  },
  education: {
    label: "Education",
    icon: GraduationCap,
    badgeClass: "border-emerald-deep/45 bg-emerald-deep/15 text-[#34d399]",
    nodeClass: "border-emerald-deep bg-emerald-deep",
  },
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
      className="relative z-10 overflow-hidden border-t border-line-soft bg-ink/55 py-20 backdrop-blur-[2px] sm:py-28"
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

        {/* Highlighted "Now" Card */}
        <Reveal delay={0.08} className="mt-12">
          <div className="relative overflow-hidden rounded-2xl border border-emerald/35 bg-gradient-to-r from-emerald/[0.08] via-card/85 to-card/85 p-6 backdrop-blur-md sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="label-mono inline-flex items-center gap-2 rounded-full border border-emerald/50 bg-emerald/15 px-3 py-1 text-emerald">
                  <Sparkles size={12} aria-hidden="true" />
                  {nowLearning.badge}
                </span>
                <h3 className="font-display text-xl font-extrabold tracking-tight text-paper sm:text-2xl">
                  {nowLearning.title}
                </h3>
              </div>
              <span className="h-2 w-2 rounded-full bg-emerald animate-pulse-dot" aria-hidden="true" />
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {nowLearning.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {nowLearning.topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-emerald/25 bg-ink/70 px-3.5 py-1 text-xs font-medium text-paper/90"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Scroll-Drawn Vertical Timeline */}
        <div ref={trackRef} className="relative mt-12 pl-7 sm:pl-10">
          <div
            className="absolute bottom-2 left-[11px] top-2 w-px bg-line-soft sm:left-[15px]"
            aria-hidden="true"
          />
          <div
            ref={lineRef}
            className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-gradient-to-b from-emerald via-emerald to-emerald-deep shadow-[0_0_12px_rgba(0,229,160,0.6)] sm:left-[15px]"
            aria-hidden="true"
          />

          <ol className="space-y-7">
            {timeline.map((entry, idx) => {
              const meta = KIND_META[entry.kind];
              const Icon = meta.icon;

              return (
                <Reveal key={`${entry.title}-${idx}`} as="li" delay={idx * 0.08} className="relative">
                  {/* Timeline node */}
                  <span
                    className="absolute -left-[25px] top-6 flex h-5 w-5 items-center justify-center rounded-full border border-emerald/60 bg-ink shadow-[0_0_14px_rgba(0,229,160,0.45)] sm:-left-[33px] sm:h-6 sm:w-6"
                    aria-hidden="true"
                  >
                    <span className={`h-2 w-2 rounded-full animate-pulse-dot ${meta.nodeClass}`} />
                  </span>

                  <div className="group rounded-2xl border border-line bg-card/75 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald/55 hover:shadow-[0_12px_36px_-12px_rgba(0,229,160,0.22)] sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={`label-mono inline-flex items-center gap-2 rounded-full border px-3 py-1 ${meta.badgeClass}`}
                      >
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

                    {entry.coursework && (
                      <p className="mt-3 rounded-xl border border-line-soft bg-ink-2/70 px-3.5 py-2 text-xs leading-relaxed text-paper/80">
                        {entry.coursework}
                      </p>
                    )}

                    {entry.projectLinks && entry.projectLinks.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {entry.projectLinks.map((pl) => (
                          <button
                            key={pl.targetId}
                            type="button"
                            onClick={() => scrollToSection(pl.targetId)}
                            className="inline-flex items-center gap-1 rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1 text-xs font-medium text-emerald transition-colors hover:bg-emerald hover:text-ink"
                          >
                            {pl.label}
                            <ArrowUpRight size={12} aria-hidden="true" />
                          </button>
                        ))}
                      </div>
                    )}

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
