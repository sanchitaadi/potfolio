"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Camera, Download, Focus, Gauge } from "lucide-react";
import { useRef, useState } from "react";
import type { CameraPreset, LensFocal, SubjectSpeed } from "@/components/Hero3D";
import { useIntro } from "@/components/providers/IntroProvider";
import { SocialIcon } from "@/components/ui/Icons";
import KineticText from "@/components/ui/KineticText";
import Magnetic from "@/components/ui/Magnetic";
import { activeSocials, profile } from "@/data/portfolio";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { scrollToSection } from "@/lib/scroll";

const Hero3D = dynamic(() => import("@/components/Hero3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
      <div className="h-48 w-48 animate-pulse rounded-full border border-cyan/25 bg-cyan/10 blur-[2px] sm:h-64 sm:w-64" />
    </div>
  ),
});

const HERO_LINES = [
  { text: "BUILDING", accent: false },
  { text: "DIGITAL", accent: true },
  { text: "EXPERIENCES.", accent: false },
];

const CAMERA_PRESETS: { id: CameraPreset; label: string }[] = [
  { id: "orbit", label: "Orbit" },
  { id: "dolly", label: "Dolly Zoom" },
  { id: "crane", label: "Crane" },
  { id: "bullet", label: "Bullet Time" },
  { id: "handheld", label: "Handheld" },
];

const LENSES: LensFocal[] = ["24mm", "50mm", "85mm"];
const SPEEDS: SubjectSpeed[] = [0.5, 1, 2];

export default function Hero() {
  const { ready } = useIntro();
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [preset, setPreset] = useState<CameraPreset>("orbit");
  const [lens, setLens] = useState<LensFocal>("50mm");
  const [subjectSpeed, setSubjectSpeed] = useState<SubjectSpeed>(1);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgTextX = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);

  const headerSocials = activeSocials.filter((s) => s.key !== "email");

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative z-10 flex min-h-screen items-center overflow-hidden bg-transparent pb-16 pt-28 lg:pb-20 lg:pt-32"
    >
      {/* Subtle grid + anamorphic emerald streak + parallax giant outlined watermark */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-35 mask-radial-fade" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-emerald/35 to-transparent blur-[1px]"
        aria-hidden="true"
      />
      <motion.div
        style={reduced ? undefined : { x: bgTextX }}
        className="pointer-events-none absolute bottom-10 left-0 whitespace-nowrap font-display text-[clamp(4.5rem,14vw,13rem)] font-black uppercase leading-none tracking-tighter text-outline opacity-35 select-none"
        aria-hidden="true"
      >
        {profile.fullName} — {profile.role}
      </motion.div>

      <div className="container-x relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* LEFT COLUMN — Kinetic Typography & Actions */}
        <div className="min-w-0 lg:col-span-7">
          <div className="mb-7 flex flex-wrap items-center gap-3">
            {profile.isAvailable && (
              <motion.div
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={ready ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.7, delay: 0.05, ease: EASE_OUT_EXPO }}
                className="inline-flex items-center gap-2.5 rounded-full border border-cyan/30 bg-card/70 px-4 py-2 backdrop-blur-md"
              >
                <span className="h-2 w-2 rounded-full bg-cyan animate-pulse-dot" aria-hidden="true" />
                <span className="label-mono text-cyan">{profile.availability}</span>
              </motion.div>
            )}

            <motion.div
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="inline-flex items-center gap-2 rounded-full border border-line-soft bg-ink-2/70 px-4 py-2 backdrop-blur-md"
            >
              <KineticText
                text={profile.fullName.toUpperCase()}
                className="label-mono cursor-default text-paper/90"
              />
            </motion.div>
          </div>

          <h1 className="text-display text-[clamp(1.55rem,3.6vw,3.9rem)] leading-[0.95] tracking-[-0.035em]">
            {HERO_LINES.map((line, i) => (
              <span key={line.text} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${line.accent ? "text-gradient-emerald" : "text-paper"}`}
                  initial={reduced ? { opacity: 0 } : { y: "110%" }}
                  animate={ready ? (reduced ? { opacity: 1 } : { y: "0%" }) : undefined}
                  transition={{
                    duration: 1.05,
                    delay: 0.1 + i * 0.09,
                    ease: EASE_OUT_EXPO,
                  }}
                >
                  <KineticText text={line.text} />
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.85, delay: 0.38, ease: EASE_OUT_EXPO }}
            className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.heroIntro}
          </motion.p>

          {/* Primary Magnetic Actions */}
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.85, delay: 0.48, ease: EASE_OUT_EXPO }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="btn-glow group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-ink transition-transform duration-300 hover:-translate-y-0.5"
              >
                Explore My Work
                <ArrowDownRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </Magnetic>

            <Magnetic>
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-card/70 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-paper backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald/60 hover:text-emerald"
              >
                Let&apos;s Connect
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </Magnetic>

            <Magnetic>
              <a
                href={profile.resumeUrl}
                download="Aadi_Arora_Resume.pdf"
                className="group inline-flex items-center gap-2.5 rounded-full border border-emerald/35 bg-emerald/10 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-emerald backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald hover:text-ink"
              >
                <Download
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                Resume
              </a>
            </Magnetic>
          </motion.div>

          {/* Social Links */}
          {headerSocials.length > 0 && (
            <motion.div
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.85, delay: 0.58, ease: EASE_OUT_EXPO }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <span className="label-mono mr-2 text-muted">Connect</span>
              {headerSocials.map((social) => (
                <Magnetic key={social.key} strength={0.2}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (opens in a new tab)`}
                    className="inline-flex items-center gap-2 rounded-full border border-line-soft bg-ink-2/85 px-4 py-2 text-xs font-medium text-muted backdrop-blur-md transition-all duration-300 hover:border-cyan/45 hover:text-cyan"
                  >
                    <SocialIcon name={social.key} size={15} />
                    <span>{social.label}</span>
                  </a>
                </Magnetic>
              ))}
            </motion.div>
          )}
        </div>

        {/* RIGHT COLUMN — Interactive 3D Centerpiece + Higgsfield Cinema Studio Dock */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={ready ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 1.1, delay: 0.28, ease: EASE_OUT_EXPO }}
          className="relative flex w-full min-w-0 flex-col items-center lg:col-span-5"
        >
          <div className="relative h-[300px] w-full sm:h-[380px] lg:h-[460px]">
            <Hero3D preset={preset} lens={lens} subjectSpeed={subjectSpeed} />
          </div>

          {/* Higgsfield Cinema Studio Control Dock */}
          <div className="mt-2 w-full max-w-md space-y-2 rounded-2xl border border-line bg-ink/80 p-2.5 backdrop-blur-xl">
            {/* Row 1: Camera Motion */}
            <div
              className="flex flex-wrap items-center gap-1"
              role="group"
              aria-label="Camera motion presets"
            >
              <span className="inline-flex items-center gap-1 px-2 text-[10px] font-mono uppercase tracking-[0.16em] text-muted">
                <Camera size={11} className="text-emerald" aria-hidden="true" />
                Cam
              </span>
              {CAMERA_PRESETS.map((cam) => {
                const active = preset === cam.id;
                return (
                  <button
                    key={cam.id}
                    type="button"
                    onClick={() => setPreset(cam.id)}
                    className={`rounded-full px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.12em] transition-all duration-300 ${
                      active
                        ? "bg-emerald font-bold text-ink shadow-[0_0_14px_rgba(0,229,160,0.55)]"
                        : "text-muted hover:text-paper"
                    }`}
                  >
                    {cam.label}
                  </button>
                );
              })}
            </div>

            {/* Row 2: Lens Focal Length & Subject Motion Speed */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line-soft pt-2">
              <div className="flex items-center gap-1" role="group" aria-label="Lens focal length">
                <span className="inline-flex items-center gap-1 px-2 text-[10px] font-mono uppercase tracking-[0.16em] text-muted">
                  <Focus size={11} className="text-emerald" aria-hidden="true" />
                  Lens
                </span>
                {LENSES.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLens(l)}
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-mono transition-colors ${
                      lens === l
                        ? "border border-emerald/50 bg-emerald/15 font-semibold text-emerald"
                        : "text-muted hover:text-paper"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1" role="group" aria-label="Subject speed">
                <span className="inline-flex items-center gap-1 px-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-muted">
                  <Gauge size={11} className="text-emerald" aria-hidden="true" />
                  Subj
                </span>
                {SPEEDS.map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => setSubjectSpeed(sp)}
                    className={`rounded-full px-2 py-0.5 text-[10px] font-mono transition-colors ${
                      subjectSpeed === sp
                        ? "border border-emerald/50 bg-emerald/15 font-semibold text-emerald"
                        : "text-muted hover:text-paper"
                    }`}
                  >
                    {sp}×
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Hint */}
      <motion.button
        type="button"
        onClick={() => scrollToSection("about")}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 0.85, duration: 0.8 }}
        className="label-mono absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors hover:text-emerald lg:inline-flex"
        aria-label="Scroll to About section"
      >
        <span>Scroll</span>
        <motion.span
          animate={reduced ? undefined : { y: [0, 7, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-7 w-px bg-gradient-to-b from-emerald via-emerald to-transparent"
          aria-hidden="true"
        />
      </motion.button>
    </section>
  );
}
