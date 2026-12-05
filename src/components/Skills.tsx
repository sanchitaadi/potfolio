"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import { TechIcon } from "@/components/ui/Icons";
import { skillCategories } from "@/data/portfolio";
import { EASE_OUT_EXPO } from "@/lib/motion";

const SkillsCloud3D = dynamic(() => import("@/components/3d/SkillsCloud3D"), {
  ssr: false,
  loading: () => (
    <div
      className="flex h-[400px] w-full items-center justify-center sm:h-[500px]"
      aria-hidden="true"
    >
      <div className="h-56 w-56 animate-pulse rounded-full border border-emerald/20 bg-emerald/5 blur-[2px]" />
    </div>
  ),
});

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === selectedCategory);

  const totalSkills = skillCategories.reduce((sum, c) => sum + c.skills.length, 0);

  return (
    <section
      id="skills"
      className="relative z-10 overflow-hidden border-t border-line-soft bg-ink/55 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-25 mask-radial-fade" aria-hidden="true" />

      <div className="container-x relative z-10">
        <SectionHeading
          id="skills-heading"
          index="02"
          label="Skills"
          lines={["MY TECH", "STACK."]}
          accentLine={1}
          aside={
            <div className="space-y-3">
              <p className="text-sm leading-relaxed text-muted">
                Tools, languages, and frameworks I use to design, build, and ship modern web
                applications.
              </p>
              <div className="inline-flex items-baseline gap-2.5 rounded-full border border-line bg-card/75 px-4 py-1.5 backdrop-blur-md">
                <span className="font-display text-lg font-extrabold text-cyan">
                  <AnimatedCounter value={totalSkills} />
                </span>
                <span className="label-mono text-muted">Core Technologies</span>
              </div>
            </div>
          }
        />

        {/* Interactive 3D Rotating Skill Cloud */}
        <Reveal delay={0.08} className="mt-12">
          <SkillsCloud3D />
        </Reveal>

        {/* Category Filter Pills */}
        <Reveal delay={0.12} className="mt-10 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
              selectedCategory === "all"
                ? "border-cyan bg-cyan text-ink shadow-[0_0_24px_rgba(34,211,238,0.45)]"
                : "border-line bg-card/70 text-muted hover:border-cyan/45 hover:text-paper"
            }`}
          >
            All
          </button>
          {skillCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                  active
                    ? "border-cyan bg-cyan text-ink shadow-[0_0_24px_rgba(34,211,238,0.45)]"
                    : "border-line bg-card/70 text-muted hover:border-cyan/45 hover:text-paper"
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </Reveal>

        {/* Categories Grid */}
        <div className="mt-10 space-y-10">
          {visibleCategories.map((category, catIdx) => (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: catIdx * 0.04, ease: EASE_OUT_EXPO }}
              className="rounded-3xl border border-line bg-ink-2/70 p-6 backdrop-blur-md sm:p-8"
            >
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-line-soft pb-4">
                <div>
                  <h3 className="font-display text-xl font-extrabold uppercase tracking-tight text-paper sm:text-2xl">
                    {category.title}
                  </h3>
                  <p className="label-mono mt-1 text-muted">{category.caption}</p>
                </div>
                <span className="label-mono text-cyan">
                  <AnimatedCounter value={category.skills.length} /> Technologies
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {category.skills.map((skill, idx) => (
                  <Reveal key={skill.name} delay={0.04 * idx} y={16}>
                    <TiltCard
                      max={8}
                      className="group flex h-full items-center gap-3.5 rounded-2xl border border-line-soft bg-card/85 p-4 backdrop-blur-sm transition-colors duration-300 hover:border-cyan/50"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-ink-2 text-paper/85 transition-colors duration-300 group-hover:border-cyan/45 group-hover:text-cyan">
                        <TechIcon name={skill.icon} size={20} />
                      </div>
                      <span className="text-sm font-semibold text-paper/90 transition-colors duration-300 group-hover:text-paper">
                        {skill.name}
                      </span>
                    </TiltCard>
                  </Reveal>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
