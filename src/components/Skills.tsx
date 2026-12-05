"use client";

import dynamic from "next/dynamic";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import { TechIcon } from "@/components/ui/Icons";
import { primarySkills, skillCategories } from "@/data/portfolio";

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

const primaryNames = new Set(primarySkills.map((s) => s.name));
const alsoFamiliarSkills = Array.from(
  new Set(
    skillCategories
      .flatMap((c) => c.skills.map((s) => s.name))
      .filter((name) => !primaryNames.has(name)),
  ),
);

export default function Skills() {
  const totalSkills = primarySkills.length + alsoFamiliarSkills.length;

  return (
    <section
      id="skills"
      className="relative z-10 overflow-hidden border-t border-line-soft bg-ink/55 py-20 backdrop-blur-[2px] sm:py-28"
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
                <span className="font-display text-lg font-extrabold text-emerald">
                  <AnimatedCounter value={totalSkills} />
                </span>
                <span className="label-mono text-muted">Technologies</span>
              </div>
            </div>
          }
        />

        {/* Interactive 3D Floating & Orbiting Tech-Icon Cloud */}
        <Reveal delay={0.08} className="mt-10">
          <SkillsCloud3D />
        </Reveal>

        {/* Top 10 Primary Skills */}
        <div className="mt-10">
          <Reveal delay={0.1} className="mb-5 flex items-center justify-between">
            <span className="label-mono text-emerald">Primary Stack</span>
            <span className="label-mono text-muted">
              Top <AnimatedCounter value={primarySkills.length} /> Core Tools
            </span>
          </Reveal>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5">
            {primarySkills.map((skill, idx) => (
              <Reveal key={skill.name} delay={0.04 * idx} y={16}>
                <TiltCard
                  max={8}
                  className="group flex h-full items-center gap-3.5 rounded-2xl border border-line bg-card/85 p-4 backdrop-blur-sm transition-colors duration-300 hover:border-emerald/55"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-ink-2 text-paper/85 transition-colors duration-300 group-hover:border-emerald/45 group-hover:text-emerald">
                    <TechIcon name={skill.icon} size={20} />
                  </div>
                  <span className="text-sm font-semibold text-paper/90 transition-colors duration-300 group-hover:text-paper">
                    {skill.name}
                  </span>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Also Familiar With Tags */}
        <Reveal delay={0.14} className="mt-8 rounded-2xl border border-line-soft bg-ink-2/65 p-6 backdrop-blur-md">
          <div className="mb-4 flex items-center justify-between gap-4">
            <span className="label-mono text-muted">Also familiar with</span>
            <span className="label-mono text-emerald">
              +<AnimatedCounter value={alsoFamiliarSkills.length} />
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {alsoFamiliarSkills.map((name) => (
              <span
                key={name}
                className="rounded-full border border-line-soft bg-card/70 px-3.5 py-1.5 text-xs font-medium text-muted transition-colors duration-200 hover:border-emerald/45 hover:text-paper"
              >
                {name}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
