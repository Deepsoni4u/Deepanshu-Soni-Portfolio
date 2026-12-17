"use client";

import React from "react";
import Image from "next/image";
import { ShieldCheck, Gauge, SearchCheck, Layers, Award, MapPin } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";

const HIGHLIGHTS = [
  {
    icon: Gauge,
    title: "Speed-First Architecture",
    detail: "Sub-2-second load times tuned for Core Web Vitals and low bounce rates.",
    color: "text-cyan-400",
  },
  {
    icon: ShieldCheck,
    title: "Hardened Security",
    detail: "Clean code, SSL setup, firewalls, migrations, and automated cloud backups.",
    color: "text-emerald-400",
  },
  {
    icon: SearchCheck,
    title: "Technical SEO Ready",
    detail: "Semantic markup, Google Search Console, Analytics & crawl-friendly layouts.",
    color: "text-indigo-400",
  },
  {
    icon: Layers,
    title: "Scalable CMS Control",
    detail: "Intuitive WordPress, Elementor & WPBakery workflows built for teams.",
    color: "text-purple-400",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Portrait + Narrative */}
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="About Me"
              title="3+ Years Building Websites That"
              highlight="Load Fast & Convert"
            />

            {/* Developer Profile Card with Uploaded Portrait */}
            <Reveal delay={0.06}>
              <div className="mb-7">
                <TiltCard className="p-4 sm:p-5" maxTilt={6}>
                  <div className="flex flex-col items-center gap-5 sm:flex-row">
                    <div className="relative h-36 w-32 shrink-0 overflow-hidden rounded-2xl border border-cyan-400/35 bg-white shadow-[0_0_32px_rgba(34,211,238,0.2)]">
                      <Image
                        src="/images/deepanshu-soni.jpg"
                        alt="Deepanshu Soni — WordPress & Full-Stack Web Developer"
                        fill
                        sizes="128px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="text-center sm:text-left">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                        <Award className="h-3 w-3" />
                        BCA, Computer Science · 3+ Yrs Exp
                      </span>
                      <h3 className="mt-2 font-[family-name:var(--font-jakarta)] text-xl font-bold text-white">
                        Deepanshu Soni
                      </h3>
                      <p className="text-sm font-medium text-cyan-300">
                        WordPress &amp; CMS Developer
                      </p>
                      <p className="mt-1.5 flex items-center justify-center gap-1.5 text-xs text-slate-400 sm:justify-start">
                        <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                        Meerut / Modinagar, India
                      </p>
                    </div>
                  </div>
                </TiltCard>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="space-y-4 text-base leading-relaxed text-slate-300">
                <p>
                  Based in <span className="font-medium text-white">Meerut, India</span>,
                  I specialize in crafting high-performing digital storefronts and
                  business websites powered by{" "}
                  <span className="text-cyan-300">WordPress</span>,{" "}
                  <span className="text-cyan-300">WooCommerce</span>,{" "}
                  <span className="text-cyan-300">Elementor</span>, and modern custom web
                  stacks including PHP/MySQL, Shopify, and Next.js.
                </p>
                <p className="text-slate-400">
                  With 3+ years of agency and freelance experience (including{" "}
                  <span className="text-slate-200">Aashtech Innovation Pvt. Ltd.</span>{" "}
                  and <span className="text-slate-200">Aashonline</span>), I help
                  brands launch conversion-led websites engineered around{" "}
                  <strong className="font-medium text-slate-200">
                    blazing speed, rock-solid security, and search engine visibility
                  </strong>
                  .
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {[
                  "WordPress Specialist",
                  "WooCommerce Architect",
                  "Elementor Pro Expert",
                  "PHP, MySQL & Shopify",
                ].map((pill) => (
                  <span
                    key={pill}
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 font-mono text-xs text-slate-200"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Highlight Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={0.06 * idx}>
                  <TiltCard className="p-6" maxTilt={6}>
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
                      <Icon className={`h-5 w-5 ${item.color}`} />
                    </div>
                    <h3 className="font-[family-name:var(--font-jakarta)] text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.detail}
                    </p>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
