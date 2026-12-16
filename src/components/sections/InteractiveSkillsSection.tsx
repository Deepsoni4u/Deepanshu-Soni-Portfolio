"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Layers3, ShoppingBag, Globe2, Database, Sparkles } from "lucide-react";

type Skill = { name: string; category: string; detail: string };

const groups = [
  { id: "all", label: "All Skills", icon: Sparkles },
  { id: "frontend", label: "Frontend", icon: Code2 },
  { id: "backend", label: "Backend", icon: Database },
  { id: "cms", label: "CMS & Ecommerce", icon: ShoppingBag },
  { id: "tools", label: "Builders & Tools", icon: Layers3 },
];

const skills: Skill[] = [
  { name: "HTML5", category: "frontend", detail: "Semantic, accessible page structure" },
  { name: "CSS3", category: "frontend", detail: "Responsive layouts and polished interfaces" },
  { name: "Bootstrap", category: "frontend", detail: "Responsive component-based UI" },
  { name: "React", category: "frontend", detail: "Reusable, interactive interfaces" },
  { name: "Next.js", category: "frontend", detail: "Modern React applications" },
  { name: "PHP", category: "backend", detail: "Dynamic website development" },
  { name: "MySQL", category: "backend", detail: "Relational data and queries" },
  { name: "Supabase", category: "backend", detail: "Database and backend integrations" },
  { name: "WordPress", category: "cms", detail: "Custom websites and CMS solutions" },
  { name: "WooCommerce", category: "cms", detail: "Online stores and product workflows" },
  { name: "Shopify", category: "cms", detail: "Ecommerce storefronts" },
  { name: "Wix", category: "cms", detail: "Website setup and customization" },
  { name: "Elementor", category: "tools", detail: "Visual page building" },
  { name: "WPBakery", category: "tools", detail: "WordPress page composition" },
];

const categoryLabel: Record<string, string> = {
  frontend: "FRONTEND", backend: "BACKEND", cms: "CMS & ECOMMERCE", tools: "BUILDERS & TOOLS",
};

export default function InteractiveSkillsSection() {
  const [active, setActive] = useState("all");
  const visibleSkills = useMemo(
    () => (active === "all" ? skills : skills.filter((skill) => skill.category === active)),
    [active]
  );

  return (
    <section id="skills" className="relative z-10 overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_35%,rgba(34,211,238,0.09),transparent_38%),radial-gradient(ellipse_at_82%_65%,rgba(139,92,246,0.10),transparent_42%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto mb-10 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-200">
            <Sparkles size={13} /> Interactive Tech Stack
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Skills that bring ideas <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">to life</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            A practical toolkit for building responsive websites, custom WordPress solutions and modern web applications.
          </p>
        </motion.div>

        <div className="mb-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter skills">
          {groups.map((group) => {
            const Icon = group.icon;
            const selected = active === group.id;
            return (
              <button key={group.id} type="button" role="tab" aria-selected={selected} onClick={() => setActive(group.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${selected ? "border-cyan-300/50 bg-cyan-300/10 text-cyan-100 shadow-[0_0_24px_rgba(34,211,238,0.12)]" : "border-white/10 bg-white/[0.035] text-slate-400 hover:border-white/25 hover:text-white"}`}>
                <Icon size={14} /> {group.label}
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill, index) => (
              <motion.article key={skill.name} layout initial={{ opacity: 0, y: 16, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.97 }} transition={{ duration: 0.22, delay: index * 0.025 }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.10] bg-slate-950/45 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_14px_40px_rgba(0,0,0,0.16)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-slate-900/65 hover:shadow-[0_18px_45px_rgba(34,211,238,0.08)]">
                <div className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-cyan-300/10 blur-3xl transition group-hover:bg-violet-400/20" />
                <div className="relative flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.16em] text-cyan-200/65">{categoryLabel[skill.category]}</p>
                    <h3 className="mt-2 text-lg font-bold text-white">{skill.name}</h3>
                    <p className="mt-1.5 text-xs leading-6 text-slate-400">{skill.detail}</p>
                  </div>
                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-cyan-200 transition group-hover:border-cyan-300/30 group-hover:bg-cyan-300/10">
                    <Code2 size={17} />
                  </span>
                </div>
                <div className="relative mt-5 h-px w-full bg-gradient-to-r from-cyan-300/35 via-violet-400/20 to-transparent" />
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        <p className="mt-5 text-center text-[11px] text-slate-500">{visibleSkills.length} skills shown · Select a category to explore</p>
      </div>
    </section>
  );
}
