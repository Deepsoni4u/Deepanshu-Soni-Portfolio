"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  ExternalLink,
  Globe2,
  MapPin,
  Sparkles,
} from "lucide-react";

const profileUrl = "https://www.linkedin.com/in/deepsoni4u/";

const posts = [
  {
    id: "7539189308553936896",
    src: "https://www.linkedin.com/embed/feed/update/urn:li:share:7539189308553936896",
    height: 661,
    label: "LATEST POST · 01",
  },
  {
    id: "7539269934338699264",
    src: "https://www.linkedin.com/embed/feed/update/urn:li:share:7539269934338699264",
    height: 640,
    label: "LATEST POST · 02",
  },
  {
    id: "7538994580923428865",
    src: "https://www.linkedin.com/embed/feed/update/urn:li:share:7538994580923428865",
    height: 682,
    label: "LATEST POST · 03",
  },
];

function LinkedInMark({ className = "" }: { className?: string }) {
  return (
    <span
      aria-label="LinkedIn"
      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0A66C2] text-lg font-black leading-none text-white shadow-[0_8px_26px_rgba(10,102,194,.32)] ${className}`}
    >
      in
    </span>
  );
}

export default function LinkedInPresenceSection() {
  return (
    <section id="linkedin" className="relative isolate overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[8%] top-24 h-72 w-72 rounded-full bg-cyan-500/[0.09] blur-[110px]" />
        <div className="absolute right-[4%] top-1/3 h-80 w-80 rounded-full bg-violet-500/[0.11] blur-[120px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/25 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#0A66C2]/30 bg-[#0A66C2]/10 px-4 py-2 text-[11px] font-bold tracking-[.22em] text-sky-200">
            <LinkedInMark className="h-5 w-5 rounded-md text-[11px]" />
            LINKEDIN PRESENCE
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Building in public. <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">Sharing the journey.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Thoughts, projects, lessons and updates from my web development journey. Connect with me and explore my latest LinkedIn posts.
          </p>
        </motion.div>

        <div className="grid items-start gap-7 lg:grid-cols-[minmax(300px,360px)_minmax(0,1fr)] lg:gap-9">
          <motion.aside
            initial={{ opacity: 0, x: -24, rotateY: 5 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            whileHover={{ y: -5 }}
            className="group relative overflow-hidden rounded-[2rem] border border-white/15 bg-slate-950/65 shadow-[0_28px_90px_rgba(0,0,0,.42)] backdrop-blur-2xl"
          >
            <div className="relative h-36 overflow-hidden sm:h-44">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(34,211,238,.48),transparent_48%),radial-gradient(ellipse_at_85%_15%,rgba(139,92,246,.48),transparent_45%),linear-gradient(125deg,#071322,#10152c_55%,#07101e)]" />
              <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
              <div className="absolute bottom-5 left-6 flex items-center gap-2 text-[10px] font-semibold tracking-[.25em] text-cyan-100/80">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300" />
                OPEN TO MEANINGFUL CONNECTIONS
              </div>
              <div className="absolute right-6 top-5 rounded-full border border-white/20 bg-black/20 px-3 py-1 text-[10px] font-semibold tracking-widest text-white/80 backdrop-blur-xl">DS / 2026</div>
            </div>

            <div className="relative px-6 pb-7 sm:px-8">
              <div className="-mt-12 flex items-end justify-between">
                <div className="flex h-24 w-24 items-center justify-center rounded-[1.7rem] border-4 border-[#0b1020] bg-gradient-to-br from-cyan-300 via-blue-500 to-violet-600 text-3xl font-black text-white shadow-[0_12px_38px_rgba(34,211,238,.25)] sm:h-28 sm:w-28 sm:text-4xl">DS</div>
                <LinkedInMark className="mb-2 h-11 w-11 rounded-2xl text-xl" />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <h3 className="text-2xl font-bold tracking-tight text-white">Deepanshu Soni</h3>
                <span className="rounded-full border border-sky-300/20 bg-sky-300/10 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-sky-200">Creator</span>
              </div>
              <p className="mt-2 text-sm font-medium leading-6 text-slate-200">
                WordPress & CMS Developer | Elementor & WooCommerce | Shopify | Wix | Building Modern Web Experiences
              </p>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-cyan-300" /> Modinagar, India</span>
                <span className="inline-flex items-center gap-1.5"><Globe2 className="h-3.5 w-3.5 text-cyan-300" /> Portfolio & Web Development</span>
              </div>

              <div className="my-6 h-px bg-gradient-to-r from-cyan-300/30 via-white/10 to-transparent" />

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[.045] p-4">
                  <BriefcaseBusiness className="mb-3 h-5 w-5 text-cyan-300" />
                  <p className="text-lg font-bold text-white">3+ Years</p>
                  <p className="mt-1 text-[11px] text-slate-400">Development experience</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[.045] p-4">
                  <Sparkles className="mb-3 h-5 w-5 text-violet-300" />
                  <p className="text-lg font-bold text-white">Web & CMS</p>
                  <p className="mt-1 text-[11px] text-slate-400">Focused expertise</p>
                </div>
              </div>

              <a href={profileUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0A66C2] to-[#1685e8] px-5 py-3.5 text-sm font-bold text-white shadow-[0_12px_34px_rgba(10,102,194,.25)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_42px_rgba(10,102,194,.38)]">
                View LinkedIn Profile <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="mt-3 text-center text-[10px] text-slate-500">Let’s connect, collaborate and build something meaningful.</p>
            </div>
            <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/[.06] transition group-hover:ring-cyan-200/20" />
          </motion.aside>

          <div className="min-w-0">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold tracking-[.24em] text-cyan-300">FROM MY LINKEDIN FEED</p>
                <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">Latest posts</h3>
              </div>
              <a href={profileUrl} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-sky-300 transition hover:text-white">See all <ExternalLink className="h-3.5 w-3.5" /></a>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {posts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  className="mx-auto w-full max-w-[560px] min-w-0 overflow-hidden rounded-[1.6rem] border border-white/15 bg-gradient-to-br from-white/[.075] to-white/[.025] p-3 shadow-[0_20px_60px_rgba(0,0,0,.28)] backdrop-blur-xl transition hover:border-sky-300/30"
                >
                  <div className="mb-3 flex items-center justify-between gap-3 px-1">
                    <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[.18em] text-slate-300"><span className="h-1.5 w-1.5 rounded-full bg-sky-400" />{post.label}</span>
                    <a href={`https://www.linkedin.com/feed/update/urn:li:share:${post.id}/`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-sky-300 transition hover:text-white">Open post <ExternalLink className="h-3 w-3" /></a>
                  </div>
                  <div className="mx-auto w-full max-w-[504px] overflow-hidden rounded-xl bg-white shadow-[0_8px_30px_rgba(0,0,0,.22)]">
                    <iframe
                      src={post.src}
                      title={`Deepanshu Soni LinkedIn post ${index + 1}`}
                      height={post.height}
                      width="504"
                      frameBorder="0"
                      allowFullScreen
                      loading="lazy"
                      className="block w-[504px] max-w-full border-0"
                      style={{ width: "504px", maxWidth: "100%", minHeight: `${post.height}px` }}
                    />
                  </div>
                </motion.article>
              ))}
            </div>
            <p className="mt-4 text-center text-[11px] leading-5 text-slate-500">Posts are embedded directly from LinkedIn. Their content and availability are controlled by LinkedIn.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
