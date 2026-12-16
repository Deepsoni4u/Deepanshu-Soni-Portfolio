"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  Code2, Database, ShoppingBag, Layers3, Sparkles, Globe2,
  Braces, Smartphone, Zap, Palette, Terminal, Workflow,
  Server, Cloud, Search, Gauge, Bot, Monitor
} from "lucide-react";

type Skill = {
  name: string;
  category: string;
  detail: string;
  level: "Core" | "Advanced" | "Working";
  icon: React.ComponentType<{ size?: number; className?: string }>;
};

const groups = [
  { id: "all", label: "All Skills", icon: Sparkles },
  { id: "frontend", label: "Frontend", icon: Code2 },
  { id: "backend", label: "Backend", icon: Database },
  { id: "cms", label: "CMS & Commerce", icon: ShoppingBag },
  { id: "motion", label: "Motion & 3D", icon: Zap },
  { id: "tools", label: "Tools & Growth", icon: Layers3 },
];

const skills: Skill[] = [
  { name: "HTML5", category: "frontend", detail: "Semantic structure and accessible markup", level: "Core", icon: Braces },
  { name: "CSS3", category: "frontend", detail: "Modern layouts, responsive styling and effects", level: "Core", icon: Palette },
  { name: "JavaScript", category: "frontend", detail: "Interactive browser experiences", level: "Advanced", icon: Code2 },
  { name: "Bootstrap", category: "frontend", detail: "Responsive UI and component systems", level: "Advanced", icon: Smartphone },
  { name: "Tailwind CSS", category: "frontend", detail: "Utility-first design systems", level: "Advanced", icon: Palette },
  { name: "React", category: "frontend", detail: "Reusable component-driven interfaces", level: "Advanced", icon: Braces },
  { name: "Next.js", category: "frontend", detail: "Modern full-stack React applications", level: "Working", icon: Globe2 },
  { name: "PHP", category: "backend", detail: "Dynamic websites and custom functionality", level: "Advanced", icon: Server },
  { name: "MySQL", category: "backend", detail: "Relational data, queries and storage", level: "Advanced", icon: Database },
  { name: "Supabase", category: "backend", detail: "Database, authentication and backend services", level: "Working", icon: Cloud },
  { name: "REST APIs", category: "backend", detail: "Connecting frontend and backend services", level: "Working", icon: Workflow },
  { name: "WordPress", category: "cms", detail: "Custom CMS websites and theme workflows", level: "Advanced", icon: Globe2 },
  { name: "WooCommerce", category: "cms", detail: "Online stores and product workflows", level: "Advanced", icon: ShoppingBag },
  { name: "Shopify", category: "cms", detail: "Ecommerce storefront setup and customization", level: "Advanced", icon: ShoppingBag },
  { name: "Wix", category: "cms", detail: "Website setup and customization", level: "Working", icon: Monitor },
  { name: "Elementor", category: "cms", detail: "Visual WordPress page building", level: "Advanced", icon: Layers3 },
  { name: "WPBakery", category: "cms", detail: "WordPress page composition", level: "Advanced", icon: Layers3 },
  { name: "Framer Motion", category: "motion", detail: "Fluid interface and scroll animations", level: "Working", icon: Zap },
  { name: "GSAP", category: "motion", detail: "Timeline-based web animation", level: "Working", icon: Workflow },
  { name: "Three.js", category: "motion", detail: "Interactive 3D web visuals", level: "Working", icon: Sparkles },
  { name: "Git & GitHub", category: "tools", detail: "Version control and collaboration", level: "Working", icon: Code2 },
  { name: "VS Code", category: "tools", detail: "Everyday development environment", level: "Advanced", icon: Terminal },
  { name: "Vercel", category: "tools", detail: "Deployment and hosting workflows", level: "Working", icon: Cloud },
  { name: "Technical SEO", category: "tools", detail: "Search-friendly site structure and metadata", level: "Working", icon: Search },
  { name: "Performance", category: "tools", detail: "Responsive, optimized website experiences", level: "Advanced", icon: Gauge },
  { name: "AI Integration", category: "tools", detail: "Adding AI-powered features to web projects", level: "Working", icon: Bot },
];

const categoryNames: Record<string, string> = {
  frontend: "FRONTEND",
  backend: "BACKEND",
  cms: "CMS & ECOMMERCE",
  motion: "MOTION & 3D",
  tools: "TOOLS & GROWTH",
};

const paths = [
  "M40 250 C180 250 190 170 330 170 S480 310 620 240 S830 90 980 170 S1130 280 1360 180",
  "M40 290 C180 290 220 360 360 300 S500 120 650 190 S820 350 970 280 S1160 120 1360 250",
  "M40 210 C180 210 250 100 390 150 S540 350 700 260 S900 110 1040 190 S1200 300 1360 210",
  "M40 330 C200 330 250 240 410 250 S570 120 720 180 S920 340 1080 270 S1240 170 1360 300",
  "M40 170 C200 170 270 280 430 210 S590 90 760 160 S950 300 1100 210 S1260 110 1360 160",
];

function GeminiLines({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.88", "end 0.22"],
  });
  const p1 = useTransform(scrollYProgress, [0, 0.85], [0, 1]);
  const p2 = useTransform(scrollYProgress, [0.05, 0.9], [0, 1]);
  const p3 = useTransform(scrollYProgress, [0.1, 0.95], [0, 1]);
  const p4 = useTransform(scrollYProgress, [0.15, 1], [0, 1]);
  const p5 = useTransform(scrollYProgress, [0.2, 1], [0, 1]);
  const values = [p1, p2, p3, p4, p5];
  const fullyDrawn = useMotionValue(1);
  const strokes = ["#67e8f9", "#818cf8", "#c084fc", "#38bdf8", "#a5f3fc"];

  return (
    <div ref={ref} className="relative mx-auto h-[190px] w-full max-w-6xl overflow-hidden sm:h-[260px] lg:h-[310px]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,.12),transparent_58%)]" />
      <svg viewBox="0 0 1400 430" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <filter id="gemini-glow" x="-40%" y="-100%" width="180%" height="300%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {paths.map((d, i) => (
          <g key={d}>
            <path d={d} fill="none" stroke={strokes[i]} strokeOpacity=".12" strokeWidth="2" />
            <motion.path
              d={d}
              fill="none"
              stroke={strokes[i]}
              strokeWidth="2.2"
              strokeLinecap="round"
              filter="url(#gemini-glow)"
              style={{ pathLength: reduced ? fullyDrawn : values[i] }}
            />
          </g>
        ))}
      </svg>
      <div className="absolute inset-x-0 bottom-2 flex justify-center">
        <span className="rounded-full border border-cyan-200/15 bg-[#090d18]/75 px-3 py-1 text-[9px] font-semibold tracking-[.28em] text-cyan-100/65 backdrop-blur-xl sm:text-[10px]">
          DESIGN · DEVELOP · DEPLOY
        </span>
      </div>
    </div>
  );
}

export default function InteractiveSkillsSection() {
  const [active, setActive] = useState("all");
  const reducedMotion = useReducedMotion();
  const visibleSkills = useMemo(
    () => active === "all" ? skills : skills.filter((skill) => skill.category === active),
    [active]
  );

  return (
    <section id="skills" className="relative isolate overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_8%_28%,rgba(34,211,238,.10),transparent_34%),radial-gradient(ellipse_at_92%_55%,rgba(139,92,246,.12),transparent_38%)]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.header
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[.06] px-4 py-2 text-[10px] font-bold uppercase tracking-[.24em] text-cyan-100">
            <Sparkles size={13} /> My capabilities
          </span>
          <h2 className="mt-6 text-4xl font-semibold tracking-[-.045em] text-white sm:text-5xl lg:text-7xl">
            My digital <span className="bg-gradient-to-r from-cyan-200 via-sky-300 to-violet-400 bg-clip-text text-transparent">universe.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            A complete toolkit for turning ideas into fast, thoughtful and engaging digital experiences.
          </p>
        </motion.header>

        <GeminiLines reduced={!!reducedMotion} />

        <div className="mb-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter technology skills">
          {groups.map((group) => {
            const Icon = group.icon;
            const selected = active === group.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(group.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                  selected
                    ? "border-cyan-200/50 bg-cyan-200/10 text-cyan-50 shadow-[0_0_28px_rgba(34,211,238,.13)]"
                    : "border-white/10 bg-white/[.035] text-slate-400 hover:border-white/25 hover:text-white"
                }`}
              >
                <Icon size={14} /> {group.label}
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <motion.article
                  key={skill.name}
                  layout
                  initial={reducedMotion ? false : { opacity: 0, y: 18, scale: .97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -10, scale: .97 }}
                  transition={{ duration: .28, delay: reducedMotion ? 0 : index * .018 }}
                  className="group relative min-h-[166px] overflow-hidden rounded-[22px] border border-white/[.11] bg-[linear-gradient(145deg,rgba(16,29,43,.82),rgba(12,13,27,.76))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,.08),0_18px_55px_rgba(0,0,0,.2)] backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:border-cyan-200/35 hover:shadow-[0_18px_55px_rgba(34,211,238,.10)]"
                >
                  <div className="pointer-events-none absolute -right-12 -top-14 h-36 w-36 rounded-full bg-cyan-300/[.08] blur-3xl transition duration-500 group-hover:bg-violet-400/[.16]" />
                  <div className="relative flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[9px] font-bold tracking-[.2em] text-cyan-100/55">{categoryNames[skill.category]}</p>
                      <h3 className="mt-3 text-lg font-semibold tracking-tight text-white">{skill.name}</h3>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[.055] text-cyan-100/90 transition group-hover:border-cyan-200/30 group-hover:bg-cyan-200/10">
                      <Icon size={18} />
                    </span>
                  </div>
                  <p className="relative mt-3 max-w-[92%] text-xs leading-6 text-slate-300/75">{skill.detail}</p>
                  <div className="relative mt-4 flex items-center justify-between border-t border-white/[.08] pt-3">
                    <span className="text-[9px] font-semibold uppercase tracking-[.16em] text-slate-500">{skill.level}</span>
                    <span className="h-px w-12 bg-gradient-to-r from-cyan-300/55 to-violet-400/45" />
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <div className="mt-7 flex flex-col items-center justify-between gap-3 border-t border-white/[.08] pt-5 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-slate-400">
            <span className="font-semibold text-cyan-100">{visibleSkills.length} technologies & capabilities</span>
            {" "}· Select a category to explore
          </p>
          <p className="text-[10px] uppercase tracking-[.2em] text-slate-600">Built with curiosity & precision</p>
        </div>
      </div>
    </section>
  );
}
