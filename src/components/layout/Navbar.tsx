"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Sparkles } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { NAV_ITEMS } from "@/data/portfolio";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "py-3" : "py-4"
      }`}
    >
      {/* Top Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 shadow-[0_0_12px_rgba(34,211,238,0.75)]"
      />
      <div className="mx-auto w-full min-w-0 max-w-7xl px-3 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className={`flex min-w-0 items-center justify-between rounded-2xl border px-3 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? "border-white/12 bg-[#0b0e1a]/85 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
              : "border-white/8 bg-[#0b0e1a]/55 backdrop-blur-md"
          }`}
        >
          {/* Logo */}
          <Link
            href="/#home"
            className="group flex min-w-0 items-center gap-2 text-white focus:outline-none"
          >
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-black shadow-[0_0_22px_rgba(34,211,238,0.16)] transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
              <Image
                src="/images/ds-logo.gif"
                alt=""
                aria-hidden="true"
                width={44}
                height={44}
                unoptimized
                priority
                className="h-full w-full object-cover"
              />
            </span>
            <div className="min-w-0 leading-tight">
              <span className="block truncate font-[family-name:var(--font-jakarta)] text-[13px] font-bold tracking-tight text-white sm:text-base">
                Deepanshu Soni
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-cyan-300/80">
                Web Developer
              </span>
            </div>
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={`/${item.href}`}
                  className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Glowing CTA + Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href="/#contact"
              className="group relative hidden items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.4)] transition-all duration-300 hover:shadow-[0_0_38px_rgba(34,211,238,0.65)] sm:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12" />
              <span>Let&apos;s Talk</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:border-cyan-400/40 hover:text-white lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="mt-2 overflow-hidden rounded-2xl border border-white/12 bg-[#0b0e1a]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={`/${item.href}`}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.06] hover:text-cyan-300"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_25px_rgba(34,211,238,0.35)]"
              >
                <Sparkles className="h-4 w-4" />
                Let&apos;s Talk
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
