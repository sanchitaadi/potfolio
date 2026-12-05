"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  GraduationCap,
  Layers,
  MapPin,
  Mic,
  ShieldCheck,
  ShoppingBag,
  Users,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import Magnetic from "@/components/ui/Magnetic";
import { SocialIcon } from "@/components/ui/Icons";
import { projects, type Project, type ProjectPreviewKind } from "@/data/portfolio";
import { useIsDesktop } from "@/hooks/useMediaQuery";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { lockScroll } from "@/lib/scroll";

const ProjectDistortion = dynamic(() => import("@/components/3d/ProjectDistortion"), {
  ssr: false,
});

function ProjectVisual({
  project,
  hovered,
  mouse,
}: {
  project: Project;
  hovered: boolean;
  mouse: { x: number; y: number };
}) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <GeneratedPreview kind={project.preview} title={project.title} />
      <ProjectDistortion hovered={hovered} mouse={mouse} />
    </div>
  );
}

function GeneratedPreview({ kind, title }: { kind: ProjectPreviewKind; title: string }) {
  if (kind === "nestmate") {
    return (
      <div
        aria-label={`${title} interface preview`}
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#071510] via-ink-2 to-[#040907] p-6 transition-transform duration-700 ease-out group-hover:scale-105"
      >
        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-cyan/20 blur-3xl" />
        <div className="flex items-center justify-between">
          <span className="label-mono inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-cyan">
            <Users size={12} aria-hidden="true" />
            Flatmate Matching
          </span>
          <span className="label-mono text-muted">7-Factor Score</span>
        </div>

        <div className="my-auto grid gap-3 py-4">
          {[
            { name: "Compatible Match", meta: "Lifestyle • Budget • Location", badge: "Match" },
            { name: "Verified Listing", meta: "Zero-brokerage • Mutual consent", badge: "Verified" },
          ].map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between rounded-xl border border-line bg-card/90 px-4 py-3 backdrop-blur-sm"
            >
              <div>
                <p className="text-sm font-semibold text-paper">{row.name}</p>
                <p className="text-xs text-muted">{row.meta}</p>
              </div>
              <span className="label-mono rounded-full border border-cyan/30 bg-cyan/10 px-2.5 py-1 text-[10px] text-cyan">
                {row.badge}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-line-soft pt-3 text-xs text-muted">
          <span>Next.js + Supabase</span>
          <span className="text-cyan">NestMate UI</span>
        </div>
      </div>
    );
  }

  if (kind === "nersafe") {
    return (
      <div
        aria-label={`${title} interface preview`}
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#071310] via-ink-2 to-[#050706] p-6 transition-transform duration-700 ease-out group-hover:scale-105"
      >
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-45" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet/30" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/40" />

        <div className="relative flex items-center justify-between">
          <span className="label-mono inline-flex items-center gap-2 rounded-full border border-violet/35 bg-violet/15 px-3 py-1 text-cyan">
            <MapPin size={12} aria-hidden="true" />
            North East India GIS
          </span>
          <span className="label-mono text-muted">Leaflet + OSM</span>
        </div>

        <div className="relative my-auto flex items-center justify-center py-6">
          <div className="relative flex items-center gap-3 rounded-2xl border border-cyan/35 bg-ink/85 px-4 py-3 backdrop-blur-md">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan animate-pulse-dot" />
            <div>
              <p className="text-xs font-semibold text-paper">Landslide Risk Monitor</p>
              <p className="text-[11px] text-muted">Early warning &amp; terrain alerts</p>
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-between border-t border-line-soft pt-3 text-xs text-muted">
          <span>Interactive Map Layer</span>
          <span className="text-cyan">NER-SAFE</span>
        </div>
      </div>
    );
  }

  if (kind === "grammi") {
    return (
      <div
        aria-label={`${title} interface preview`}
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#061812] via-ink-2 to-[#040706] p-6 transition-transform duration-700 ease-out group-hover:scale-105"
      >
        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-emerald/15 blur-3xl" />
        <div className="flex items-center justify-between">
          <span className="label-mono inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1 text-emerald">
            <Mic size={12} aria-hidden="true" />
            Offline Voice &amp; Chat
          </span>
          <span className="label-mono text-muted">Ollama + Vosk</span>
        </div>

        <div className="my-auto space-y-2.5 py-4">
          <div className="rounded-xl border border-line bg-card/90 px-4 py-3">
            <p className="label-mono text-[10px] text-emerald">Local Pipeline</p>
            <p className="mt-1 text-xs text-paper">Vosk STT → Ollama (qwen2.5:3b) → pyttsx3 TTS</p>
          </div>
          <div className="rounded-xl border border-line-soft bg-ink/80 px-4 py-2.5">
            <p className="text-[11px] text-muted">100% air-gapped — zero cloud fallback</p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line-soft pt-3 text-xs text-muted">
          <span>Python Assistant</span>
          <span className="text-emerald">Grammi Phase 1</span>
        </div>
      </div>
    );
  }

  if (kind === "apex") {
    return (
      <div
        aria-label={`${title} interface preview`}
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#071611] via-ink-2 to-[#050706] p-6 transition-transform duration-700 ease-out group-hover:scale-105"
      >
        <div className="pointer-events-none absolute -left-10 top-1/3 h-44 w-44 rounded-full bg-emerald/15 blur-3xl" />
        <div className="flex items-center justify-between">
          <span className="label-mono inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1 text-emerald">
            <GraduationCap size={12} aria-hidden="true" />
            School CMS Platform
          </span>
          <span className="label-mono text-muted">Next.js + Supabase</span>
        </div>

        <div className="my-auto grid grid-cols-2 gap-3 py-4">
          <div className="rounded-xl border border-line bg-card/90 p-3.5">
            <p className="text-xs font-semibold text-paper">Admissions &amp; Notices</p>
            <p className="mt-0.5 text-[11px] text-muted">Dynamic RLS-backed CMS</p>
          </div>
          <div className="rounded-xl border border-line bg-card/90 p-3.5">
            <p className="text-xs font-semibold text-paper">Faculty &amp; Flipbooks</p>
            <p className="mt-0.5 text-[11px] text-muted">Supabase Storage + PDF</p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line-soft pt-3 text-xs text-muted">
          <span>Dynamic School Portal</span>
          <span className="text-emerald">Apex Public School</span>
        </div>
      </div>
    );
  }

  if (kind === "zerotrace") {
    return (
      <div
        aria-label={`${title} interface preview`}
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#061812] via-ink-2 to-[#040706] p-6 transition-transform duration-700 ease-out group-hover:scale-105"
      >
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
        <div className="relative flex items-center justify-between">
          <span className="label-mono inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1 text-emerald">
            <ShieldCheck size={12} aria-hidden="true" />
            Cyber Ops Command
          </span>
          <span className="label-mono text-muted">Multi-Agent AI</span>
        </div>

        <div className="relative my-auto space-y-2.5 py-4">
          <div className="flex items-center justify-between rounded-xl border border-line bg-card/90 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Cpu size={15} className="text-emerald" aria-hidden="true" />
              <span className="text-xs font-semibold text-paper">Recon • Network • Web • Endpoint</span>
            </div>
            <span className="label-mono text-[10px] text-emerald">Active</span>
          </div>
          <div className="rounded-xl border border-line-soft bg-ink/85 px-4 py-2.5">
            <p className="text-[11px] text-muted">Natural-language planning + HTML/JSON audit reports</p>
          </div>
        </div>

        <div className="relative flex items-center justify-between border-t border-line-soft pt-3 text-xs text-muted">
          <span>Ollama + WebSockets + SQLite</span>
          <span className="text-emerald">ZeroTrace AI</span>
        </div>
      </div>
    );
  }

  if (kind === "hypefault") {
    return (
      <div
        aria-label={`${title} interface preview`}
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#071611] via-ink-2 to-[#040706] p-6 transition-transform duration-700 ease-out group-hover:scale-105"
      >
        <div className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-emerald/15 blur-3xl" />
        <div className="flex items-center justify-between">
          <span className="label-mono inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1 text-emerald">
            <Zap size={12} aria-hidden="true" />
            Streetwear Storefront
          </span>
          <span className="label-mono text-muted">GSAP + Lenis</span>
        </div>

        <div className="my-auto grid grid-cols-2 gap-3 py-4">
          <div className="rounded-xl border border-line bg-card/90 p-3.5">
            <p className="text-xs font-semibold text-paper">Drop Catalog</p>
            <p className="mt-0.5 text-[11px] text-muted">Swiper + Supabase</p>
          </div>
          <div className="rounded-xl border border-line bg-card/90 p-3.5">
            <p className="text-xs font-semibold text-paper">Motion UI</p>
            <p className="mt-0.5 text-[11px] text-muted">Scroll choreography</p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line-soft pt-3 text-xs text-muted">
          <span>Next.js Apparel Brand</span>
          <span className="text-emerald">HypeFault</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={`${title} interface preview`}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0c1a14] via-ink-2 to-[#050706] p-6 transition-transform duration-700 ease-out group-hover:scale-105"
    >
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-magenta/20 blur-3xl" />

      <div className="flex items-center justify-between">
        <span className="label-mono inline-flex items-center gap-2 rounded-full border border-magenta/30 bg-magenta/10 px-3 py-1 text-magenta">
          <ShoppingBag size={12} aria-hidden="true" />
          Storefront &amp; Admin
        </span>
        <span className="label-mono text-muted">PHP + MySQL</span>
      </div>

      <div className="my-auto grid grid-cols-2 gap-3 py-4">
        <div className="rounded-xl border border-line bg-card/90 p-3.5">
          <Layers size={16} className="mb-2 text-cyan" aria-hidden="true" />
          <p className="text-xs font-semibold text-paper">Catalog Engine</p>
          <p className="mt-0.5 text-[11px] text-muted">Products &amp; categories</p>
        </div>
        <div className="rounded-xl border border-line bg-card/90 p-3.5">
          <ShoppingBag size={16} className="mb-2 text-magenta" aria-hidden="true" />
          <p className="text-xs font-semibold text-paper">Admin Panel</p>
          <p className="mt-0.5 text-[11px] text-muted">Inventory &amp; orders</p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-line-soft pt-3 text-xs text-muted">
        <span>Next.js E-Commerce</span>
        <span className="text-magenta">Peachy Plate</span>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  onSelect,
  horizontal,
}: {
  project: Project;
  onSelect: (p: Project) => void;
  horizontal?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });

  return (
    <TiltCard
      max={5}
      className={`group overflow-hidden rounded-3xl border border-line bg-card/80 backdrop-blur-xl transition-colors duration-300 hover:border-cyan/55 ${
        horizontal ? "w-[min(76vw,820px)] shrink-0" : "w-full"
      }`}
    >
      <div
        data-cursor-text="VIEW"
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setMouse({
            x: (e.clientX - r.left) / r.width,
            y: (e.clientY - r.top) / r.height,
          });
        }}
        className="grid items-stretch lg:grid-cols-12"
      >
        {/* Visual Preview + WebGL Ripple Shader */}
        <div
          className={`relative overflow-hidden border-b border-line-soft bg-ink lg:col-span-5 lg:border-b-0 lg:border-r ${
            horizontal ? "min-h-[210px]" : "min-h-[240px] sm:min-h-[300px]"
          }`}
        >
          <ProjectVisual project={project} hovered={hovered} mouse={mouse} />
        </div>

        {/* Info */}
        <div
          className={`flex flex-col justify-between lg:col-span-7 ${
            horizontal ? "p-6 sm:p-7" : "p-7 sm:p-9"
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="label-mono text-cyan">Project {project.number}</span>
              <span className="label-mono text-muted">{project.tagline}</span>
            </div>

            <h3 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-paper sm:text-4xl">
              {project.title}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-paper/85 sm:text-base">{project.description}</p>

            <div className="mt-4 rounded-xl border border-line-soft bg-ink-2/70 p-3.5">
              <p className="label-mono text-[10px] text-emerald">How it works</p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{project.howItWorks}</p>
            </div>

            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line bg-ink-2/90 px-3.5 py-1.5 text-xs font-medium text-paper/85"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line-soft pt-6">
            <Magnetic>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-ink"
                >
                  View Project
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelect(project)}
                  className="btn-glow inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-ink"
                >
                  View Project
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              )}
            </Magnetic>

            {project.githubUrl && (
              <Magnetic>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository (opens in a new tab)`}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-2/90 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-paper transition-colors duration-300 hover:border-cyan/60 hover:text-cyan"
                >
                  <SocialIcon name="github" size={15} />
                  <span>GitHub</span>
                </a>
              </Magnetic>
            )}
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const isDesktop = useIsDesktop();
  const reduced = Boolean(useReducedMotion());
  const useHorizontal = isDesktop && !reduced;

  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!useHorizontal || !pinRef.current || !viewportRef.current || !trackRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;

      const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.75,
          start: "top top",
          end: () => `+=${Math.max(400, getDistance())}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const idx = Math.min(
              projects.length - 1,
              Math.max(0, Math.round(self.progress * (projects.length - 1))),
            );
            setActiveIndex(idx);
          },
        },
      });

      stRef.current = tween.scrollTrigger ?? null;
    }, pinRef);

    const timer = setTimeout(() => ScrollTrigger.refresh(), 350);
    const ro = new ResizeObserver(() => ScrollTrigger.refresh());
    ro.observe(trackRef.current);

    return () => {
      clearTimeout(timer);
      ro.disconnect();
      stRef.current = null;
      ctx.revert();
    };
  }, [useHorizontal]);

  function jumpToProject(index: number) {
    const st = stRef.current;
    if (!st) return;
    const clamped = Math.max(0, Math.min(projects.length - 1, index));
    const ratio = projects.length > 1 ? clamped / (projects.length - 1) : 0;
    const targetY = st.start + ratio * (st.end - st.start);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }

  useEffect(() => {
    lockScroll(Boolean(selected));
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [selected]);

  return (
    <section
      id="projects"
      className="relative z-10 overflow-hidden border-t border-line-soft bg-ink-2/55"
    >
      <div
        ref={pinRef}
        className={
          useHorizontal
            ? "flex min-h-screen flex-col justify-center pb-8 pt-20"
            : "py-24 sm:py-32"
        }
      >
        <div className="container-x">
          <SectionHeading
            id="projects-heading"
            index="03"
            label="Projects"
            lines={["SELECTED", "WORK."]}
            accentLine={1}
            aside={
              <p className="text-sm leading-relaxed text-muted">
                A curated selection of full stack applications — focused on real-world utility,
                clean architecture, and responsive design.
              </p>
            }
          />
        </div>

        {useHorizontal ? (
          <>
            <div ref={viewportRef} className="container-x mt-8 overflow-hidden">
              <div ref={trackRef} className="flex w-max items-stretch gap-7 pr-8">
                {projects.map((project) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    onSelect={setSelected}
                    horizontal
                  />
                ))}
              </div>
            </div>

            {/* Horizontal gallery scroll progress + Prev/Next controls */}
            <div className="container-x mt-6 flex items-center gap-4">
              <span className="label-mono text-emerald">
                {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              </span>
              <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-line-soft">
                <div
                  ref={progressBarRef}
                  className="h-full origin-left scale-x-0 bg-gradient-to-r from-emerald to-emerald-deep shadow-[0_0_12px_rgba(0,229,160,0.8)]"
                />
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => jumpToProject(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous project"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-card/80 text-paper transition-colors hover:border-emerald hover:text-emerald disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpToProject(activeIndex + 1)}
                  disabled={activeIndex === projects.length - 1}
                  aria-label="Next project"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-card/80 text-paper transition-colors hover:border-emerald hover:text-emerald disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="container-x mt-12 space-y-8">
            {projects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.08}>
                <ProjectCard project={project} onSelect={setSelected} />
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Project Overview Modal — portaled to body so fixed positioning is always viewport-relative */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelected(null)}
                className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-md"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-cyan/35 bg-card shadow-[0_24px_80px_rgba(0,0,0,0.8)]"
                >
                  <div className="relative h-56 w-full border-b border-line-soft bg-ink sm:h-64">
                    <ProjectVisual project={selected} hovered={false} mouse={{ x: 0.5, y: 0.5 }} />
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      aria-label="Close project details"
                      className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-ink/80 text-paper backdrop-blur-md transition-colors hover:border-cyan hover:text-cyan"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className="p-7 sm:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <span className="label-mono text-cyan">Project {selected.number}</span>
                      <span className="label-mono text-muted">{selected.tagline}</span>
                    </div>

                    <h3
                      id="project-modal-title"
                      className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-paper"
                    >
                      {selected.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-paper/85 sm:text-base">{selected.description}</p>

                    <div className="mt-4 rounded-2xl border border-line bg-ink-2/80 p-4">
                      <p className="label-mono text-[10px] text-emerald">How it works</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">{selected.howItWorks}</p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {selected.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-line bg-ink-2 px-3.5 py-1.5 text-xs font-medium text-paper/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line-soft pt-5">
                      <div className="flex flex-wrap items-center gap-3">
                        {selected.liveUrl && (
                          <a
                            href={selected.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-glow inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-ink"
                          >
                            <span>Live Site</span>
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </a>
                        )}
                        {selected.githubUrl ? (
                          <a
                            href={selected.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-glow inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-ink"
                          >
                            <SocialIcon name="github" size={15} />
                            <span>View Source on GitHub</span>
                          </a>
                        ) : (
                          !selected.liveUrl && (
                            <span className="label-mono text-muted">
                              Private repository — demo available on request
                            </span>
                          )
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelected(null)}
                        className="rounded-full border border-line px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:border-cyan/50 hover:text-paper"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
