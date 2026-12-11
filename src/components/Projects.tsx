"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import Magnetic from "@/components/ui/Magnetic";
import { SocialIcon } from "@/components/ui/Icons";
import { projects, type Project } from "@/data/portfolio";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { lockScroll } from "@/lib/scroll";

function ProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (p: Project) => void;
}) {
  return (
    <div id={`project-${project.slug}`} className="scroll-mt-24">
      <TiltCard
        max={4}
        className="group relative overflow-hidden rounded-3xl border border-line bg-card/80 p-7 backdrop-blur-xl transition-colors duration-300 hover:border-emerald/55 sm:p-9"
      >
        {/* Cinema viewfinder corner brackets on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-3.5 h-3.5 w-3.5 border-l border-t border-emerald/0 transition-all duration-300 group-hover:border-emerald/75"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-3.5 h-3.5 w-3.5 border-r border-t border-emerald/0 transition-all duration-300 group-hover:border-emerald/75"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3.5 left-3.5 h-3.5 w-3.5 border-b border-l border-emerald/0 transition-all duration-300 group-hover:border-emerald/75"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3.5 right-3.5 h-3.5 w-3.5 border-b border-r border-emerald/0 transition-all duration-300 group-hover:border-emerald/75"
        />
        <div className="flex flex-col justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="label-mono text-emerald">Project {project.number}</span>
              <span className="label-mono text-muted">{project.tagline}</span>
            </div>

            <h3 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-paper sm:text-4xl">
              {project.title}
            </h3>

            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-paper/85 sm:text-base">
              {project.description}
            </p>

            <div className="mt-5 rounded-2xl border border-line-soft bg-ink-2/75 p-4 sm:p-5">
              <p className="label-mono text-[10px] text-emerald">How it works</p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                {project.howItWorks}
              </p>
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

          {/* Live Demo + GitHub buttons on every card */}
          <div className="flex flex-wrap items-center gap-3 border-t border-line-soft pt-5">
            <Magnetic>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-ink"
                >
                  Live Demo
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelect(project)}
                  className="btn-glow inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-ink"
                >
                  Live Demo
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              )}
            </Magnetic>

            <Magnetic>
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository (opens in a new tab)`}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-2/90 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-paper transition-colors duration-300 hover:border-emerald/60 hover:text-emerald"
                >
                  <SocialIcon name="github" size={15} />
                  <span>GitHub</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelect(project)}
                  aria-label={`${project.title} GitHub details`}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-2/90 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted transition-colors duration-300 hover:border-emerald/60 hover:text-paper"
                >
                  <SocialIcon name="github" size={15} />
                  <span>GitHub</span>
                </button>
              )}
            </Magnetic>
          </div>
        </div>
      </TiltCard>
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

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
      className="relative z-10 overflow-hidden border-t border-line-soft bg-ink-2/55 py-20 sm:py-28"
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

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {projects.map((project, idx) => (
            <Reveal key={project.slug} delay={Math.min(0.24, idx * 0.05)}>
              <ProjectCard project={project} onSelect={setSelected} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Project Overview Modal — portaled to body */}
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
                  className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-emerald/35 bg-card p-7 shadow-[0_24px_80px_rgba(0,0,0,0.8)] sm:p-8"
                >
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close project details"
                    className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-ink/80 text-paper transition-colors hover:border-emerald hover:text-emerald"
                  >
                    <X size={16} />
                  </button>

                  <div className="flex items-center gap-4 pr-10">
                    <span className="label-mono text-emerald">Project {selected.number}</span>
                    <span className="label-mono text-muted">{selected.tagline}</span>
                  </div>

                  <h3
                    id="project-modal-title"
                    className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-paper"
                  >
                    {selected.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-paper/85 sm:text-base">
                    {selected.description}
                  </p>

                  <div className="mt-4 rounded-2xl border border-line bg-ink-2/80 p-4">
                    <p className="label-mono text-[10px] text-emerald">How it works</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                      {selected.howItWorks}
                    </p>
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
                      {selected.liveUrl ? (
                        <a
                          href={selected.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-glow inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-ink"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="label-mono text-muted">
                          Live demo link coming soon
                        </span>
                      )}
                      {selected.githubUrl ? (
                        <a
                          href={selected.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:border-emerald hover:text-emerald"
                        >
                          <SocialIcon name="github" size={15} />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <span className="label-mono text-muted">• Private repository</span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      className="rounded-full border border-line px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:border-emerald/50 hover:text-paper"
                    >
                      Close
                    </button>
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
