"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { navItems, profile } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { lockScroll, scrollToSection } from "@/lib/scroll";

export default function Navbar() {
  const reduced = useReducedMotion();
  const ids = useMemo(() => navItems.map((n) => n.id), []);
  const active = useActiveSection(ids);

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    lockScroll(menuOpen);
    return () => lockScroll(false);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  function handleNav(id: string) {
    setMenuOpen(false);
    scrollToSection(id);
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-line bg-ink/80 py-3.5 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent py-5"
        }`}
      >
        <div className="container-x flex items-center justify-between gap-6">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNav("home");
            }}
            className="group relative inline-flex items-baseline gap-0.5 font-display text-lg font-extrabold tracking-tight text-paper sm:text-xl"
            aria-label={`${profile.fullName} — back to top`}
          >
            <span>{profile.logo.first}</span>
            <span className="text-emerald transition-transform duration-300 group-hover:scale-125">.</span>
            <span className="text-paper/85 transition-colors duration-300 group-hover:text-paper">
              {profile.logo.second}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.id);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-300 ${
                    isActive ? "text-paper" : "text-muted hover:text-paper"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                        duration: reduced ? 0.01 : undefined,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-emerald/30 bg-emerald/10"
                    />
                  )}
                  <span className="relative flex items-center gap-1.5">
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-emerald shadow-[0_0_8px_rgba(0,229,160,0.9)]"
                        aria-hidden="true"
                      />
                    )}
                    {item.label}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNav("contact");
              }}
              className="btn-glow hidden items-center gap-2 rounded-full bg-emerald px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-ink transition-transform duration-300 hover:-translate-y-0.5 sm:inline-flex"
            >
              Let&apos;s Talk
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-ink-2/90 text-paper transition-colors hover:border-emerald/50 hover:text-emerald lg:hidden"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-ink/98 px-6 pb-10 pt-6 backdrop-blur-2xl lg:hidden"
          >
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-30 mask-radial-fade" />

            <div className="relative flex items-center justify-between pb-6">
              <span className="font-display text-lg font-extrabold tracking-tight text-paper">
                {profile.logo.first}
                <span className="text-emerald">.</span>
                <span className="text-paper/85">{profile.logo.second}</span>
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-ink-2/90 text-paper transition-colors hover:border-emerald/50 hover:text-emerald"
              >
                <X size={18} />
              </button>
            </div>

            <nav aria-label="Mobile navigation links" className="relative flex flex-col gap-2">
              {navItems.map((item, idx) => {
                const isActive = active === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(item.id);
                    }}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.4, ease: EASE_OUT_EXPO }}
                    className={`group flex items-baseline justify-between border-b border-line-soft py-4 ${
                      isActive ? "text-emerald" : "text-paper"
                    }`}
                  >
                    <span className="text-display text-3xl tracking-tight">{item.label}</span>
                    <span className="label-mono text-muted group-hover:text-emerald">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="relative space-y-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav("contact");
                }}
                className="btn-glow flex w-full items-center justify-center rounded-full bg-emerald py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-ink"
              >
                Let&apos;s Talk
              </a>
              <p className="label-mono text-center text-muted">
                {profile.fullName} — {profile.role}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
