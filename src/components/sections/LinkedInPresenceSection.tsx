"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  MessageCircle,
  Share2,
  ThumbsUp,
} from "lucide-react";

const PROFILE_URL = "https://www.linkedin.com/in/deepsoni4u/";

const POSTS = [
  { number: "01", url: "https://lnkd.in/p/gs7bDCsG", accent: "from-cyan-400/20 via-sky-500/10 to-transparent" },
  { number: "02", url: "https://lnkd.in/p/g8NXkWUU", accent: "from-violet-400/20 via-indigo-500/10 to-transparent" },
  { number: "03", url: "https://lnkd.in/p/gSRks_8p", accent: "from-blue-400/20 via-cyan-500/10 to-transparent" },
];

export default function LinkedInPresenceSection() {
  return (
    <section id="linkedin" className="relative isolate overflow-hidden py-20 sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-24 h-64 w-64 rounded-full bg-sky-500/[0.08] blur-[100px]" />
        <div className="absolute bottom-10 right-[8%] h-72 w-72 rounded-full bg-violet-500/[0.08] blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/[0.07] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-200">
            <span aria-hidden="true" className="grid h-4 w-4 place-items-center rounded-[3px] bg-[#0a66c2] text-[10px] font-black leading-none text-white">in</span> Professional network
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s connect on <span className="bg-gradient-to-r from-sky-300 to-blue-500 bg-clip-text text-transparent">LinkedIn.</span>
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
            Follow my journey, explore my professional updates, and let&apos;s build meaningful connections.
          </p>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* 3D profile phone */}
          <div className="mx-auto w-full max-w-[390px] [perspective:1400px]">
            <motion.div
              initial={{ opacity: 0, y: 28, rotateY: -13, rotateX: 5 }}
              whileInView={{ opacity: 1, y: 0, rotateY: -9, rotateX: 3 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              whileHover={{ rotateY: 0, rotateX: 0, y: -6, scale: 1.015 }}
              className="relative mx-auto w-[min(82vw,330px)] rounded-[2.7rem] border border-white/25 bg-gradient-to-br from-slate-200 via-slate-500 to-slate-300 p-[7px] shadow-[0_35px_100px_rgba(0,0,0,.58),0_0_55px_rgba(56,189,248,.12)] sm:w-[330px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="relative overflow-hidden rounded-[2.25rem] border border-slate-950/70 bg-[#0a1728]">
                <div className="absolute left-1/2 top-2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-black/90" />
                <div className="flex items-center justify-between px-6 pb-4 pt-4 text-[10px] font-semibold text-white/90">
                  <span>9:41</span><span className="tracking-widest">▮ ▮ ▰</span>
                </div>
                <div className="border-b border-white/10 bg-gradient-to-br from-[#0b4775] via-[#0b3157] to-[#101d3c] px-5 pb-6 pt-5">
                  <div className="mb-7 flex items-center justify-between text-white/80">
                    <span className="text-xs tracking-[0.14em]">‹ &nbsp; PROFILE</span>
                    <span className="text-lg">⌕ &nbsp; ⋮</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="grid h-[68px] w-[68px] shrink-0 place-items-center rounded-full border-[3px] border-white/80 bg-gradient-to-br from-cyan-300 via-sky-500 to-indigo-600 text-xl font-black text-slate-950 shadow-lg">
                      DS
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[17px] font-bold leading-tight text-white">Deepanshu Soni</h3>
                      <p className="mt-1 text-[10px] text-sky-100/80">WordPress &amp; Full-Stack Developer</p>
                      <p className="mt-1 text-[10px] text-white/60">Meerut, Uttar Pradesh, India</p>
                    </div>
                  </div>
                  <p className="mt-5 text-[11px] leading-5 text-sky-50/90">
                    Building modern websites, WooCommerce stores &amp; digital experiences.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="rounded-full bg-sky-300 px-4 py-1.5 text-[10px] font-bold text-slate-950">Open LinkedIn ↗</span>
                    <span className="rounded-full border border-white/35 px-4 py-1.5 text-[10px] font-semibold text-white">Connect</span>
                  </div>
                </div>

                <div className="space-y-3 bg-[#0c1728] p-4">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-3">
                    <p className="text-[10px] font-bold text-white">About</p>
                    <p className="mt-2 text-[9px] leading-4 text-slate-300">
                      3+ years of experience creating responsive, user-friendly web solutions with WordPress and modern web technologies.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-3">
                    <p className="text-[10px] font-bold text-white">Featured skills</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {["WordPress", "WooCommerce", "PHP", "Next.js", "Elementor"].map((skill) => (
                        <span key={skill} className="rounded-full border border-sky-300/15 bg-sky-300/[0.07] px-2 py-1 text-[8px] text-sky-100">{skill}</span>
                      ))}
                    </div>
                  </div>
                  <a href={PROFILE_URL} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-[#0a66c2] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#0877dc]">
                    <span aria-hidden="true" className="grid h-4 w-4 place-items-center rounded-[3px] bg-white/15 text-[10px] font-black leading-none text-white">in</span> View LinkedIn Profile <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
              <div className="pointer-events-none absolute -bottom-5 left-1/2 h-8 w-3/4 -translate-x-1/2 rounded-full bg-sky-500/20 blur-2xl" />
            </motion.div>
            <p className="mt-8 text-center text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
              Interactive profile preview · Tap to visit LinkedIn
            </p>
          </div>

          {/* Latest posts */}
          <div>
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">From my feed</p>
                <h3 className="mt-2 text-2xl font-bold text-white">Latest LinkedIn Posts</h3>
              </div>
              <a href={PROFILE_URL} target="_blank" rel="noreferrer" className="hidden items-center gap-1 text-xs font-semibold text-sky-300 transition hover:text-white sm:inline-flex">
                See profile <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {POSTS.map((post, index) => (
                <motion.article
                  key={post.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-4 shadow-[0_18px_55px_rgba(0,0,0,.2)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-sky-300/30 hover:bg-white/[0.055] sm:p-5"
                >
                  <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${post.accent} opacity-70`} />
                  <div className="relative">
                    <div className="flex items-center gap-3">
                      <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-cyan-300 to-blue-600 text-[11px] font-black text-slate-950">DS</div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-white">Deepanshu Soni</p>
                        <p className="text-[10px] text-slate-400">LinkedIn update · Post {post.number}</p>
                      </div>
                      <span aria-hidden="true" className="grid h-4 w-4 place-items-center rounded-[3px] bg-[#0a66c2] text-[10px] font-black leading-none text-white">in</span>
                    </div>
                    <div className="my-4 rounded-xl border border-white/10 bg-[#08111e]/65 p-4">
                      <p className="text-sm font-semibold text-slate-100">A recent update from my professional journey.</p>
                      <p className="mt-2 text-xs leading-5 text-slate-400">
                        Open the original LinkedIn post to read the full update and join the conversation.
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-white/10 pt-3">
                      <div className="flex items-center gap-3 text-[10px] text-slate-500">
                        <span className="inline-flex items-center gap-1"><ThumbsUp className="h-3 w-3" /> Like</span>
                        <span className="inline-flex items-center gap-1"><MessageCircle className="h-3 w-3" /> Comment</span>
                        <span className="inline-flex items-center gap-1"><Share2 className="h-3 w-3" /> Share</span>
                      </div>
                      <a href={post.url} target="_blank" rel="noreferrer" aria-label={`Open LinkedIn post ${post.number}`} className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-300 transition group-hover:text-white">
                        View post <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
            <a href={PROFILE_URL} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-xl border border-sky-300/25 bg-sky-300/[0.07] px-4 py-2.5 text-xs font-semibold text-sky-100 transition hover:border-sky-200/50 hover:bg-sky-300/15">
              Follow me on LinkedIn <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
