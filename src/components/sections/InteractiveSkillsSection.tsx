"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Code2, Database, Globe2, Layers3, ShoppingBag, Sparkles } from "lucide-react";

type Skill = { name: string; category: string; color: string; detail: string };

const groups = [
  { id: "all", label: "All Skills", icon: Sparkles },
  { id: "frontend", label: "Frontend", icon: Code2 },
  { id: "backend", label: "Backend", icon: Database },
  { id: "cms", label: "CMS & Ecommerce", icon: ShoppingBag },
  { id: "tools", label: "Builders & Tools", icon: Layers3 },
];

const skills: Skill[] = [
  { name: "HTML5", category: "frontend", color: "#f0645d", detail: "Semantic, accessible page structure" },
  { name: "CSS3", category: "frontend", color: "#22b8c5", detail: "Responsive layouts and polished interfaces" },
  { name: "JavaScript", category: "frontend", color: "#f5a623", detail: "Interactive browser experiences" },
  { name: "Bootstrap", category: "frontend", color: "#9b7bea", detail: "Responsive component-based UI" },
  { name: "React", category: "frontend", color: "#22b8c5", detail: "Reusable, interactive interfaces" },
  { name: "Next.js", category: "frontend", color: "#dce8f4", detail: "Modern React applications" },
  { name: "Tailwind CSS", category: "frontend", color: "#22b8c5", detail: "Utility-first styling" },
  { name: "PHP", category: "backend", color: "#91c51b", detail: "Dynamic website development" },
  { name: "MySQL", category: "backend", color: "#f5a623", detail: "Relational data and queries" },
  { name: "Supabase", category: "backend", color: "#42c98b", detail: "Database and backend integrations" },
  { name: "REST APIs", category: "backend", color: "#22b8c5", detail: "Connecting frontend and backend services" },
  { name: "WordPress", category: "cms", color: "#22b8c5", detail: "Custom websites and CMS solutions" },
  { name: "WooCommerce", category: "cms", color: "#9b7bea", detail: "Online stores and product workflows" },
  { name: "Shopify", category: "cms", color: "#91c51b", detail: "Ecommerce storefronts" },
  { name: "Wix", category: "cms", color: "#dce8f4", detail: "Website setup and customization" },
  { name: "Elementor", category: "tools", color: "#f0645d", detail: "Visual WordPress page building" },
  { name: "WPBakery", category: "tools", color: "#22b8c5", detail: "WordPress page composition" },
  { name: "GSAP", category: "tools", color: "#91c51b", detail: "Motion and interaction" },
  { name: "Three.js", category: "tools", color: "#dce8f4", detail: "3D web experiences" },
  { name: "Git & GitHub", category: "tools", color: "#dce8f4", detail: "Version control and collaboration" },
  { name: "Vercel", category: "tools", color: "#dce8f4", detail: "Deployment and hosting" },
];

const orbitPositions = [
  { x: 8, y: 32 }, { x: 20, y: 12 }, { x: 36, y: 4 }, { x: 51, y: 7 },
  { x: 68, y: 12 }, { x: 84, y: 25 }, { x: 94, y: 45 }, { x: 88, y: 69 },
  { x: 72, y: 83 }, { x: 53, y: 88 }, { x: 34, y: 83 }, { x: 16, y: 69 },
];

function DeveloperIllustration() {
  return (
    <div className="relative mx-auto h-[290px] w-full max-w-[440px] sm:h-[340px]">
      <div className="absolute left-1/2 top-[18%] h-44 w-64 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[55px]" />
      <div className="absolute left-1/2 top-[13%] w-[76%] -translate-x-1/2 rounded-t-xl border-[7px] border-[#252d3b] bg-[#111827] p-2 shadow-[0_22px_55px_rgba(0,0,0,.5)]">
        <div className="h-[138px] overflow-hidden rounded-sm bg-[#d7dce3] sm:h-[166px]">
          <div className="flex h-5 items-center gap-1.5 bg-[#4b5563] px-2"><i className="h-1.5 w-1.5 rounded-full bg-rose-400"/><i className="h-1.5 w-1.5 rounded-full bg-amber-300"/><i className="h-1.5 w-1.5 rounded-full bg-emerald-300"/></div>
          <div className="grid h-full grid-cols-[1.5fr_1fr] gap-3 p-4">
            <div className="space-y-2 pt-2">{["w-2/5", "w-4/5", "w-3/5", "w-full", "w-4/6", "w-3/4"].map((w, i) => <motion.div key={i} animate={{ opacity: [.35, .8, .35] }} transition={{ duration: 2.4, delay: i * .16, repeat: Infinity }} className={`h-1.5 rounded-full bg-slate-500/70 ${w}`} />)}</div>
            <div className="space-y-2 rounded bg-slate-500/10 p-3">{["w-4/5", "w-3/5", "w-full", "w-2/3", "w-4/5"].map((w, i) => <div key={i} className={`h-1.5 rounded-full bg-cyan-700/40 ${w}`} />)}</div>
          </div>
        </div>
        <div className="h-3 rounded-b bg-gradient-to-b from-slate-400 to-slate-600" />
      </div>
      {/* desk and developer are intentionally built from CSS shapes, not a raster illustration */}
      <div className="absolute bottom-[11%] left-[9%] h-3 w-[82%] rounded-sm bg-slate-200 shadow-[0_7px_0_#64748b]" />
      <div className="absolute bottom-[0%] left-[35%] h-[105px] w-[30%] rounded-t-[48%] bg-[#b9c0ca] shadow-[inset_0_8px_15px_rgba(255,255,255,.16)]" />
      <div className="absolute bottom-[28%] left-1/2 h-[132px] w-[126px] -translate-x-1/2 rounded-t-[48%] bg-[#f0645d] sm:h-[148px] sm:w-[142px]" />
      <div className="absolute bottom-[55%] left-1/2 h-[112px] w-[94px] -translate-x-1/2 rounded-[44%_44%_42%_42%] bg-[#24212a] shadow-[inset_-9px_0_0_rgba(0,0,0,.14)] sm:h-[124px] sm:w-[104px]" />
      <div className="absolute bottom-[51%] left-[calc(50%-48px)] h-8 w-3 rounded-full bg-[#f3b18a]" />
      <div className="absolute bottom-[51%] right-[calc(50%-48px)] h-8 w-3 rounded-full bg-[#f3b18a]" />
      <div className="absolute bottom-[0%] left-1/2 h-6 w-10 -translate-x-1/2 rounded-t-lg bg-slate-700" />
    </div>
  );
}

export default function InteractiveSkillsSection() {
  const [active, setActive] = useState("all");
  const reducedMotion = useReducedMotion();
  const visibleSkills = useMemo(() => active === "all" ? skills : skills.filter((skill) => skill.category === active), [active]);
  const orbitSkills = active === "all" ? skills.slice(0, 12) : visibleSkills.slice(0, 12);

  return (
    <section id="skills" className="relative z-10 overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(34,211,238,0.10),transparent_48%),radial-gradient(ellipse_at_15%_80%,rgba(139,92,246,0.09),transparent_35%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={reducedMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto mb-8 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-200"><Sparkles size={13} /> My Developer Universe</span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">The tools behind <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">the build</span></h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">A connected ecosystem of technologies I use to design, develop and launch digital experiences.</p>
        </motion.div>

        <div className="mb-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter skills">
          {groups.map((group) => { const Icon = group.icon; const selected = active === group.id; return (
            <button key={group.id} type="button" role="tab" aria-selected={selected} onClick={() => setActive(group.id)} className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${selected ? "border-cyan-300/50 bg-cyan-300/10 text-cyan-100 shadow-[0_0_24px_rgba(34,211,238,0.12)]" : "border-white/10 bg-white/[0.035] text-slate-400 hover:border-white/25 hover:text-white"}`}><Icon size={14}/>{group.label}</button>
          ); })}
        </div>

        <div className="relative mx-auto min-h-[360px] max-w-6xl sm:min-h-[440px]">
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1000 460" preserveAspectRatio="none">
            <defs><linearGradient id="skillOrbitGradient" x1="0" x2="1"><stop stopColor="#22d3ee" stopOpacity=".08"/><stop offset=".5" stopColor="#a78bfa" stopOpacity=".55"/><stop offset="1" stopColor="#22d3ee" stopOpacity=".08"/></linearGradient></defs>
            <ellipse cx="500" cy="230" rx="455" ry="190" fill="none" stroke="url(#skillOrbitGradient)" strokeWidth="1.4" strokeDasharray="5 9" />
            <ellipse cx="500" cy="230" rx="365" ry="145" fill="none" stroke="#67e8f9" strokeOpacity=".12" strokeWidth="1" />
            {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={500 + Math.cos(i * Math.PI / 4) * 455} cy={230 + Math.sin(i * Math.PI / 4) * 190} r="3" fill="#67e8f9" opacity=".8" />)}
          </svg>

          <div className="absolute inset-x-0 top-1/2 z-10 -translate-y-1/2"><DeveloperIllustration /></div>

          <div className="absolute inset-0 z-20">
            {orbitSkills.map((skill, index) => {
              const p = orbitPositions[index];
              const size = index % 4 === 0 ? "h-[58px] w-[58px] sm:h-[72px] sm:w-[72px]" : "h-[48px] w-[48px] sm:h-[62px] sm:w-[62px]";
              return <motion.div key={skill.name} initial={reducedMotion ? false : { opacity: 0, scale: .65 }} animate={{ opacity: 1, scale: 1, y: reducedMotion ? 0 : [0, -7, 0] }} transition={{ duration: reducedMotion ? .2 : 3.4, delay: index * .08, repeat: reducedMotion ? 0 : Infinity, ease: "easeInOut" }} style={{ left: `${p.x}%`, top: `${p.y}%`, backgroundColor: skill.color, boxShadow: `0 10px 25px ${skill.color}35, inset 0 1px 0 rgba(255,255,255,.3)` }} className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 px-1 text-center text-[9px] font-bold leading-tight text-white sm:text-[11px] ${size}`} title={skill.detail}><span className="drop-shadow-sm">{skill.name}</span></motion.div>;
            })}
          </div>
          <div className="pointer-events-none absolute bottom-1 left-1/2 z-30 -translate-x-1/2 rounded-full border border-white/10 bg-slate-950/70 px-4 py-1.5 text-[10px] tracking-[.18em] text-slate-400 backdrop-blur-xl">DESIGN · DEVELOP · DEPLOY</div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill, index) => <motion.article key={skill.name} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .2, delay: index * .015 }} className="group rounded-xl border border-white/[0.09] bg-slate-950/45 p-4 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-slate-900/65">
              <div className="flex items-center gap-3"><span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: skill.color, boxShadow: `0 0 14px ${skill.color}90` }}/><h3 className="text-sm font-semibold text-white">{skill.name}</h3><span className="ml-auto text-[9px] uppercase tracking-wider text-slate-500">{skill.category}</span></div>
              <p className="mt-2 pl-[22px] text-xs leading-5 text-slate-400">{skill.detail}</p>
            </motion.article>)}
          </AnimatePresence>
        </div>
        <p className="mt-5 text-center text-[11px] text-slate-500">{visibleSkills.length} technologies · Select a category to explore</p>
      </div>
    </section>
  );
}
