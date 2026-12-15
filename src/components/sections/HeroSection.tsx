"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Download, FileText, MapPin, Sparkles, Volume2, VolumeX } from "lucide-react";
import HeroCanvasWrapper from "@/components/three/HeroCanvasWrapper";
import ResumeModal from "@/components/ui/ResumeModal";
import { CONTACT_INFO, HERO_MARQUEE_TAGS } from "@/data/portfolio";

let portfolioAudioContext: AudioContext | null = null;

// Desktop-only magnetic movement. Touch users keep the normal, stable controls.
function handleMagneticMove(event: React.MouseEvent<HTMLElement>) {
  if (window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
  const element = event.currentTarget;
  const bounds = element.getBoundingClientRect();
  const x = (event.clientX - bounds.left - bounds.width / 2) / bounds.width;
  const y = (event.clientY - bounds.top - bounds.height / 2) / bounds.height;
  element.style.transform = `translate3d(${x * 7}px, ${y * 6}px, 0)`;
}

function resetMagnetic(event: React.MouseEvent<HTMLElement>) {
  event.currentTarget.style.transform = "translate3d(0, 0, 0)";
}

function playPortfolioTone(frequency: number, duration = 0.1, volume = 0.025) {
  if (typeof window === "undefined") return;
  try {
    portfolioAudioContext ??= new window.AudioContext();
    const context = portfolioAudioContext;
    if (context.state === "suspended") void context.resume();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, context.currentTime);
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(volume, context.currentTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + duration + 0.02);
  } catch {
    // Audio is an optional enhancement; the portfolio remains fully usable without it.
  }
}

export default function HeroSection() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const playHoverSound = () => {
    if (soundEnabled) playPortfolioTone(760, 0.075, 0.014);
  };

  const togglePortfolioSound = () => {
    if (!soundEnabled) {
      setSoundEnabled(true);
      playPortfolioTone(620, 0.09, 0.025);
      window.setTimeout(() => playPortfolioTone(880, 0.12, 0.022), 90);
    } else {
      setSoundEnabled(false);
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }
  };

  const greetWithRobot = () => {
    window.dispatchEvent(new CustomEvent("deep-ai:open"));
    if (!soundEnabled) return;
    playPortfolioTone(520, 0.1, 0.025);
    window.setTimeout(() => playPortfolioTone(780, 0.12, 0.022), 100);
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const greeting = new SpeechSynthesisUtterance("Hello! Welcome to Deepanshu's portfolio. How can I help you?");
      greeting.pitch = 1.35;
      greeting.rate = 0.92;
      greeting.volume = 0.9;
      window.speechSynthesis.speak(greeting);
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative w-full min-w-0 overflow-hidden pt-24 pb-10 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Ambient radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-0 h-[480px] w-[480px] rounded-full bg-indigo-600/15 blur-[135px]"
      />
      <div aria-hidden="true" className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />

      {/* Lightweight animated wave layers behind the hero content. */}
      <div aria-hidden="true" className="hero-wave-layer pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden">
        <svg className="hero-wave hero-wave-one" viewBox="0 0 1440 220" preserveAspectRatio="none">
          <path d="M0,120 C180,190 360,45 540,105 C720,165 900,210 1080,120 C1260,30 1350,75 1440,110 L1440,220 L0,220 Z" />
        </svg>
        <svg className="hero-wave hero-wave-two" viewBox="0 0 1440 220" preserveAspectRatio="none">
          <path d="M0,145 C200,75 340,190 560,130 C780,70 930,55 1120,135 C1280,200 1360,145 1440,120 L1440,220 L0,220 Z" />
        </svg>
      </div>

      <div className="relative z-[1] mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-w-0 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Hero Copy */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md sm:text-sm"
            >
              <span className="inline-flex items-center gap-2 text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {CONTACT_INFO.availability}
              </span>
              <span className="text-white/25">|</span>
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                {CONTACT_INFO.location}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-5 break-words font-[family-name:var(--font-jakarta)] text-[clamp(2rem,8.4vw,2.65rem)] font-extrabold leading-[1.08] tracking-tight text-white sm:mt-6 sm:text-5xl lg:text-[3.5rem]"
            >
              WordPress &amp; Web Developer Crafting{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                Fast, Modern &amp; High-Converting
              </span>{" "}
              Websites
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-5 max-w-2xl text-[15px] leading-relaxed text-slate-300 sm:mt-6 sm:text-lg"
            >
              I&apos;m <strong className="font-semibold text-white">Deepanshu Soni</strong>,
              a Developer &amp; Designer with{" "}
              <span className="font-semibold text-cyan-300">3+ years of experience</span>{" "}
              building high-performing business websites, WooCommerce eCommerce stores,
              conversion-driven landing pages, and custom CMS solutions.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-7 flex min-w-0 flex-wrap items-center gap-3 sm:mt-8 sm:gap-4"
            >
              <button
                type="button"
                onClick={scrollToContact}
                onMouseMove={handleMagneticMove}
                onMouseLeave={resetMagnetic}
                className="group inline-flex will-change-transform items-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-[0_0_32px_rgba(34,211,238,0.4)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_42px_rgba(34,211,238,0.6)]"
              >
                <span>Contact Me</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                onMouseMove={handleMagneticMove}
                onMouseLeave={resetMagnetic}
                className="inline-flex will-change-transform items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-white/[0.08]"
              >
                <FileText className="h-4 w-4 text-cyan-300" />
                <span>My Resume</span>
              </button>

              <a
                href="/Deepanshu-Soni-CV.pdf"
                download="Deepanshu-Soni-CV.pdf"
                onMouseMove={handleMagneticMove}
                onMouseLeave={resetMagnetic}
                className="inline-flex will-change-transform items-center gap-2 rounded-xl border border-cyan-400/25 bg-cyan-400/10 px-4 py-3.5 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
              >
                <Download className="h-4 w-4" />
                <span>Download CV</span>
              </a>
            </motion.div>

            {/* Quick trust metrics + Profile Avatar */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-8 flex min-w-0 flex-col items-stretch gap-5 border-t border-white/10 pt-5 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6 sm:pt-6"
            >
              <div className="flex min-w-0 items-center gap-3 pr-2">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-cyan-400/60 bg-white shadow-[0_0_20px_rgba(34,211,238,0.3)]">
                  <Image
                    src="/images/deepanshu-soni.jpg"
                    alt="Deepanshu Soni"
                    fill
                    sizes="48px"
                    priority
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">Deepanshu Soni</p>
                  <p className="text-[11px] text-cyan-300">WordPress &amp; CMS Dev</p>
                </div>
              </div>

              <div className="grid w-full min-w-0 flex-1 grid-cols-3 gap-2 sm:min-w-[230px] sm:gap-4">
                <div>
                  <p className="whitespace-nowrap font-[family-name:var(--font-jakarta)] text-xl font-bold text-white sm:text-3xl">
                    200+
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">Happy Clients</p>
                </div>
                <div>
                  <p className="whitespace-nowrap font-[family-name:var(--font-jakarta)] text-xl font-bold text-cyan-300 sm:text-3xl">
                    3+ Yrs
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">Experience</p>
                </div>
                <div>
                  <p className="whitespace-nowrap font-[family-name:var(--font-jakarta)] text-xl font-bold text-white sm:text-3xl">
                    4.7/5
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">Client Rating</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive 3D Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative min-w-0 lg:col-span-5"
          >
            <div className="relative mx-auto h-[310px] w-full max-w-[560px] overflow-hidden rounded-[1.5rem] sm:h-[470px] sm:rounded-[2rem] lg:h-[500px]">
              {/* Technical grid and ambient glow */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-70"
                style={{ backgroundImage: "linear-gradient(rgba(100,116,139,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(100,116,139,.16) 1px, transparent 1px)", backgroundSize: "52px 52px", maskImage: "linear-gradient(to bottom, black 45%, transparent 100%)" }}
              />
              <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[85px]" />
              <HeroCanvasWrapper />

              {/* Floating technology cards */}
              <div onMouseEnter={playHoverSound}
                className="pointer-events-auto absolute left-2 top-[17%] z-10 flex items-center gap-2.5 rounded-2xl border border-sky-300/50 bg-slate-900/85 px-3 py-2.5 shadow-[0_0_28px_rgba(56,189,248,.18)] backdrop-blur-xl sm:left-5 sm:px-4 sm:py-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg border border-sky-200/40 bg-sky-400/15 text-lg font-black text-sky-200">W</span>
                <span><strong className="block text-[11px] font-bold text-white sm:text-sm">WordPress</strong><small className="block text-[9px] text-slate-300 sm:text-xs">CMS &amp; Themes</small></span>
              </div>

              <div onMouseEnter={playHoverSound}
                className="pointer-events-auto absolute right-[7%] top-[15%] z-10 flex items-center gap-2.5 rounded-2xl border border-cyan-300/50 bg-slate-900/88 px-3 py-2.5 shadow-[0_0_28px_rgba(34,211,238,.2)] backdrop-blur-xl sm:right-[8%] sm:px-4 sm:py-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg border border-cyan-200/40 bg-cyan-400/15 text-lg font-black text-cyan-200">✦</span>
                <span><strong className="block text-[11px] font-bold text-white sm:text-sm">AI</strong><small className="block text-[9px] text-slate-300 sm:text-xs">AI Tools</small></span>
              </div>

              <div onMouseEnter={playHoverSound}
                className="pointer-events-auto absolute right-1 top-[42%] z-10 flex items-center gap-2.5 rounded-2xl border border-fuchsia-300/50 bg-slate-900/85 px-3 py-2.5 shadow-[0_0_28px_rgba(168,85,247,.2)] backdrop-blur-xl sm:right-2 sm:px-4 sm:py-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg border border-fuchsia-200/40 bg-fuchsia-400/15 text-lg font-black text-fuchsia-200">▤</span>
                <span><strong className="block text-[11px] font-bold text-white sm:text-sm">Elementor</strong><small className="block text-[9px] text-slate-300 sm:text-xs">Visual Builder</small></span>
              </div>

              <div onMouseEnter={playHoverSound}
                className="pointer-events-auto absolute bottom-[29%] left-1 z-10 flex items-center gap-2.5 rounded-2xl border border-indigo-300/50 bg-slate-900/85 px-3 py-2.5 shadow-[0_0_28px_rgba(99,102,241,.2)] backdrop-blur-xl sm:left-2 sm:px-4 sm:py-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg border border-indigo-200/40 bg-indigo-400/15 text-xs font-black italic text-indigo-200">php</span>
                <span><strong className="block text-[11px] font-bold text-white sm:text-sm">PHP</strong><small className="block text-[9px] text-slate-300 sm:text-xs">Backend &amp; APIs</small></span>
              </div>

              <div onMouseEnter={playHoverSound}
                className="pointer-events-auto absolute bottom-[13%] right-[8%] z-10 flex items-center gap-2.5 rounded-2xl border border-emerald-300/50 bg-slate-900/85 px-3 py-2.5 shadow-[0_0_28px_rgba(52,211,153,.18)] backdrop-blur-xl sm:right-[10%] sm:px-4 sm:py-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg border border-emerald-200/40 bg-emerald-400/15 text-lg font-black text-emerald-200">S</span>
                <span><strong className="block text-[11px] font-bold text-white sm:text-sm">Shopify</strong><small className="block text-[9px] text-slate-300 sm:text-xs">E-Commerce Stores</small></span>
              </div>

              {/* Optional sound controls: audio never plays until the visitor enables it. */}
              <button
                type="button"
                onClick={togglePortfolioSound}
                aria-pressed={soundEnabled}
                aria-label={soundEnabled ? "Turn portfolio sounds off" : "Turn portfolio sounds on"}
                title={soundEnabled ? "Turn sound off" : "Turn sound on"}
                className="absolute right-3 top-3 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-cyan-300/35 bg-[#081522]/90 text-cyan-200 shadow-[0_0_22px_rgba(34,211,238,.18)] backdrop-blur-xl transition hover:scale-105 hover:border-cyan-200"
              >
                {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={greetWithRobot}
                title="Open Deep AI assistant"
                className="absolute bottom-1 right-1 z-30 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0b0e1a]/90 px-3 py-2 text-[10px] text-slate-200 shadow-lg backdrop-blur-md transition hover:border-cyan-300/50 hover:text-white sm:bottom-3 sm:right-3 sm:px-4 sm:text-xs"
              >
                <Bot className="h-3.5 w-3.5 text-cyan-400" />
                <span>Meet AI · Chat</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Animated Marquee / Capability Tags */}
        <div className="relative mt-10 w-full min-w-0 overflow-hidden rounded-2xl sm:mt-14 border border-white/10 bg-white/[0.025] py-3.5 backdrop-blur-md">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#06070b] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#06070b] to-transparent"
          />
          <div className="animate-marquee items-center gap-6">
            {[...HERO_MARQUEE_TAGS, ...HERO_MARQUEE_TAGS].map((tag, idx) => (
              <span
                key={`${tag}-${idx}`}
                className="inline-flex items-center gap-3 px-2 font-mono text-xs font-medium uppercase tracking-widest text-slate-300 sm:text-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onContactClick={scrollToContact}
      />
    </section>
  );
}
