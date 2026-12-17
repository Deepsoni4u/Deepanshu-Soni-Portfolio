"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Printer,
  Download,
  MapPin,
  Mail,
  Phone,
  Globe,
  Briefcase,
  GraduationCap,
  Code2,
  Wrench,
  Languages,
} from "lucide-react";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onContactClick: () => void;
}

const EXPERIENCE = [
  {
    company: "Aashtech Innovation Pvt. Ltd.",
    role: "WordPress & CMS Developer",
    period: "2024 – 2026",
    bullets: [
      "Develop and maintain custom WordPress websites, business portals, and WooCommerce stores.",
      "Create responsive landing pages using Elementor & Elementor Pro.",
      "Customize themes and plugins as per client requirements.",
      "Integrate payment gateways, forms, Google Maps, Analytics, and third-party APIs.",
      "Improve website speed, Core Web Vitals, and SEO performance.",
      "Handle hosting, domain setup, SSL, migration, and backups.",
      "Troubleshoot technical issues and ensure cross-browser compatibility.",
    ],
  },
  {
    company: "Aashonline",
    role: "WordPress & CMS Developer",
    period: "2022 – 2024",
    bullets: [
      "Designed and developed responsive WordPress websites using Elementor.",
      "Customized themes, templates, and plugins for client projects.",
      "Built modern landing pages and business websites.",
      "Improved website performance, speed, and mobile responsiveness.",
      "Managed maintenance, updates, and bug fixing.",
    ],
  },
];

const CV_SKILLS = [
  "WordPress Development",
  "WooCommerce",
  "Elementor & Elementor Pro",
  "Shopify",
  "Wix",
  "PHP & MySQL",
  "HTML, CSS & Bootstrap",
  "Website Speed & Performance Optimization",
  "Website Migration & Maintenance",
];

const CV_TOOLS = [
  "cPanel",
  "Google Analytics",
  "Google Search Console",
  "SSL Installation",
  "Domain & Hosting Management",
];

export default function ResumeModal({
  open,
  onClose,
  onContactClick,
}: ResumeModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Deepanshu Soni Curriculum Vitae"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0c101d] p-6 text-slate-200 shadow-[0_25px_100px_rgba(0,0,0,0.7)] sm:p-8"
          >
            {/* Top action bar */}
            <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
                  Curriculum Vitae · 2026
                </p>
                <h3 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-white">
                  Deepanshu Soni — Resume
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="/Deepanshu-Soni-CV.pdf"
                  download="Deepanshu-Soni-CV.pdf"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:brightness-110"
                >
                  <Download className="h-4 w-4" />
                  Download CV (PDF)
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
                >
                  <Printer className="h-4 w-4" />
                  Print
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:border-white/25 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Resume Content */}
            <div className="space-y-6">
              {/* Header Card with Photo */}
              <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-cyan-400/40 bg-white shadow-[0_0_25px_rgba(34,211,238,0.2)]">
                    <Image
                      src="/images/deepanshu-soni.webp"
                      alt="Deepanshu Soni"
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <h4 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-white">
                      Deepanshu Soni
                    </h4>
                    <p className="mt-1 text-sm font-medium text-cyan-300">
                      WordPress &amp; CMS Developer · Full-Stack Web Designer
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      3+ Years Experience · Meerut / Modinagar, India
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-cyan-400" />
                    <span>+91-9368061349</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-cyan-400" />
                    <span>deepanshusonigr8@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-3.5 w-3.5 text-cyan-400" />
                    <span>www.deepanshusoni.in</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                    <span>Modinagar / Meerut, India</span>
                  </div>
                </div>
              </div>

              {/* Profile */}
              <div>
                <h5 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white">
                  <Briefcase className="h-4 w-4 text-cyan-400" />
                  Profile
                </h5>
                <p className="text-sm leading-relaxed text-slate-300">
                  WordPress &amp; CMS Developer with 3+ years of experience building
                  modern, responsive, and high-performance websites. Experienced in
                  WordPress, WooCommerce, Elementor, WPBakery, Shopify, and Wix.
                  Focused on delivering clean, user-friendly, and business-focused web
                  solutions.
                </p>
              </div>

              {/* Work Experience */}
              <div>
                <h5 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white">
                  <Briefcase className="h-4 w-4 text-indigo-400" />
                  Work Experience
                </h5>
                <div className="space-y-4">
                  {EXPERIENCE.map((job) => (
                    <div
                      key={job.company}
                      className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h6 className="font-[family-name:var(--font-jakarta)] text-base font-bold text-white">
                            {job.company}
                          </h6>
                          <p className="text-xs font-medium text-cyan-300">{job.role}</p>
                        </div>
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300">
                          {job.period}
                        </span>
                      </div>
                      <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-300">
                        {job.bullets.map((bullet) => (
                          <li key={bullet}>• {bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills, Tools, Education & Languages */}
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                  <h5 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                    <Code2 className="h-4 w-4 text-cyan-400" />
                    Skills
                  </h5>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {CV_SKILLS.map((skill) => (
                      <li key={skill}>• {skill}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                  <h5 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                    <Wrench className="h-4 w-4 text-indigo-400" />
                    Tools &amp; Platforms
                  </h5>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {CV_TOOLS.map((tool) => (
                      <li key={tool}>• {tool}</li>
                    ))}
                  </ul>

                  <h5 className="mt-5 mb-2 flex items-center gap-2 text-sm font-semibold text-white">
                    <Languages className="h-4 w-4 text-purple-400" />
                    Languages
                  </h5>
                  <ul className="space-y-1 text-xs text-slate-300">
                    <li>• English (Fluent)</li>
                    <li>• Hindi</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                  <h5 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                    <GraduationCap className="h-4 w-4 text-emerald-400" />
                    Education
                  </h5>
                  <p className="text-sm font-semibold text-white">
                    BCA, Computer Science
                  </p>
                  <p className="mt-1 text-xs text-cyan-300">2020 – 2023</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    JP Institute of Engineering And Technology
                  </p>
                </div>
              </div>

              <div className="no-print flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <a
                  href="/Deepanshu-Soni-CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-cyan-300 hover:underline"
                >
                  Open original PDF in new tab →
                </a>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onContactClick();
                  }}
                  className="rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                >
                  Hire Deepanshu
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
