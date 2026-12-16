"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Code2, Database, Layers3, ShoppingBag, Sparkles, WandSparkles, Workflow,
} from "lucide-react";

type Skill = {
  name: string;
  category: string;
  detail: string;
};

const groups = [
  { id: "all", label: "All Skills", icon: Sparkles },
  { id: "frontend", label: "Frontend", icon: Code2 },
  { id: "backend", label: "Backend", icon: Database },
  { id: "cms", label: "CMS & Ecommerce", icon: ShoppingBag },
  { id: "motion", label: "Animation & 3D", icon: WandSparkles },
  { id: "tools", label: "Builders & Tools", icon: Layers3 },
  { id: "other", label: "Other", icon: Workflow },
];

const skills: Skill[] = [
  { name: "HTML5", category: "frontend", detail: "Semantic, accessible page structure" },
  { name: "CSS3", category: "frontend", detail: "Responsive layouts and polished interfaces" },
  { name: "JavaScript", category: "frontend", detail: "Interactive browser experiences" },
  { name: "Bootstrap", category: "frontend", detail: "Responsive component-based UI" },
  { name: "React", category: "frontend", detail: "Reusable, interactive interfaces" },
  { name: "Next.js", category: "frontend", detail: "Modern React applications" },
  { name: "Tailwind CSS", category: "frontend", detail: "Utility-first responsive styling" },

  { name: "PHP", category: "backend", detail: "Dynamic website and server-side development" },
  { name: "MySQL", category: "backend", detail: "Relational databases and queries" },
  { name: "Supabase", category: "backend", detail: "Database, authentication and backend services" },
  { name: "REST API", category: "backend", detail: "API integration and data exchange" },

  { name: "WordPress", category: "cms", detail: "Custom websites, themes and CMS solutions" },
  { name: "WooCommerce", category: "cms", detail: "Online stores and product workflows" },
  { name: "Shopify", category: "cms", detail: "Ecommerce storefront setup and customization" },
  { name: "Wix", category: "cms", detail: "Website setup and customization" },

  { name: "Framer Motion", category: "motion", detail: "Smooth React animations and transitions" },
  { name: "GSAP", category: "motion", detail: "Timeline-based web animations" },
  { name: "Three.js", category: "motion", detail: "Interactive 3D web experiences" },

  { name: "Elementor", category: "tools", detail: "Visual WordPress page building" },
  { name: "WPBakery", category: "tools", detail: "WordPress page composition" },
  { name: "Git", category: "tools", detail: "Version control and collaboration" },
  { name: "GitHub", category: "tools", detail: "Code hosting and project workflows" },
  { name: "VS Code", category: "tools", detail: "Everyday development environment" },
  { name: "Vercel", category: "tools", detail: "Frontend deployment and hosting" },

  { name: "Responsive Design", category: "other", detail: "Consistent experiences across screen sizes" },
  { name: "SEO", category: "other", detail: "Search-friendly website foundations" },
  { name: "Website Optimization", category: "other", detail: "Performance and usability improvements" },
  { name: "AI Integration", category: "other", detail: "AI-powered features and integrations" },
];

const categoryLabel: Record<string, string> = {
  frontend: "FRONTEND",
  backend: "BACKEND",
  cms: "CMS & ECOMMERCE",
  motion: "ANIMATION & 3D",
  tools: "BUILDERS & TOOLS",
  other: "OTHER",
};

const geminiPaths = [
  "M-80 170 C 130 10, 260 330, 470 160 S 790 20, 980 170 S 1260 320, 1460 110",
  "M-100 360 C 120 190, 250 510, 500 330 S 790 190, 1010 360 S 1290 500, 1500 300",
  "M-60 560 C 180 390, 300 700, 540 530 S 850 390, 1080 560 S 1320 690, 1510 500",
  "M-70 80 C 180 250, 330 -40, 560 120 S 860 280, 1090 100 S 1330 -20, 1510 150",
];

export default function InteractiveSkillsSection() {
  const [active, setActive] = useState("all");
  const visibleSkills = useMemo(
    () => (active === "all" ? skills : skills.filter((skill) => skill.category === active)),
    [active]
  );

  return (
    <section id="skills" className="relative isolate overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_12%_35%,rgba(34,211,238,0.10),transparent_38%),radial-gradient(ellipse_at_88%_62%,rgba(139,92,246,0.12),transparent_42%)]" />
        <svg className="absolute left-1/2 top-1/2 h-[115%] w-[150%] min-w-[1100px] -translate-x-1/2 -translate-y-1/2 opacity-55" viewBox="0 0 1400 650" fill="none" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="gemini-skill-gradient" x1="0" y1="0" x2="1400" y2="650" gradientUnits="userSpaceOnUse">
              <stop stopColor="#22D3EE" stopOpacity="0" />
              <stop offset=".32" stopColor="#22D3EE" />
              <stop offset=".68" stopColor="#8B5CF6" />
              <stop offset="1" stopColor="#A78BFA" stopOpacity="0" />
            </linearGradient>
            <filter id="gemini-skill-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          {geminiPaths.map((path, index) => (
            <motion.path
              key={path}
              d={path}
              stroke="url(#gemini-skill-gradient)"
              strokeWidth={index === 1 ? 1.7 : 1.2}
              strokeLinecap="round"
              filter="url(#gemini-skill-glow)"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: index === 1 ? 0.52 : 0.28 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 2.8 + index * 0.35, delay: index * 0.18, ease: "easeInOut" }}
            />
          ))}
        </svg>
        <div className="absolute inset-0 bg-[#06070b]/35" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-200">
            <Sparkles size={13} /> Interactive Tech Stack
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Everything I use to{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">
              build the web
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            A complete toolkit for designing, developing, integrating and optimizing modern websites and web applications.
          </p>
        </motion.div>

        <div className="mb-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter skills">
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
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2.5 text-xs font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                  selected
                    ? "border-cyan-300/50 bg-cyan-300/10 text-cyan-100 shadow-[0_0_24px_rgba(34,211,238,0.12)]"
                    : "border-white/10 bg-slate-950/55 text-slate-400 backdrop-blur-xl hover:border-white/25 hover:text-white"
                }`}
              >
                <Icon size={14} /> {group.label}
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" role="tabpanel">
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill, index) => (
              <motion.article
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.97 }}
                transition={{ duration: 0.24, delay: Math.min(index * 0.018, 0.22) }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.11] bg-slate-950/65 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_40px_rgba(0,0,0,0.2)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-slate-900/75 hover:shadow-[0_18px_45px_rgba(34,211,238,0.09)]"
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-cyan-300/10 blur-3xl transition group-hover:bg-violet-400/20" />
                <div className="relative flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.16em] text-cyan-200/70">
                      {categoryLabel[skill.category]}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-white">{skill.name}</h3>
                    <p className="mt-1.5 text-xs leading-6 text-slate-300">{skill.detail}</p>
                  </div>
                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-cyan-200 transition group-hover:border-cyan-300/35 group-hover:bg-cyan-300/10">
                    <Code2 size={17} />
                  </span>
                </div>
                <div className="relative mt-5 h-px w-full bg-gradient-to-r from-cyan-300/45 via-violet-400/25 to-transparent" />
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-5 text-center text-[11px] text-slate-400">
          {visibleSkills.length} skills shown · Select a category to explore
        </p>
      </div>
    </section>
  );
}
