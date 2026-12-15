"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Download, Layers, X } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";

export default function WorksSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  const scrollToContact = () => {
    setSelectedProject(null);
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="works" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="My Works Â· 2026 Showcase"
          title="Featured Projects &"
          highlight="Custom WP Plugins"
          subtitle="Explore websites and custom WordPress plugins built with WordPress, Elementor, WooCommerce, and PHP. Click any card to inspect full details."
        />

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.35)]"
                    : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan-400/35 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Interactive 3D Tilt Portfolio Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <TiltCard
                  onClick={() => setSelectedProject(project)}
                  className="flex flex-col justify-between p-6"
                >
                  {/* Real Project Screenshot inside Browser Frame */}
                  <div className="relative mb-6 overflow-hidden rounded-xl border border-white/12 bg-[#070a13]">
                    <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3.5 py-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
                      </div>
                      <span className="rounded-full border border-white/10 bg-black/50 px-2.5 py-0.5 font-mono text-[10px] text-slate-200">
                        {project.livePreviewTag}
                      </span>
                    </div>

                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080b14]/75 via-transparent to-transparent"
                      />
                    </div>
                  </div>

                  {/* Card Info */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-300">
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="mt-3 font-[family-name:var(--font-jakarta)] text-xl font-bold text-white transition-colors group-hover:text-cyan-300">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {project.summary}
                    </p>

                    {/* Metrics */}
                    <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-white/8 bg-white/[0.02] p-3">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <p className="font-[family-name:var(--font-jakarta)] text-sm font-bold text-white">
                            {metric.value}
                          </p>
                          <p className="text-[11px] text-slate-400">{metric.label}</p>
                        </div>
                      ))}
                    </div>

                    {/* Stack + Action */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300">
                        {project.downloadUrl ? "Inspect & Download" : "Preview Case"}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0c101d] p-6 text-slate-200 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 font-mono text-xs text-cyan-300">
                    <Layers className="h-3.5 w-3.5" />
                    {selectedProject.category} Â· {selectedProject.year}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-jakarta)] text-2xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Client / Release: {selectedProject.client}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project preview"
                  className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:border-white/25 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Preview Banner */}
              <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover object-top"
                />
              </div>

              <div className="mt-6 space-y-5">
                <div className="grid grid-cols-3 gap-3">
                  {selectedProject.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center"
                    >
                      <p className="font-[family-name:var(--font-jakarta)] text-lg font-bold text-cyan-300 sm:text-xl">
                        {m.value}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">{m.label}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-white">Challenge</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {selectedProject.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-white">Solution &amp; Outcome</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {selectedProject.outcome}
                  </p>
                </div>

                <div>
                  <h4 className="mb-2.5 text-sm font-semibold text-white">
                    Key Deliverables
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-2 text-sm font-semibold text-white">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-cyan-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/5"
                  >
                    Close
                  </button>
                  {selectedProject.downloadUrl && (
                    <a
                      href={selectedProject.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/15 px-4 py-2.5 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/25"
                    >
                      <Download className="h-4 w-4" />
                      Download Plugin (.zip)
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                  >
                    Build a Similar Project
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
