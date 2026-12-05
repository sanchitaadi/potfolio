"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Layers, Lightbulb, Sparkles } from "lucide-react";
import { useRef } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import { about } from "@/data/portfolio";

const CARD_ICONS = {
  layers: Layers,
  spark: Lightbulb,
  learning: Sparkles,
} as const;

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const parallaxX = useTransform(scrollYProgress, [0, 1], ["6%", "-10%"]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-10 overflow-hidden border-t border-line-soft bg-ink-2/55 py-24 backdrop-blur-[2px] sm:py-32"
    >
      {/* Parallax giant outlined typography */}
      <motion.div
        style={reduced ? undefined : { x: parallaxX }}
        className="pointer-events-none absolute -top-4 left-0 whitespace-nowrap font-display text-[clamp(4rem,13vw,12rem)] font-black uppercase leading-none tracking-tighter text-outline opacity-30 select-none"
        aria-hidden="true"
      >
        CREATIVE ENGINEERING • FULL STACK
      </motion.div>

      <div className="container-x relative z-10">
        <SectionHeading
          id="about-heading"
          index="01"
          label="About"
          lines={about.heading}
          accentLine={1}
          aside={
            <p className="label-mono text-muted">
              Crafting modern web applications with precision, clarity &amp; purpose.
            </p>
          }
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Column */}
          <Reveal className="min-w-0 lg:col-span-5" delay={0.08}>
            <div className="group relative overflow-hidden rounded-2xl border border-line bg-card/65 p-6 backdrop-blur-xl sm:p-8">
              {!reduced && (
                <motion.div
                  aria-hidden="true"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-emerald/[0.07] to-transparent"
                />
              )}
              <p className="relative font-serif text-2xl italic leading-snug text-paper sm:text-3xl lg:text-4xl">
                Turning ideas into{" "}
                <span className="text-gradient-emerald not-italic font-display text-xl font-extrabold uppercase tracking-tight sm:text-2xl lg:text-3xl">
                  functional,
                </span>{" "}
                lasting digital products.
              </p>
              <div className="relative mt-6 flex items-center gap-3 border-t border-line-soft pt-5">
                <span className="h-2 w-2 rounded-full bg-emerald animate-pulse-dot" aria-hidden="true" />
                <span className="label-mono text-muted">Full Stack Engineering &amp; UI Craft</span>
              </div>
            </div>
          </Reveal>

          {/* Right Column */}
          <div className="min-w-0 space-y-8 lg:col-span-7">
            <Reveal delay={0.12}>
              <p className="text-lg leading-relaxed text-paper/85 sm:text-xl sm:leading-relaxed">
                {about.description}
              </p>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-3">
              {about.cards.map((card, i) => {
                const Icon = CARD_ICONS[card.icon];
                return (
                  <Reveal key={card.title} delay={0.16 + i * 0.07}>
                    <TiltCard
                      max={6}
                      className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-card/75 p-5 backdrop-blur-md transition-colors duration-300 hover:border-cyan/50"
                    >
                      <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald/25 bg-emerald/10 text-emerald transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-[0_0_20px_rgba(0,229,160,0.35)]">
                        <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold tracking-tight text-paper">
                          {card.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">{card.text}</p>
                      </div>
                    </TiltCard>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dual-direction Marquee Strip */}
        <div
          className="mt-20 space-y-3 overflow-hidden border-y border-line-soft py-4 mask-fade-x"
          aria-hidden="true"
        >
          <div className="flex w-max animate-marquee gap-10">
            {[...about.marquee, ...about.marquee].map((item, idx) => (
              <div key={`${item}-${idx}`} className="flex items-center gap-10">
                <span className="label-mono whitespace-nowrap text-muted">{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald/70" />
              </div>
            ))}
          </div>
          <div
            className="flex w-max animate-marquee gap-10"
            style={{ animationDirection: "reverse", animationDuration: "42s" }}
          >
            {[...about.marquee, ...about.marquee].reverse().map((item, idx) => (
              <div key={`rev-${item}-${idx}`} className="flex items-center gap-10">
                <span className="label-mono whitespace-nowrap text-emerald/70">{item}</span>
                <span className="h-1 w-1 rounded-full bg-paper/30" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
