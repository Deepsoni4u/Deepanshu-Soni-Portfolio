"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  ExternalLink,
  MapPin,
  Users,
} from "lucide-react";

const profileUrl = "https://www.linkedin.com/in/deepsoni4u/";

const posts = [
  {
    id: "7539189308553936896",
    src: "https://www.linkedin.com/embed/feed/update/urn:li:share:7539189308553936896",
    height: 661,
    label: "POST 01",
  },
  {
    id: "7539269934338699264",
    src: "https://www.linkedin.com/embed/feed/update/urn:li:share:7539269934338699264",
    height: 640,
    label: "POST 02",
  },
  {
    id: "7538994580923428865",
    src: "https://www.linkedin.com/embed/feed/update/urn:li:share:7538994580923428865",
    height: 682,
    label: "POST 03",
  },
];

function LinkedInMark({ className = "" }: { className?: string }) {
  return (
    <span
      aria-label="LinkedIn"
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0A66C2] text-lg font-black leading-none text-white ${className}`}
    >
      in
    </span>
  );
}

export default function LinkedInPresenceSection() {
  const [loadedPosts, setLoadedPosts] = useState<string[]>([]);

  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[5%] top-28 h-72 w-72 rounded-full bg-cyan-500/[0.08] blur-[110px]" />
        <div className="absolute right-[3%] top-1/3 h-80 w-80 rounded-full bg-violet-500/[0.09] blur-[120px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/25 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#0A66C2]/30 bg-[#0A66C2]/10 px-4 py-2 text-[11px] font-bold tracking-[.2em] text-sky-200">
            <LinkedInMark className="h-5 w-5 rounded-md text-[11px]" />
            LINKEDIN PROFILE
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Let’s connect on{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">
              LinkedIn.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            My professional profile, work focus and latest updates — straight from LinkedIn.
          </p>
        </motion.div>

        <div className="grid items-start gap-7 lg:grid-cols-[minmax(270px,0.78fr)_minmax(0,1.72fr)] lg:gap-8">
          {/* Real LinkedIn profile card */}
          <motion.aside
            initial={{ opacity: 0, x: -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#0b111c]/90 shadow-[0_26px_80px_rgba(0,0,0,.42)]"
          >
            <div className="relative h-36 overflow-hidden sm:h-40">
              <Image
                src="/images/deepanshu-linkedin-banner.webp"
                alt="Deepanshu Soni LinkedIn profile cover banner"
                fill
                priority={false}
                sizes="(max-width: 1024px) 100vw, 360px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b111c]/65 via-transparent to-black/5" />
            </div>

            <div className="relative px-5 pb-6 sm:px-6">
              <div className="-mt-14 flex items-end justify-between">
                <div className="relative h-28 w-28 overflow-hidden rounded-full border-[5px] border-[#0b111c] bg-slate-900 shadow-[0_10px_35px_rgba(0,0,0,.4)]">
                  <Image
                    src="/images/deepanshu-linkedin-profile-optimized.webp"
                    alt="Deepanshu Soni"
                    fill
                    sizes="112px"
                    className="object-cover object-[center_22%]"
                  />
                </div>
                <LinkedInMark className="mb-2 h-10 w-10 rounded-xl text-lg shadow-[0_8px_24px_rgba(10,102,194,.3)]" />
              </div>

              <div className="mt-4">
                <h3 className="text-2xl font-bold tracking-tight text-white">
                  Deepanshu Soni
                  <span className="ml-2 text-xs font-medium text-slate-400">He/Him</span>
                </h3>
                <p className="mt-2 text-[13px] leading-6 text-slate-200">
                  WordPress Developer | Elementor &amp; WPBakery Expert | WooCommerce Specialist | 3+ Years of Experience | Building High-Performing Websites
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-sky-300" />
                    Noida, Uttar Pradesh, India
                  </span>
                  <a
                    href={profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-sky-300 hover:text-white"
                  >
                    Contact info
                  </a>
                </div>
                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-white"
                >
                  201 connections <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="my-5 h-px bg-gradient-to-r from-sky-300/30 via-white/10 to-transparent" />

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[.045] p-3.5">
                  <BriefcaseBusiness className="mb-2.5 h-5 w-5 text-cyan-300" />
                  <p className="text-sm font-bold text-white">3+ Years</p>
                  <p className="mt-1 text-[11px] leading-5 text-slate-400">WordPress &amp; CMS development</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[.045] p-3.5">
                  <Users className="mb-2.5 h-5 w-5 text-violet-300" />
                  <p className="text-sm font-bold text-white">201</p>
                  <p className="mt-1 text-[11px] leading-5 text-slate-400">LinkedIn connections</p>
                </div>
              </div>

              <div className="mt-5">
                <p className="mb-2 text-[10px] font-bold tracking-[.18em] text-slate-400">SERVICES</p>
                <div className="flex flex-wrap gap-2">
                  {["Technical Support", "Web Development", "Web Design", "SEO", "WordPress Design"].map((service) => (
                    <span
                      key={service}
                      className="rounded-full border border-white/10 bg-white/[.045] px-2.5 py-1 text-[10px] font-medium text-slate-300"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={profileUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0A66C2] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_28px_rgba(10,102,194,.25)] transition hover:-translate-y-0.5 hover:bg-[#1685e8]"
              >
                View LinkedIn Profile <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.aside>

          {/* Three real LinkedIn posts */}
          <div className="min-w-0">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold tracking-[.22em] text-cyan-300">RECENT ACTIVITY</p>
                <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">Latest LinkedIn posts</h3>
              </div>
              <a
                href={profileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-sky-300 transition hover:text-white"
              >
                View feed <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {posts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                  className="min-w-0 overflow-hidden rounded-[1.4rem] border border-white/12 bg-slate-950/55 p-2.5 shadow-[0_18px_50px_rgba(0,0,0,.25)] sm:p-3"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-[.18em] text-slate-300">{post.label}</span>
                    <a
                      href={post.src}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-sky-300 hover:text-white"
                    >
                      Open post <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <div className="w-full overflow-hidden rounded-xl bg-white">
                    {loadedPosts.includes(post.id) ? (
                      <iframe
                        src={post.src}
                        title={`Deepanshu Soni LinkedIn post ${index + 1}`}
                        height={post.height}
                        width="504"
                        frameBorder="0"
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                        className="block w-full border-0"
                        style={{ height: "520px", minHeight: "520px" }}
                      />
                    ) : (
                      <div className="flex min-h-[520px] flex-col items-center justify-center gap-4 bg-gradient-to-br from-slate-100 via-white to-sky-50 px-6 py-10 text-center">
                        <LinkedInMark className="h-12 w-12 rounded-xl text-xl" />
                        <div>
                          <p className="text-base font-bold text-slate-900">LinkedIn post preview</p>
                          <p className="mt-1 max-w-xs text-xs leading-5 text-slate-600">
                            Load the embedded post only when you want to view it. This avoids third-party requests during the initial page load.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setLoadedPosts((current) => [...current, post.id])}
                          className="rounded-full bg-[#0A66C2] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#084f98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A66C2]"
                        >
                          Load LinkedIn post
                        </button>
                      </div>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
            <p className="mt-4 text-center text-[11px] leading-5 text-slate-500">
              LinkedIn controls the embedded post content and display style.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
