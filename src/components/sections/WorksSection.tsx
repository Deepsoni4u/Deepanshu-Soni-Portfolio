
"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  Layers,
  X,
} from "lucide-react";

import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";

import { SectionHeading } from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";

type DatabaseProject = {
  id: string;
  title: string;
  payload: Record<string, unknown> | null;
  sort_order?: number | null;
};

const validCategories: ProjectCategory[] = [
  "Business Website",
  "WooCommerce Store",
  "Corporate Website",
  "Landing Page",
  "WordPress Plugin",
];

function mapDatabaseProject(item: DatabaseProject): ProjectItem {
  const p = item.payload ?? {};

  const getString = (key: string, fallback: string) =>
    typeof p[key] === "string" && p[key]
      ? (p[key] as string)
      : fallback;

  const categoryValue = getString(
    "category",
    "Business Website"
  );

  const category = validCategories.includes(
    categoryValue as ProjectCategory
  )
    ? (categoryValue as ProjectCategory)
    : "Business Website";

  // Supports both "results" and old "metrics" JSON fields.
  const rawMetrics = Array.isArray(p.results)
    ? p.results
    : Array.isArray(p.metrics)
      ? p.metrics
      : [];

  const metrics = rawMetrics.filter(
    (m): m is { label: string; value: string } =>
      typeof m === "object" &&
      m !== null &&
      typeof (m as { label?: unknown }).label === "string" &&
      typeof (m as { value?: unknown }).value === "string"
  );

  // Supports both "technologies" and old "stack" fields.
  const stackSource = Array.isArray(p.technologies)
    ? p.technologies
    : Array.isArray(p.stack)
      ? p.stack
      : [];

  const stack = stackSource.filter(
    (v): v is string => typeof v === "string"
  );

  const features = Array.isArray(p.features)
    ? p.features.filter(
        (v): v is string => typeof v === "string"
      )
    : [
        "Custom design",
        "Responsive layout",
        "Modern development",
      ];

  return {
    id: item.id,
    title: item.title || getString("title", "Untitled Project"),
    category,
    year: getString("year", "2026"),
    client: getString("client", "Portfolio Project"),
    image: getString(
      "image",
      "/images/projects/business-website.png"
    ),
    summary: getString(
      "summary",
      getString(
        "description",
        "A project developed by Deepanshu Soni."
      )
    ),
    challenge: getString(
      "challenge",
      getString(
        "description",
        "Project requirements and challenges."
      )
    ),
    outcome: getString(
      "outcome",
      getString(
        "description",
        "A custom solution delivered successfully."
      )
    ),
    metrics:
      metrics.length > 0
        ? metrics
        : [{ label: "Project", value: "Completed" }],
    stack:
      stack.length > 0
        ? stack
        : ["WordPress", "Web Development"],
    accentFrom: getString("accentFrom", "#06b6d4"),
    accentTo: getString("accentTo", "#6366f1"),
    livePreviewTag: getString("livePreviewTag", category),
    features,
    downloadUrl: getString("downloadUrl", ""),
  };
}

type TrailStamp = { id: number; x: number; y: number };

function ProjectPhotoTrail({ image, title }: { image: string; title: string }) {
  const [stamps, setStamps] = useState<TrailStamp[]>([]);
  const lastPoint = useRef({ x: -1000, y: -1000, time: 0 });
  const nextId = useRef(0);

  const addStamp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.buttons !== 0) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const now = Date.now();
    const dx = x - lastPoint.current.x;
    const dy = y - lastPoint.current.y;
    if (dx * dx + dy * dy < 2500 || now - lastPoint.current.time < 90) return;
    lastPoint.current = { x, y, time: now };
    const stamp = { id: nextId.current++, x, y };
    setStamps((current) => [...current.slice(-3), stamp]);
  };

  return (
    <div
      aria-hidden="true"
      className="project-photo-trail absolute inset-0 z-[3] overflow-hidden"
      onPointerMove={addStamp}
      onPointerDown={addStamp}
    >
      {stamps.map((stamp) => (
        <span
          key={stamp.id}
          className="project-photo-trail__stamp"
          style={{ left: stamp.x, top: stamp.y }}
        >
          <Image src={image} alt={title} fill unoptimized sizes="120px" className="object-cover" />
        </span>
      ))}
    </div>
  );
}

export default function WorksSection() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const [selectedProject, setSelectedProject] =
    useState<ProjectItem | null>(null);

  const [projects, setProjects] = useState<ProjectItem[]>(PROJECTS);

  useEffect(() => {
    let isMounted = true;

    async function loadProjects() {
      try {
        const response = await fetch(
          "/api/portfolio/projects",
          {
            cache: "no-store",
          }
        );

        if (!response.ok) return;

        const result = await response.json();

        if (isMounted && Array.isArray(result.data)) {
          const databaseProjects =
            result.data.map(mapDatabaseProject);

          setProjects([...PROJECTS, ...databaseProjects]);
        }
      } catch (error) {
        console.error(
          "Unable to load portfolio projects:",
          error
        );
      }
    }

    loadProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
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

    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="works"
      className="relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <SectionHeading
          eyebrow="My Works · 2026 Showcase"
          title="Featured Projects &"
          highlight="Custom WP Plugins"
          subtitle="Explore websites and custom WordPress plugins built with WordPress, Elementor, WooCommerce, and PHP. Click any card to inspect full details."
        />

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive =
              activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() =>
                  setActiveCategory(category)
                }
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

        {/* Project Cards */}
        <motion.div
          layout
          className="grid gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{
                  opacity: 0,
                  scale: 0.96,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.95,
                }}
                transition={{ duration: 0.3 }}
              >
                <TiltCard
                  onClick={() =>
                    setSelectedProject(project)
                  }
                  className="flex flex-col justify-between p-6"
                >
                  {/* Project Image */}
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

                    <div className="group relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080b14]/75 via-transparent to-transparent"
                      />

                      <ProjectPhotoTrail image={project.image} title={project.title} />

                      {/* Lightweight glass-shard hover treatment */}
                      <div aria-hidden="true" className="glass-shatter pointer-events-none absolute inset-0 overflow-hidden">
                        <span className="glass-shard glass-shard-1" />
                        <span className="glass-shard glass-shard-2" />
                        <span className="glass-shard glass-shard-3" />
                        <span className="glass-shard glass-shard-4" />
                        <span className="glass-shard glass-shard-5" />
                        <span className="glass-shard glass-shard-6" />
                        <span className="glass-shatter-flash" />
                      </div>
                    </div>
                  </div>

                  {/* Project Details */}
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

                    {/* Dynamic Project Results */}
                    <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-white/8 bg-white/[0.02] p-3">
                      {project.metrics.map((metric, index) => (
                        <div key={`${metric.label}-${index}`}>
                          <p className="font-[family-name:var(--font-jakarta)] text-sm font-bold text-white">
                            {metric.value}
                          </p>

                          <p className="text-[11px] text-slate-400">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Technologies */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack
                          .slice(0, 3)
                          .map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300">
                        {project.downloadUrl
                          ? "Inspect & Download"
                          : "Preview Case"}

                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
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
              initial={{
                opacity: 0,
                scale: 0.94,
                y: 18,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.95,
                y: 14,
              }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0c101d] p-6 text-slate-200 shadow-2xl sm:p-8"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 font-mono text-xs text-cyan-300">
                    <Layers className="h-3.5 w-3.5" />
                    {selectedProject.category} ·{" "}
                    {selectedProject.year}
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
                  className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Modal Image */}
              <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover object-top"
                />
              </div>

              <div className="mt-6 space-y-5">

                {/* Dynamic Results */}
                <div className="grid grid-cols-3 gap-3">
                  {selectedProject.metrics.map((m, index) => (
                    <div
                      key={`${m.label}-${index}`}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center"
                    >
                      <p className="font-[family-name:var(--font-jakarta)] text-lg font-bold text-cyan-300 sm:text-xl">
                        {m.value}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Challenge */}
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Challenge
                  </h4>

                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {selectedProject.challenge}
                  </p>
                </div>

                {/* Outcome */}
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Solution &amp; Outcome
                  </h4>

                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {selectedProject.outcome}
                  </p>
                </div>

                {/* Features */}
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

                {/* Tech Stack */}
                <div>
                  <h4 className="mb-2 text-sm font-semibold text-white">
                    Tech Stack
                  </h4>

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

                {/* Modal Buttons */}
                <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300"
                  >
                    Close
                  </button>

                  {selectedProject.downloadUrl && (
                    <a
                      href={selectedProject.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/15 px-4 py-2.5 text-sm font-semibold text-cyan-200"
                    >
                      <Download className="h-4 w-4" />
                      Download Plugin (.zip)
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-slate-950"
                  >
                    Build a Similar Project
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
