/**
 * ============================================================================
 *  PORTFOLIO CONTENT — single source of truth
 * ============================================================================
 */

export type SocialKey = "github" | "linkedin" | "instagram" | "email";

export interface SocialLink {
  key: SocialKey;
  label: string;
  href: string;
  handle?: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export type TechIconKey =
  | "html"
  | "css"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "framer"
  | "threejs"
  | "gsap"
  | "lenis"
  | "nodejs"
  | "express"
  | "python"
  | "cpp"
  | "c"
  | "java"
  | "php"
  | "api"
  | "websockets"
  | "dsa"
  | "os"
  | "dbms"
  | "networks"
  | "se"
  | "ai"
  | "sql"
  | "mysql"
  | "postgresql"
  | "mongodb"
  | "supabase"
  | "sqlite"
  | "leaflet"
  | "git"
  | "github"
  | "vscode"
  | "figma"
  | "vercel"
  | "linux"
  | "ollama"
  | "docker"
  | "postman";

export interface Skill {
  name: string;
  icon: TechIconKey;
}

export interface SkillCategory {
  id: string;
  title: string;
  caption: string;
  skills: Skill[];
}

export type ProjectPreviewKind =
  | "nestmate"
  | "nersafe"
  | "peachy"
  | "grammi"
  | "apex"
  | "hypefault"
  | "zerotrace";

export interface Project {
  number: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  howItWorks: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  /** Screenshot path in /public/projects/ — swap anytime. */
  image: string;
  /** Optional demo video (.mp4/.webm) path in /public/projects/ — takes precedence over image. */
  video?: string;
  preview: ProjectPreviewKind;
  year?: string;
}

export type TimelineKind = "education" | "experience" | "internship" | "projects" | "learning";

export interface TimelineEntry {
  kind: TimelineKind;
  period: string;
  title: string;
  organization: string;
  location?: string;
  description: string;
  coursework?: string;
  highlights?: string[];
  projectLinks?: { label: string; targetId: string }[];
  link?: { label: string; href: string };
}

/* -------------------------------------------------------------------------- */
/*  IDENTITY                                                                  */
/* -------------------------------------------------------------------------- */

export const profile = {
  firstName: "Aadi",
  lastName: "Arora",
  fullName: "Aadi Arora",
  logo: { first: "AADI", second: "ARORA" },
  role: "Full Stack Developer",
  location: "Ghaziabad, India",
  email: "aadiarora634@gmail.com",
  resumeUrl: "/Aadi_Arora_Resume.pdf",
  availability: "Available for opportunities",
  isAvailable: true,
  heroIntro:
    "Hi, I'm Aadi Arora — a Full Stack Developer crafting modern, scalable, and visually engaging digital experiences.",
  siteUrl: "https://potfolio-iota-beryl.vercel.app",
  seoDescription:
    "Aadi Arora — Full Stack Developer building modern, scalable and visually engaging web experiences with Next.js, TypeScript and Three.js.",
};

/* -------------------------------------------------------------------------- */
/*  SOCIAL LINKS                                                              */
/* -------------------------------------------------------------------------- */

export const socials: SocialLink[] = [
  { key: "github", label: "GitHub", href: "https://github.com/sanchitaadi", handle: "@sanchitaadi" },
  {
    key: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com", // TODO: replace with your /in/your-handle URL
    handle: "Connect on LinkedIn",
  },
  { key: "instagram", label: "Instagram", href: "", handle: "" },
  { key: "email", label: "Email", href: `mailto:${profile.email}`, handle: profile.email },
];

export const activeSocials = socials.filter((s) => s.href.trim() !== "");

/* -------------------------------------------------------------------------- */
/*  NAVIGATION                                                                */
/* -------------------------------------------------------------------------- */

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/* -------------------------------------------------------------------------- */
/*  ABOUT                                                                     */
/* -------------------------------------------------------------------------- */

export const about = {
  heading: ["BEHIND", "THE CODE."],
  description:
    "I'm Aadi Arora, a Full Stack Developer passionate about transforming ideas into functional, beautiful digital products. I enjoy building modern web applications, exploring new technologies, and solving real-world problems through code.",
  cards: [
    {
      icon: "layers" as const,
      title: "Full Stack Development",
      text: "Interfaces, APIs and databases — building complete products end to end.",
    },
    {
      icon: "spark" as const,
      title: "Creative Problem Solving",
      text: "Breaking real-world problems down into clean, practical solutions.",
    },
    {
      icon: "learning" as const,
      title: "Continuous Learning",
      text: "Constantly exploring new tools, patterns and technologies.",
    },
  ],
  marquee: [
    "Full Stack Developer",
    "Next.js",
    "TypeScript",
    "React",
    "Python",
    "C++",
    "Three.js",
    "Node.js",
    "Supabase",
    "PostgreSQL",
    "Tailwind CSS",
    "MySQL",
  ],
};

/* -------------------------------------------------------------------------- */
/*  SKILLS — Top 10 primary + "Also familiar with" tags                       */
/* -------------------------------------------------------------------------- */

export const primarySkills: Skill[] = [
  { name: "Next.js", icon: "nextjs" },
  { name: "React", icon: "react" },
  { name: "TypeScript", icon: "typescript" },
  { name: "JavaScript", icon: "javascript" },
  { name: "Tailwind CSS", icon: "tailwind" },
  { name: "Three.js", icon: "threejs" },
  { name: "Node.js", icon: "nodejs" },
  { name: "Python", icon: "python" },
  { name: "Supabase", icon: "supabase" },
  { name: "MySQL", icon: "mysql" },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    caption: "Interfaces, 3D & motion",
    skills: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Framer Motion", icon: "framer" },
      { name: "Three.js", icon: "threejs" },
      { name: "GSAP", icon: "gsap" },
      { name: "Lenis", icon: "lenis" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Core CS",
    caption: "Servers, languages & BCA fundamentals",
    skills: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express.js", icon: "express" },
      { name: "Python", icon: "python" },
      { name: "C++", icon: "cpp" },
      { name: "C", icon: "c" },
      { name: "Java", icon: "java" },
      { name: "PHP", icon: "php" },
      { name: "REST APIs", icon: "api" },
      { name: "WebSockets", icon: "websockets" },
      { name: "DSA & OOP", icon: "dsa" },
      { name: "DBMS", icon: "dbms" },
      { name: "Operating Systems", icon: "os" },
      { name: "Computer Networks", icon: "networks" },
      { name: "Software Engineering", icon: "se" },
      { name: "AI APIs", icon: "ai" },
    ],
  },
  {
    id: "database",
    title: "Database & Geo",
    caption: "Data modeling, storage & GIS",
    skills: [
      { name: "SQL", icon: "sql" },
      { name: "MySQL", icon: "mysql" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Supabase", icon: "supabase" },
      { name: "SQLite", icon: "sqlite" },
      { name: "Leaflet / GIS", icon: "leaflet" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    caption: "Workflow, AI & deployment",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "VS Code", icon: "vscode" },
      { name: "Figma", icon: "figma" },
      { name: "Vercel", icon: "vercel" },
      { name: "Linux", icon: "linux" },
      { name: "Ollama", icon: "ollama" },
      { name: "Docker", icon: "docker" },
      { name: "Postman", icon: "postman" },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  PROJECTS — data array with swappable image/video slots + URLs             */
/* -------------------------------------------------------------------------- */

export const projects: Project[] = [
  {
    number: "01",
    slug: "nestmate",
    title: "NestMate",
    tagline: "Flatmate discovery platform",
    description:
      "A flatmate discovery and zero-brokerage rental platform built to help people find compatible roommates across major Indian tech hubs.",
    howItWorks:
      "Users set preferences for budget, location, cleanliness, sleep schedule, food habits, and move-in date. A 7-factor compatibility engine scores matches, while a mutual-consent privacy shield keeps phone numbers and addresses hidden until both parties connect.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    liveUrl: "",
    githubUrl: "https://github.com/sanchitaadi/flatmate",
    image: "/projects/nestmate.svg",
    video: "",
    preview: "nestmate",
  },
  {
    number: "02",
    slug: "ner-safe",
    title: "NER-SAFE",
    tagline: "Disaster intelligence platform",
    description:
      "A disaster intelligence platform focused on landslide risk monitoring, road connectivity tracking, and early warning for India's North Eastern Region.",
    howItWorks:
      "Combines an interactive Leaflet/OpenStreetMap GIS dashboard with a deterministic risk engine, AI prediction endpoints, and field-report workflows to monitor terrain zones and surface timely severity alerts.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Leaflet", "OpenStreetMap"],
    liveUrl: "",
    githubUrl: "",
    image: "/projects/ner-safe.svg",
    video: "",
    preview: "nersafe",
  },
  {
    number: "03",
    slug: "peachy-plate",
    title: "Peachy Plate",
    tagline: "Food products e-commerce",
    description:
      "A multi-concept packaged food retail e-commerce platform featuring product comparison, cart management, and a full admin dashboard.",
    howItWorks:
      "A Next.js storefront communicates with REST APIs and MySQL to power category browsing, side-by-side nutrition/price specification comparisons, tote/cart state, and an admin panel for inventory and orders.",
    tech: ["Next.js", "TypeScript", "PHP", "MySQL", "REST APIs"],
    liveUrl: "",
    githubUrl: "https://github.com/sanchitaadi/foodproduct",
    image: "/projects/peachy-plate.svg",
    video: "",
    preview: "peachy",
  },
  {
    number: "04",
    slug: "grammi",
    title: "Grammi",
    tagline: "Offline local AI voice assistant",
    description:
      "A privacy-first local AI voice and text assistant engineered to run completely offline on Windows without any cloud fallback.",
    howItWorks:
      "Accepts text or push-to-talk speech via local Vosk recognition, sends prompts strictly to a local Ollama model (qwen2.5:3b) with rotating logs, and speaks replies aloud using lazy-initialized pyttsx3 Windows TTS.",
    tech: ["Python", "Ollama", "Vosk", "pyttsx3"],
    liveUrl: "",
    githubUrl: "",
    image: "/projects/grammi.svg",
    video: "",
    preview: "grammi",
  },
  {
    number: "05",
    slug: "apex-public-school",
    title: "Apex Public School",
    tagline: "School website & dynamic CMS",
    description:
      "A full-stack school web platform and CMS built for Apex Public School with admissions, announcements, faculty directory, and interactive PDF flipbooks.",
    howItWorks:
      "Built with Next.js App Router and Supabase (PostgreSQL, Row-Level Security policies, and Storage buckets) so administrators can update notices, faculty profiles, and campus documents dynamically.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    liveUrl: "",
    githubUrl: "https://github.com/sanchitaadi/apex-2-base",
    image: "/projects/apex.svg",
    video: "",
    preview: "apex",
  },
  {
    number: "06",
    slug: "hypefault",
    title: "HypeFault",
    tagline: "Streetwear e-commerce storefront",
    description:
      "A modern streetwear and apparel brand storefront featuring smooth scroll choreography, interactive product galleries, and responsive UI.",
    howItWorks:
      "Combines Next.js and Tailwind CSS with GSAP/Lenis smooth scrolling, Swiper product carousels, QR/contact integrations, and Supabase-backed catalog data for a fast mobile-first shopping experience.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Supabase"],
    liveUrl: "https://hypefault-phi.vercel.app",
    githubUrl: "https://github.com/sanchitaadi/hypefault",
    image: "/projects/hypefault.svg",
    video: "",
    preview: "hypefault",
  },
  {
    number: "07",
    slug: "zerotrace-ai",
    title: "ZeroTrace AI",
    tagline: "AI cybersecurity command center",
    description:
      "An enterprise-style AI cybersecurity command center for natural-language operational planning, ethical vulnerability audits, and executive reporting.",
    howItWorks:
      "Parses plain-English commands into structured task plans, enforces explicit target authorization and allowlists, runs Recon, Network, Web, and Endpoint agents over WebSockets using local Ollama or cloud adapters, and exports HTML/JSON reports.",
    tech: ["Python", "Next.js", "Ollama", "WebSockets", "SQLite"],
    liveUrl: "",
    githubUrl: "https://github.com/sanchitaadi/zerotrace",
    image: "/projects/zerotrace.svg",
    video: "",
    preview: "zerotrace",
  },
];

/* -------------------------------------------------------------------------- */
/*  TIMELINE — Story order (oldest to newest)                                 */
/* -------------------------------------------------------------------------- */

export const timeline: TimelineEntry[] = [
  {
    kind: "education",
    period: "Completed 2025",
    title: "High School",
    organization: "Khaitan Public School",
    location: "Ghaziabad, Uttar Pradesh",
    description: "Completed senior secondary education.",
  },
  {
    kind: "education",
    period: "2025 – 2028 (expected)",
    title: "Bachelor of Computer Applications (BCA)",
    organization: "Jagannath International Management School (JIMS)",
    location: "New Delhi, India",
    description: "Undergraduate studies in computer applications and software development.",
    coursework:
      "Coursework: DSA & OOP, DBMS, Operating Systems, Computer Networks, Software Engineering, Python & C++",
  },
  {
    kind: "projects",
    period: "2026 – Present",
    title: "Independent Development Projects",
    organization: "Personal work",
    description:
      "Designing and building full stack products from idea to working application.",
    projectLinks: [
      { label: "NestMate", targetId: "project-nestmate" },
      { label: "NER-SAFE", targetId: "project-ner-safe" },
      { label: "Peachy Plate", targetId: "project-peachy-plate" },
      { label: "Grammi", targetId: "project-grammi" },
      { label: "Apex Public School", targetId: "project-apex-public-school" },
      { label: "HypeFault", targetId: "project-hypefault" },
      { label: "ZeroTrace AI", targetId: "project-zerotrace-ai" },
    ],
    highlights: ["Next.js", "Supabase", "Python & AI", "PHP & MySQL"],
  },
  {
    kind: "experience",
    period: "Apr 2026 – Present",
    title: "Website Designer",
    organization: "Winoraa Global Events and Experiences",
    location: "Ghaziabad, India",
    description:
      "Developing responsive website layouts, collaborating on engaging interfaces, and testing across devices and browsers for performance and consistency.",
    highlights: ["Responsive design", "UI collaboration", "Cross-browser testing"],
    link: { label: "winoraaglobal.com", href: "https://www.winoraaglobal.com/" },
  },
  {
    kind: "internship",
    period: "15 Jun 2026 – 26 Jul 2026",
    title: "Web Development & Website Management Intern",
    organization: "Winoraa Global",
    location: "Offline",
    description:
      "Completed an offline internship in Web Development and Website Management, contributing to live website updates, maintenance, and front-end improvements.",
    highlights: ["Web Development", "Website Management", "Offline Internship"],
    link: { label: "winoraaglobal.com", href: "https://www.winoraaglobal.com/" },
  },
  {
    kind: "learning",
    period: "Now",
    title: "Currently Learning",
    organization: "Ongoing growth",
    description:
      "Deepening fundamentals and expanding into new areas of software engineering.",
    highlights: ["Advanced Next.js", "Backend Development", "System Design", "AI & Machine Learning"],
  },
];

/* -------------------------------------------------------------------------- */
/*  CONTACT                                                                   */
/* -------------------------------------------------------------------------- */

export const contact = {
  heading: ["LET'S BUILD", "SOMETHING GREAT."],
  text: "Have an idea, project, or opportunity? Let's turn it into something meaningful.",
};

export const footer = {
  tagline: "DESIGNED & DEVELOPED WITH PASSION.",
};
