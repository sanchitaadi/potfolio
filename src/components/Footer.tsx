"use client";

import { ArrowUp } from "lucide-react";
import { SocialIcon } from "@/components/ui/Icons";
import { activeSocials, footer, navItems, profile } from "@/data/portfolio";
import { scrollToSection } from "@/lib/scroll";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-line bg-ink/85 py-14 backdrop-blur-md">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
          {/* Brand & Tagline */}
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("home");
              }}
              className="inline-flex items-baseline gap-0.5 font-display text-xl font-extrabold tracking-tight text-paper"
            >
              <span>{profile.logo.first}</span>
              <span className="text-emerald">.</span>
              <span className="text-paper/85">{profile.logo.second}</span>
            </a>
            <p className="label-mono mt-3 text-muted">{footer.tagline}</p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className="text-sm font-medium text-muted transition-colors hover:text-emerald"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Socials + Back to Top */}
          <div className="flex flex-wrap items-center gap-3">
            {activeSocials.map((social) => {
              const isEmail = social.key === "email";
              return (
                <a
                  key={social.key}
                  href={social.href}
                  target={isEmail ? undefined : "_blank"}
                  rel={isEmail ? undefined : "noopener noreferrer"}
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald/50 hover:text-emerald"
                >
                  <SocialIcon name={social.key} size={16} />
                </a>
              );
            })}

            <button
              type="button"
              onClick={() => scrollToSection("home")}
              aria-label="Back to top"
              className="ml-2 inline-flex h-10 items-center gap-2 rounded-full border border-emerald/30 bg-emerald/10 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-emerald transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald hover:text-ink"
            >
              <span>Top</span>
              <ArrowUp size={14} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-line-soft pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            &copy; {year} {profile.fullName}. All rights reserved.
          </p>
          <p className="label-mono">{profile.location}</p>
        </div>
      </div>
    </footer>
  );
}
