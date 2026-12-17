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
    label: "POST 01",
  },
  {
    id: "7539269934338699264",
    src: "https://www.linkedin.com/embed/feed/update/urn:li:share:7539269934338699264",
    label: "POST 02",
  },
  {
    id: "7538994580923428865",
    src: "https://www.linkedin.com/embed/feed/update/urn:li:share:7538994580923428865",
    label: "POST 03",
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
    <section id="linkedin" className="relative isolate overflow-hidden py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[8%] top-24 h-72 w-72 rounded-full bg-cyan-500/[0.08] blur-[110px]" />
        <div className="absolute right-[4%] top-1/3 h-80 w-80 rounded-full bg-violet-500/[0.09] blur-[120px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/25 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mx-auto mb-9 max-w-3xl text-center"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#0A66C2]/30 bg-[#0A66C2]/10 px-3 py-1.5 text-[10px] font-bold tracking-[.2em] text-sky-200">
            <LinkedInMark className="h-5 w-5 rounded-md text-[11px]" /> LINKEDIN
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Building in public. <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">Sharing the journey.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-300">
            Connect with me and explore my latest updates from the web development journey.
          </p>
        </motion.div>

        <div className="grid items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[320px_minmax(0,1fr)] xl:gap-7">
          {/* Single profile card on the left */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -4 }}
            className="relative mx-auto w-full max-w-[390px] overflow-hidden rounded-[1.8rem] border border-white/15 bg-slate-950/70 shadow-[0_24px_70px_rgba(0,0,0,.38)] backdrop-blur-2xl lg:sticky lg:top-24"
          >
            <div className="relative h-32 overflow-hidden sm:h-36">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(34,211,238,.48),transparent_48%),radial-gradient(ellipse_at_85%_15%,rgba(139,92,246,.48),transparent_45%),linear-gradient(125deg,#071322,#10152c_55%,#07101e)]" />
              <div className="absolute inset-0 opacity-25" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
              <span className="absolute bottom-4 left-5 flex items-center gap-2 text-[9px] font-semibold tracking-[.2em] text-cyan-100/85">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300" /> OPEN TO CONNECTIONS
              </span>
              <span className="absolute right-5 top-4 rounded-full border border-white/20 bg-black/20 px-3 py-1 text-[9px] font-semibold tracking-widest text-white/80 backdrop-blur-xl">DS / 2026</span>
            </div>

            <div className="relative px-5 pb-6 sm:px-6">
              <div className="-mt-10 flex items-end justify-between">
                <div className="flex h-20 w-20 items-center justify-center rounded-[1.4rem] border-4 border-[#0b1020] bg-gradient-to-br from-cyan-300 via-blue-500 to-violet-600 text-3xl font-black text-white shadow-[0_12px_34px_rgba(34,211,238,.24)]">DS</div>
                <LinkedInMark className="mb-1 h-10 w-10 rounded-xl text-lg" />
              </div>

              <h3 className="mt-4 text-xl font-bold tracking-tight text-white">Deepanshu Soni</h3>
              <p className="mt-2 text-[13px] font-medium leading-5 text-slate-200">
                WordPress & CMS Developer | Elementor & WooCommerce | Shopify | Wix
              </p>
              <div className="mt-3 flex flex-wrap gap-x-3 gap-y-2 text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-cyan-300" /> Modinagar, India</span>
                <span className="inline-flex items-center gap-1.5"><Globe2 className="h-3.5 w-3.5 text-cyan-300" /> Web Development</span>
              </div>

              <div className="my-5 h-px bg-gradient-to-r from-cyan-300/30 via-white/10 to-transparent" />
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-white/10 bg-white/[.045] p-3">
                  <BriefcaseBusiness className="mb-2 h-4 w-4 text-cyan-300" />
                  <p className="text-base font-bold text-white">3+ Years</p>
                  <p className="mt-1 text-[10px] text-slate-400">Experience</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[.045] p-3">
                  <Sparkles className="mb-2 h-4 w-4 text-violet-300" />
                  <p className="text-base font-bold text-white">Web & CMS</p>
                  <p className="mt-1 text-[10px] text-slate-400">Expertise</p>
                </div>
              </div>
              <a href={profileUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0A66C2] to-[#1685e8] px-4 py-3 text-sm font-bold text-white shadow-[0_10px_28px_rgba(10,102,194,.25)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(10,102,194,.36)]">
                View LinkedIn Profile <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.aside>

          {/* Exactly three compact post cards on the right */}
          <div className="min-w-0">
            <div className="mb-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold tracking-[.22em] text-cyan-300">FROM MY LINKEDIN FEED</p>
                <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">Latest posts</h3>
              </div>
              <a href={profileUrl} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-sky-300 transition hover:text-white">See all <ExternalLink className="h-3.5 w-3.5" /></a>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {posts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                  className="min-w-0 overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-white/[.075] to-white/[.025] p-2.5 shadow-[0_16px_45px_rgba(0,0,0,.25)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-sky-300/30"
                >
                  <div className="mb-2 flex items-center justify-between gap-2 px-1">
                    <span className="text-[9px] font-bold tracking-[.16em] text-slate-300">{post.label}</span>
                    <LinkedInMark className="h-6 w-6 rounded-md text-[10px]" />
                  </div>
                  <div className="relative mx-auto h-[390px] w-full overflow-hidden rounded-xl bg-white sm:h-[390px] xl:h-[360px]">
                    <div className="absolute left-1/2 top-0 h-[661px] w-[504px] origin-top -translate-x-1/2 scale-[0.72] sm:scale-[0.66] xl:scale-[0.56]">
                      <iframe
                        src={post.src}
                        title={`Deepanshu Soni LinkedIn post ${index + 1}`}
                        width="504"
                        height="661"
                        frameBorder="0"
                        allowFullScreen
                        loading="lazy"
                        className="block border-0 bg-white"
                      />
                    </div>
                  </div>
                  <a href={`https://www.linkedin.com/feed/update/urn:li:share:${post.id}/`} target="_blank" rel="noreferrer" className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-sky-300/20 bg-sky-300/[.07] px-3 py-2 text-[11px] font-semibold text-sky-200 transition hover:border-sky-300/40 hover:bg-sky-300/[.13]">
                    Open on LinkedIn <ExternalLink className="h-3 w-3" />
                  </a>
                </motion.article>
              ))}
            </div>
            <p className="mt-3 text-center text-[10px] leading-5 text-slate-500">Embedded posts are served by LinkedIn; their appearance and availability are controlled by LinkedIn.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
