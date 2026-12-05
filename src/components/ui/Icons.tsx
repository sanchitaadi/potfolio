import {
  Binary,
  Bot,
  Box,
  Braces,
  Code2,
  Cpu,
  Database,
  HardDrive,
  Layers,
  Mail,
  MapPin,
  Network,
  Radio,
  Send,
  Server,
  Sparkles,
  Terminal,
  Triangle,
  Wind,
  Zap,
} from "lucide-react";
import type { SVGProps } from "react";
import type { SocialKey, TechIconKey } from "@/data/portfolio";
import { brandPaths } from "./brand-paths";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Glyph({ d, size = 20, ...rest }: IconProps & { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path d={d} />
    </svg>
  );
}

/* Simplified glyphs for brands not available in Simple Icons. */
const LINKEDIN =
  "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z";
const VSCODE =
  "M17.2 1.6 7.6 10.4 3.5 7.3 1.8 8.1v7.8l1.7.8 4.1-3.1 9.6 8.8 5-2.4V4l-5-2.4Zm-.2 6v8.8L11.3 12 17 7.6ZM3.9 9.9 6.1 12l-2.2 2.1V9.9Z";

export function SocialIcon({ name, size = 18, ...rest }: IconProps & { name: SocialKey }) {
  switch (name) {
    case "github":
      return <Glyph d={brandPaths.github} size={size} {...rest} />;
    case "instagram":
      return <Glyph d={brandPaths.instagram} size={size} {...rest} />;
    case "linkedin":
      return <Glyph d={LINKEDIN} size={size} {...rest} />;
    case "email":
      return <Mail width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function TechIcon({ name, size = 26, ...rest }: IconProps & { name: TechIconKey }) {
  switch (name) {
    case "api":
      return <Braces width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
    case "vscode":
      return <Glyph d={VSCODE} size={size} {...rest} />;
    case "python":
    case "linux":
      return <Terminal width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
    case "cpp":
    case "c":
      return <Cpu width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
    case "java":
      return <Code2 width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
    case "os":
      return <HardDrive width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
    case "networks":
      return <Network width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
    case "se":
      return <Layers width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
    case "express":
      return <Server width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
    case "postgresql":
    case "mongodb":
    case "sqlite":
    case "dbms":
    case "sql":
      return <Database width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
    case "framer":
    case "ai":
      return <Sparkles width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
    case "threejs":
    case "docker":
      return <Box width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
    case "vercel":
      return <Triangle width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
    case "gsap":
      return <Zap width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
    case "lenis":
      return <Wind width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
    case "websockets":
      return <Radio width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
    case "dsa":
      return <Binary width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
    case "leaflet":
      return <MapPin width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
    case "ollama":
      return <Bot width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
    case "postman":
      return <Send width={size} height={size} strokeWidth={1.6} aria-hidden="true" />;
    default:
      return <Glyph d={brandPaths[name]} size={size} {...rest} />;
  }
}
