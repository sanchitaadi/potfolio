import type Lenis from "lenis";

/**
 * Global handle to the Lenis instance (set by <SmoothScroll />).
 * Falls back to native scrolling when Lenis is disabled
 * (e.g. prefers-reduced-motion).
 */
let lenisInstance: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export function getLenis() {
  return lenisInstance;
}

const NAV_OFFSET = 72;

export function scrollToSection(id: string) {
  if (typeof window === "undefined") return;

  if (id === "home" || id === "top") {
    if (lenisInstance) lenisInstance.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    return;
  }

  const el = document.getElementById(id);
  if (!el) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset: id === "home" ? 0 : -NAV_OFFSET + 8, duration: 1.4 });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET + 8;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }

  // Move focus for keyboard / screen-reader users without jumping the page.
  el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function lockScroll(locked: boolean) {
  if (lenisInstance) {
    if (locked) lenisInstance.stop();
    else lenisInstance.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}
