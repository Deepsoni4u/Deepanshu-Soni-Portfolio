"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Braces, Code2, Database, Globe2, Layers3, ShoppingBag, Sparkles,
  TerminalSquare, Workflow, Zap,
} from "lucide-react";

type Skill = {
  name: string;
  short: string;
  category: string;
  note: string;
  accent: string;
};

const filters = [
  { id: "all", label: "All Skills", icon: Sparkles },
  { id: "frontend", label: "Frontend", icon: Code2 },
  { id: "backend", label: "Backend", icon: Database },
  { id: "cms", label: "CMS & Ecommerce", icon: ShoppingBag },
  { id: "tools", label: "Tools", icon: Layers3 },
];

const skills: Skill[] = [
  { name: "HTML5", short: "5", category: "frontend", note: "Markup", accent: "#f97316" },
  { name: "CSS3", short: "3", category: "frontend", note: "Styling", accent: "#38bdf8" },
  { name: "JavaScript", short: "JS", category: "frontend", note: "Scripting", accent: "#facc15" },
  { name: "Bootstrap", short: "B", category: "frontend", note: "UI framework", accent: "#a78bfa" },
  { name: "React", short: "R", category: "frontend", note: "UI library", accent: "#61dafb" },
  { name: "Next.js", short: "N", category: "frontend", note: "React framework", accent: "#e5e7eb" },
  { name: "Tailwind CSS", short: "TW", category: "frontend", note: "Utility CSS", accent: "#2dd4bf" },
  { name: "PHP", short: "php", category: "backend", note: "Backend", accent: "#a5b4fc" },
  { name: "MySQL", short: "SQL", category: "backend", note: "Database", accent: "#60a5fa" },
  { name: "Supabase", short: "S", category: "backend", note: "Backend platform", accent: "#4ade80" },
  { name: "REST APIs", short: "API", category: "backend", note: "Integrations", accent: "#c084fc" },
  { name: "WordPress", short: "W", category: "cms", note: "CMS", accent: "#60a5fa" },
  { name: "WooCommerce", short: "WC", category: "cms", note: "Online stores", accent: "#c084fc" },
  { name: "Shopify", short: "S", category: "cms", note: "Ecommerce", accent: "#a3e635" },
  { name: "Wix", short: "WIX", category: "cms", note: "Website builder", accent: "#e5e7eb" },
  { name: "Elementor", short: "E", category: "tools", note: "Page builder", accent: "#f472b6" },
  { name: "WPBakery", short: "WP", category: "tools", note: "Page builder", accent: "#38bdf8" },
  { name: "GSAP", short: "G", category: "tools", note: "Animation", accent: "#a3e635" },
  { name: "Three.js", short: "3D", category: "tools", note: "3D web graphics", accent: "#e5e7eb" },
  { name: "Git & GitHub", short: "GH", category: "tools", note: "Version control", accent: "#f8fafc" },
  { name: "Vercel", short: "▲", category: "tools", note: "Deployment", accent: "#f8fafc" },
];

const categoryName: Record<string, string> = {
  frontend: "FRONTEND", backend: "BACKEND", cms: "CMS & COMMERCE", tools: "TOOLS",
};

function SkillMark({ skill }: { skill: Skill }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.045] text-[13px] font-extrabold tracking-tight shadow-[inset_0_1px_0_rgba(255,255,255,.07)]"
      style={{ color: skill.accent, textShadow: `0 0 18px ${skill.accent}55` }}
    >
      {skill.short}
    </span>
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
    <section id="skills" className="relative z-10 overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(56,189,248,.09),transparent_42%),radial-gradient(ellipse_at_85%_85%,rgba(139,92,246,.08),transparent_38%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.24em] text-cyan-200/75">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]" /> Developer toolkit
            </div>
            <h2 className="text-3xl font-semibold tracking-[-.04em] text-white sm:text-4xl">
              Tech Stack <span className="text-slate-500">& Skills</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
              Technologies and tools I use to design, build and launch digital experiences.
            </p>
          </div>
          <div className="flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.035] px-3 py-2 text-[10px] tracking-wide text-slate-400 sm:self-auto">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {skills.length} technologies
          </div>
        </motion.div>

        <div className="relative overflow-hidden rounded-[26px] border border-white/[0.12] bg-[#070a10]/90 p-4 shadow-[0_25px_90px_rgba(0,0,0,.35),inset_0_1px_0_rgba(255,255,255,.06)] backdrop-blur-2xl sm:p-6 lg:p-7">
          <div className="pointer-events-none absolute inset-0 opacity-[.16] [background-image:radial-gradient(rgba(148,163,184,.5)_0.7px,transparent_0.7px)] [background-size:18px_18px]" />
          <div className="relative flex flex-col gap-4 border-b border-white/[0.09] pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-300/20 bg-cyan-300/[0.08] text-cyan-200"><TerminalSquare size={16} /></span>
              <div>
                <p className="text-xs font-semibold text-slate-100">My development stack</p>
                <p className="mt-0.5 text-[10px] text-slate-500">A snapshot of my everyday toolkit</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter technologies">
              {filters.map((filter) => {
                const Icon = filter.icon;
                const selected = active === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActive(filter.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-[10px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${selected ? "border-cyan-300/35 bg-cyan-300/[0.10] text-cyan-100" : "border-white/[0.07] bg-white/[0.025] text-slate-500 hover:border-white/20 hover:text-slate-200"}`}
                  >
                    <Icon size={12} />{filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-5">
            <AnimatePresence mode="popLayout">
              {visibleSkills.map((skill, index) => (
                <motion.article
                  key={skill.name}
                  layout
                  initial={reducedMotion ? false : { opacity: 0, y: 12, scale: .97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0, scale: .97 }}
                  transition={{ duration: reducedMotion ? .01 : .24, delay: reducedMotion ? 0 : index * .018 }}
                  className="group relative min-h-[112px] overflow-hidden rounded-2xl border border-white/[0.085] bg-[#0c111b]/85 p-3.5 transition duration-300 hover:-translate-y-1 hover:border-cyan-200/25 hover:bg-[#111a28] hover:shadow-[0_12px_35px_rgba(34,211,238,.07)] sm:p-4"
                >
                  <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25" style={{ backgroundColor: skill.accent }} />
                  <div className="relative flex items-center justify-between gap-2">
                    <SkillMark skill={skill} />
                    <span className="text-[8px] font-semibold tracking-[.13em] text-slate-600">{categoryName[skill.category]}</span>
                  </div>
                  <div className="relative mt-3">
                    <h3 className="text-[12px] font-semibold text-slate-100 sm:text-[13px]">{skill.name}</h3>
                    <p className="mt-1 text-[10px] text-slate-500">{skill.note}</p>
                  </div>
                  <div className="absolute bottom-0 left-4 right-4 h-px scale-x-0 bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent transition-transform duration-300 group-hover:scale-x-100" />
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          <div className="relative mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
            <p className="text-[10px] text-slate-500">Showing <span className="text-slate-300">{visibleSkills.length}</span> technologies</p>
            <p className="flex items-center gap-1.5 text-[9px] tracking-[.12em] text-slate-600"><Workflow size={12} /> DESIGN <span className="text-slate-700">/</span> DEVELOP <span className="text-slate-700">/</span> DEPLOY <Zap size={11} className="text-cyan-300/70" /></p>
          </div>
        </div>
      </div>
    </section>
  );
}
