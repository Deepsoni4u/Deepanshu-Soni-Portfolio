"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT_INFO } from "@/data/portfolio";
import { SocialIcon } from "@/components/ui/BrandIcons";

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 320);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className="fixed bottom-24 right-5 z-[60] inline-flex h-12 w-12 items-center justify-center rounded-full border border-cyan-300/35 bg-[#0b1220]/90 text-cyan-200 shadow-[0_8px_30px_rgba(0,0,0,0.4),0_0_22px_rgba(34,211,238,0.18)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200/70 hover:bg-cyan-300/15 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 sm:bottom-24 sm:right-7"
        >
          <ArrowUp className="h-5 w-5" strokeWidth={2.5} />
        </button>
      )}

      <footer className="relative border-t border-white/10 bg-[#05060a]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Footer CTA Banner */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 via-indigo-500/10 to-purple-500/10 p-6 backdrop-blur-xl sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              Ready to Launch?
            </p>
            <h2 className="mt-1.5 font-[family-name:var(--font-jakarta)] text-2xl font-bold text-white sm:text-3xl">
              Let&apos;s Build Something Meaningful Together
            </h2>
          </div>
          <Link
            href="/#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.35)] transition hover:brightness-110"
          >
            <span>Start Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/#home" className="inline-flex items-center gap-3">
              <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-black shadow-[0_0_22px_rgba(34,211,238,0.14)]">
                <Image
                  src="/images/ds-logo.webp"
                  alt=""
                  aria-hidden="true"
                  width={44}
                  height={44}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              </span>
              <div>
                <p className="font-[family-name:var(--font-jakarta)] text-base font-bold text-white">
                  Deepanshu Soni
                </p>
                <p className="font-mono text-xs text-cyan-300">
                  WordPress & Full-Stack Web Developer
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Crafting fast, modern, SEO-optimized, and high-converting business
              websites, WooCommerce stores, and custom CMS solutions for growing
              brands worldwide from Meerut, India.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {CONTACT_INFO.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300"
                >
                  <SocialIcon name={social.name} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links & Legal */}
          <div>
            <h3 className="font-[family-name:var(--font-jakarta)] text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/#home" className="transition hover:text-cyan-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#about" className="transition hover:text-cyan-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="transition hover:text-cyan-300">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="transition hover:text-cyan-300">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition hover:text-cyan-300">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="transition hover:text-cyan-300">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="font-[family-name:var(--font-jakarta)] text-sm font-semibold uppercase tracking-wider text-white">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-2.5 transition hover:text-cyan-300"
                >
                  <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-2.5 transition hover:text-cyan-300"
                >
                  <Phone className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{CONTACT_INFO.phone}</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-cyan-400" />
                <span>{CONTACT_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 Deepanshu Soni. All rights reserved.</p>
          <p className="font-mono text-slate-500">
            Built with Next.js · Three.js · Framer Motion
          </p>
        </div>
      </div>
      </footer>
    </>
  );
}
