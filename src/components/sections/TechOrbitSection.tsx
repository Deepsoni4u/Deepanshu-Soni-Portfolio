"use client";

import React from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Database,
  Globe,
  Layers,
  Mail,
  Server,
  ShoppingCart,
} from "lucide-react";

const technologies = [
  {
    id: "frontend",
    number: "01",
    title: "FRONTEND",
    subtitle: "User Interface & Experience",
    description: "Responsive, interactive interfaces built for real users.",
    tech: ["React", "Next.js", "HTML", "CSS", "Tailwind"],
    icon: Code2,
    position: "node-frontend",
  },
  {
    id: "backend",
    number: "02",
    title: "BACKEND",
    subtitle: "Logic & Application Layer",
    description: "Application logic, APIs and reliable server workflows.",
    tech: ["PHP", "Node.js", "REST APIs"],
    icon: Server,
    position: "node-backend",
  },
  {
    id: "experience",
    number: "03",
    title: "EXPERIENCE",
    subtitle: "Professional Development",
    description: "3+ years of hands-on website development experience.",
    tech: ["Web Development", "CMS", "E-commerce"],
    icon: BriefcaseBusiness,
    position: "node-experience",
  },
  {
    id: "database",
    number: "04",
    title: "DATABASE",
    subtitle: "Data & Storage",
    description: "Structured data, authentication and application storage.",
    tech: ["Supabase", "MySQL"],
    icon: Database,
    position: "node-database",
  },
  {
    id: "deployment",
    number: "05",
    title: "DEPLOYMENT",
    subtitle: "Infrastructure & Launch",
    description: "Moving projects from local development to production.",
    tech: ["Git", "GitHub", "Vercel", "Hosting"],
    icon: Cloud,
    position: "node-deployment",
  },
  {
    id: "commerce",
    number: "06",
    title: "CMS & COMMERCE",
    subtitle: "Websites & Online Stores",
    description: "Manageable websites and conversion-ready online stores.",
    tech: ["WordPress", "WooCommerce", "Shopify", "Wix"],
    icon: ShoppingCart,
    position: "node-commerce",
  },
] as const;

function TechnologyNode({ item }: { item: (typeof technologies)[number] }) {
  const Icon = item.icon;

  return (
    <article className={`tech-node ${item.position}`}>
      <div className="node-object" aria-hidden="true">
        <div className="node-object-face">
          <Icon size={27} strokeWidth={1.55} />
        </div>
        <span className="node-object-index">{item.number}</span>
        <span className="node-object-side" />
      </div>

      <div className="node-card">
        <div className="node-card-top">
          <span className="node-category">{item.title}</span>
          <span className="node-status"><i /> ACTIVE</span>
        </div>
        <h3>{item.subtitle}</h3>
        <p>{item.description}</p>
        <div className="node-tech-list">
          {item.tech.map((tech) => <span key={tech}>{tech}</span>)}
        </div>
      </div>
    </article>
  );
}

export default function TechOrbitSection() {
  return (
    <section id="technology" className="tech-universe" aria-labelledby="tech-title">
      <style>{`
        .tech-universe {
          --tech-cyan: #82fff3;
          --tech-muted: #81909f;
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: clamp(76px, 8vw, 112px) 24px 34px;
          color: #f4f7ff;
          background:
            radial-gradient(ellipse at 50% 43%, rgba(24, 108, 116, .19), transparent 38%),
            radial-gradient(ellipse at 14% 72%, rgba(76, 74, 164, .10), transparent 31%),
            #05070c;
        }
        .tech-universe::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          opacity: .43;
          pointer-events: none;
          background-image:
            radial-gradient(1px 1px at 10% 20%, #c7ffff 98%, transparent),
            radial-gradient(1px 1px at 30% 70%, #8ca9c9 98%, transparent),
            radial-gradient(1px 1px at 70% 15%, #d5ffff 98%, transparent),
            radial-gradient(1px 1px at 90% 60%, #8ca9c9 98%, transparent),
            radial-gradient(1px 1px at 50% 90%, #c7ffff 98%, transparent);
          background-size: 190px 170px, 230px 220px, 260px 190px, 210px 250px, 280px 210px;
        }
        .tech-universe::after {
          content: "";
          position: absolute;
          z-index: -1;
          top: 19%;
          left: 50%;
          width: min(720px, 90vw);
          aspect-ratio: 1;
          border: 1px solid rgba(114,255,240,.055);
          border-radius: 50%;
          transform: translateX(-50%);
          box-shadow: 0 0 120px rgba(72,220,222,.055), inset 0 0 100px rgba(72,220,222,.025);
          pointer-events: none;
        }
        .tech-heading {
          position: relative;
          z-index: 2;
          max-width: 850px;
          margin: 0 auto;
          text-align: center;
        }
        .tech-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 8px 14px;
          border: 1px solid rgba(114,255,240,.2);
          border-radius: 3px;
          color: var(--tech-cyan);
          background: rgba(114,255,240,.045);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.3px;
        }
        .tech-eyebrow i {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--tech-cyan);
          box-shadow: 0 0 12px var(--tech-cyan);
          animation: techPulse 2s ease-in-out infinite;
        }
        .tech-heading h2 {
          margin: 22px 0 13px;
          font-size: clamp(35px, 5vw, 62px);
          line-height: 1.08;
          font-weight: 800;
          letter-spacing: -2.6px;
        }
        .tech-heading h2 strong {
          background: linear-gradient(100deg, #83fff1, #8d9fff 56%, #bd9aff);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .tech-heading p {
          max-width: 590px;
          margin: 0 auto;
          color: #8993a7;
          font-size: 13px;
          line-height: 1.8;
        }
        .tech-map {
          position: relative;
          width: min(1160px, 100%);
          height: 690px;
          margin: 24px auto 0;
          perspective: 1400px;
        }
        .tech-circuit {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: visible;
          pointer-events: none;
        }
        .circuit-base, .circuit-glow {
          fill: none;
          stroke-linecap: square;
          stroke-linejoin: bevel;
        }
        .circuit-base { stroke: rgba(91,219,217,.30); stroke-width: 1.35; }
        .circuit-glow {
          stroke: rgba(145,255,245,.92);
          stroke-width: 1.55;
          stroke-dasharray: 3 13;
          filter: drop-shadow(0 0 5px rgba(114,255,240,.8));
          animation: circuitFlow 8s linear infinite;
        }
        .circuit-node { fill: #a4fff8; filter: drop-shadow(0 0 6px #72fff0); }
        .circuit-particle {
          fill: #e2fffc;
          filter: drop-shadow(0 0 5px #72fff0) drop-shadow(0 0 10px #72fff0);
        }
        .tech-core {
          position: absolute;
          z-index: 5;
          top: 49%;
          left: 50%;
          width: 270px;
          text-align: center;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }
        .core-platform-wrap {
          position: relative;
          width: 250px;
          height: 232px;
          margin: 0 auto 2px;
          display: grid;
          place-items: start center;
          filter: drop-shadow(0 0 22px rgba(76,224,255,.2));
        }
        .holo-beam {
          position: absolute;
          z-index: 0;
          left: 50%;
          top: 104px;
          width: 156px;
          height: 104px;
          transform: translateX(-50%);
          background: linear-gradient(to top, rgba(71,232,255,.22), rgba(71,232,255,.08) 48%, transparent);
          clip-path: polygon(42% 0, 58% 0, 100% 100%, 0 100%);
          filter: blur(5px);
          animation: beamPulse 3s ease-in-out infinite;
        }
        .holo-globe {
          position: absolute;
          z-index: 2;
          top: 0;
          left: 50%;
          width: 176px;
          height: 176px;
          transform: translateX(-50%);
          overflow: visible;
          filter: drop-shadow(0 0 8px rgba(91,236,255,.9)) drop-shadow(0 0 24px rgba(45,191,255,.48));
          animation: globeHover 5s ease-in-out infinite;
        }
        .holo-globe .globe-shell { fill: rgba(20,174,220,.055); stroke: rgba(137,248,255,.95); stroke-width: 1.15; }
        .holo-globe .globe-grid { fill: none; stroke: rgba(117,236,255,.66); stroke-width: .8; }
        .holo-globe .globe-grid-soft { fill: none; stroke: rgba(117,236,255,.3); stroke-width: .65; }
        .holo-globe .globe-land { fill: rgba(112,232,255,.2); stroke: rgba(159,250,255,.82); stroke-width: .75; }
        .holo-globe .globe-scan { stroke: #e0ffff; stroke-width: 1.2; opacity: .7; filter: drop-shadow(0 0 4px #75efff); }
        .holo-globe .globe-spin { transform-origin: 88px 88px; animation: globeSpin 18s linear infinite; }
        .holo-globe .globe-pulse { transform-origin: 88px 88px; animation: globePulse 3.4s ease-in-out infinite; }
        .projector-base {
          position: absolute;
          z-index: 3;
          left: 50%;
          bottom: 4px;
          width: 116px;
          height: 34px;
          transform: translateX(-50%);
          border: 1px solid rgba(126,246,255,.8);
          border-radius: 50%;
          background: radial-gradient(ellipse at 50% 22%, #b8ffff 0%, #39d9f4 13%, #11647b 34%, #071923 69%, #030910 100%);
          box-shadow: 0 7px 0 #06121c, 0 11px 20px rgba(0,0,0,.65), 0 0 24px rgba(54,220,255,.65), inset 0 2px 7px rgba(205,255,255,.8);
        }
        .projector-base::before {
          content: "";
          position: absolute;
          inset: 5px 13px 11px;
          border: 1px solid rgba(173,255,255,.55);
          border-radius: 50%;
          box-shadow: 0 0 12px rgba(106,238,255,.6);
        }
        .projector-base::after {
          content: "";
          position: absolute;
          left: 50%;
          top: -5px;
          width: 36px;
          height: 10px;
          transform: translateX(-50%);
          border-radius: 50%;
          background: #a8ffff;
          box-shadow: 0 0 12px #67edff, 0 0 28px #38cfff;
        }
        .projector-rings {
          position: absolute;
          z-index: 1;
          left: 50%;
          bottom: 7px;
          width: 170px;
          height: 34px;
          transform: translateX(-50%);
          border: 1px solid rgba(101,234,255,.55);
          border-radius: 50%;
          animation: projectorRipple 3s ease-out infinite;
        }
        .projector-rings.ring-two { animation-delay: 1.5s; }
        .core-label {
          color: #f2ffff;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          white-space: nowrap;
          text-shadow: 0 0 12px rgba(114,255,240,.35);
        }
        .core-caption {
          margin-top: 6px;
          color: #728d9a;
          font-size: 8px;
          letter-spacing: 2px;
        }
        .tech-node {
          position: absolute;
          z-index: 3;
          width: 250px;
          transform-style: preserve-3d;
        }
        .node-frontend { top: 1%; left: 3%; }
        .node-backend { top: 1%; right: 3%; }
        .node-experience { top: 39%; left: 0; }
        .node-database { top: 39%; right: 0; }
        .node-deployment { bottom: 0; left: 12%; }
        .node-commerce { bottom: 0; right: 12%; }
        .node-object {
          position: relative;
          width: 76px;
          height: 65px;
          margin: 0 auto 13px;
          transform: perspective(650px) rotateX(13deg) rotateY(-15deg);
          transform-style: preserve-3d;
          animation: objectFloat 5s ease-in-out infinite;
        }
        .tech-node:nth-of-type(2) .node-object { animation-delay: -.8s; }
        .tech-node:nth-of-type(3) .node-object { animation-delay: -1.6s; }
        .tech-node:nth-of-type(4) .node-object { animation-delay: -2.4s; }
        .tech-node:nth-of-type(5) .node-object { animation-delay: -3.2s; }
        .tech-node:nth-of-type(6) .node-object { animation-delay: -4s; }
        .node-object-face {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          color: #aafff7;
          border: 1px solid rgba(135,255,246,.75);
          background: linear-gradient(145deg, rgba(37,86,96,.98), rgba(6,16,27,.99));
          clip-path: polygon(50% 0, 100% 24%, 100% 76%, 50% 100%, 0 76%, 0 24%);
          filter: drop-shadow(0 0 12px rgba(114,255,240,.3));
          box-shadow: inset 0 0 18px rgba(114,255,240,.17);
        }
        .node-object-face svg { filter: drop-shadow(0 0 8px rgba(114,255,240,.75)); }
        .node-object-index {
          position: absolute;
          right: 10px;
          bottom: 9px;
          z-index: 2;
          color: rgba(190,255,250,.65);
          font-size: 7px;
        }
        .node-object-side {
          position: absolute;
          left: 10px;
          right: 10px;
          bottom: -7px;
          height: 8px;
          background: linear-gradient(90deg, #102b32, #27636a, #10232e);
          transform: skewX(-35deg);
          opacity: .85;
        }
        .node-card {
          padding: 15px 15px 14px;
          border: 1px solid rgba(137,172,194,.2);
          border-radius: 5px;
          background: linear-gradient(145deg, rgba(18,30,43,.96), rgba(5,10,18,.97));
          box-shadow: 0 17px 38px rgba(0,0,0,.38), inset 0 1px rgba(255,255,255,.055), 0 0 22px rgba(83,230,220,.045);
          transform: perspective(1100px) rotateX(3deg) rotateY(-2deg) translateZ(4px);
          transition: transform .35s ease, border-color .35s ease, box-shadow .35s ease;
        }
        .tech-node:hover .node-card {
          transform: perspective(1100px) rotateX(0) rotateY(0) translateY(-5px) translateZ(12px);
          border-color: rgba(114,255,240,.62);
          box-shadow: 0 24px 46px rgba(0,0,0,.48), 0 0 28px rgba(114,255,240,.12);
        }
        .node-card-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
        .node-category { color: #83e9e2; font-size: 9px; font-weight: 800; letter-spacing: 1.6px; }
        .node-status { display: inline-flex; align-items: center; gap: 5px; color: #718491; font-size: 7px; letter-spacing: 1px; }
        .node-status i { width: 5px; height: 5px; border-radius: 50%; background: #68edc2; box-shadow: 0 0 7px #68edc2; }
        .node-card h3 { margin: 10px 0 5px; color: #e8f1fa; font-size: 13px; font-weight: 700; }
        .node-card p { min-height: 32px; margin: 0; color: #8491a3; font-size: 10px; line-height: 1.6; }
        .node-tech-list { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 11px; }
        .node-tech-list span { padding: 4px 6px; border: 1px solid rgba(114,255,240,.14); border-radius: 2px; color: #a7c6d0; background: rgba(114,255,240,.045); font-size: 8px; line-height: 1.3; }
        .tech-bottom {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          width: min(1160px, 100%);
          margin: 0 auto;
          padding-top: 18px;
          border-top: 1px solid rgba(151,177,198,.13);
        }
        .tech-bottom-label { display: inline-flex; align-items: center; gap: 7px; color: #718092; font-size: 8px; letter-spacing: 1.7px; font-weight: 700; white-space: nowrap; }
        .tech-bottom-links { display: flex; align-items: center; flex-wrap: wrap; gap: 18px; }
        .tech-bottom-links a { display: inline-flex; align-items: center; gap: 6px; color: #a3afbd; font-size: 10px; text-decoration: none; transition: color .2s ease; }
        .tech-bottom-links a:hover { color: var(--tech-cyan); }
        .tech-bottom-links svg { width: 13px; height: 13px; }
        .tech-bottom-note { color: #5e6b7b; font-size: 8px; letter-spacing: .4px; text-align: right; }
        @keyframes circuitFlow { to { stroke-dashoffset: -192; } }
        @keyframes globeSpin { to { transform: rotate(360deg); } }
        @keyframes globeHover { 0%,100% { translate: 0 0; } 50% { translate: 0 -7px; } }
        @keyframes globePulse { 0%,100% { opacity: .78; } 50% { opacity: 1; } }
        @keyframes beamPulse { 0%,100% { opacity: .55; transform: translateX(-50%) scaleX(.88); } 50% { opacity: 1; transform: translateX(-50%) scaleX(1.08); } }
        @keyframes projectorRipple { 0% { opacity: .75; transform: translateX(-50%) scale(.72); } 100% { opacity: 0; transform: translateX(-50%) scale(1.35); } }
        @keyframes objectFloat { 0%,100% { translate: 0 0; } 50% { translate: 0 -7px; } }
        @keyframes techPulse { 50% { opacity: .35; } }

        @media (max-width: 1050px) and (min-width: 701px) {
          .tech-map { height: 760px; }
          .tech-node { width: 220px; }
          .node-frontend { left: 1%; }
          .node-backend { right: 1%; }
          .node-experience { top: 39%; left: 0; }
          .node-database { top: 39%; right: 0; }
          .node-deployment { left: 7%; }
          .node-commerce { right: 7%; }
          .tech-core { top: 49%; }
        }
        @media (max-width: 700px) {
          .tech-universe { padding: 72px 17px 36px; }
          .tech-heading h2 { letter-spacing: -1.5px; }
          .tech-heading p { max-width: 480px; font-size: 12px; }
          .tech-map {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 18px 12px;
            height: auto;
            margin-top: 38px;
            perspective: none;
          }
          .tech-circuit { display: none; }
          .tech-core {
            position: relative;
            top: auto;
            left: auto;
            grid-column: 1 / -1;
            width: 100%;
            margin: 0 auto 7px;
            transform: none;
          }
          .core-platform-wrap { width: 220px; height: 205px; }
          .holo-globe { width: 150px; height: 150px; }
          .holo-beam { top: 88px; height: 94px; width: 135px; }
          .projector-base { width: 100px; height: 30px; }
          .projector-rings { width: 145px; }
          .tech-node { position: relative; inset: auto; width: 100%; min-width: 0; }
          .node-object { width: 62px; height: 54px; margin-bottom: 10px; animation: none; }
          .node-card { padding: 12px 10px; transform: none; }
          .node-card h3 { font-size: 12px; }
          .node-card p { min-height: 48px; font-size: 10px; }
          .node-category { font-size: 8px; letter-spacing: 1px; }
          .node-status { font-size: 6px; }
          .node-tech-list { gap: 4px; }
          .node-tech-list span { padding: 4px 5px; font-size: 7px; }
          .tech-node:hover .node-card { transform: translateY(-3px); }
          .tech-bottom { flex-direction: column; align-items: flex-start; margin-top: 30px; }
          .tech-bottom-note { text-align: left; }
        }
        @media (max-width: 390px) {
          .tech-map { grid-template-columns: 1fr; gap: 17px; }
          .tech-core { grid-column: 1; }
          .tech-node { max-width: 330px; margin: 0 auto; }
          .node-object { margin-bottom: 8px; }
          .node-card p { min-height: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .tech-universe *, .tech-universe *::before, .tech-universe *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div className="tech-heading">
        <div className="tech-eyebrow"><i /> INSIDE MY DEVELOPMENT WORLD</div>
        <h2 id="tech-title">How I Build <strong>Digital Experiences.</strong></h2>
        <p>
          Every great website is powered by a connected system. Explore the
          technologies, tools and development layers that bring my digital
          projects to life.
        </p>
      </div>

      <div className="tech-map">
        <svg className="tech-circuit" viewBox="0 0 1160 690" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <filter id="techCircuitGlow"><feGaussianBlur stdDeviation="3" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          </defs>
          <g className="circuit-base">
            <path id="circuit-frontend" d="M580 345 L520 285 L430 285 L430 160 L175 160 L175 100" />
            <path id="circuit-backend" d="M580 345 L640 285 L730 285 L730 160 L985 160 L985 100" />
            <path id="circuit-experience" d="M580 345 L455 345 L340 345 L255 405 L125 405" />
            <path id="circuit-database" d="M580 345 L705 345 L820 345 L905 405 L1035 405" />
            <path id="circuit-deployment" d="M580 345 L510 415 L510 525 L400 525 L310 590 L190 590" />
            <path id="circuit-commerce" d="M580 345 L650 415 L650 525 L760 525 L850 590 L970 590" />
          </g>
          <g className="circuit-glow" filter="url(#techCircuitGlow)">
            <use href="#circuit-frontend" /><use href="#circuit-backend" />
            <use href="#circuit-experience" /><use href="#circuit-database" />
            <use href="#circuit-deployment" /><use href="#circuit-commerce" />
          </g>
          {[[430,285],[730,285],[340,345],[820,345],[510,525],[650,525],[175,160],[985,160],[125,405],[1035,405],[190,590],[970,590]].map(([x,y], index) => (
            <circle className="circuit-node" key={index} cx={x} cy={y} r="3" />
          ))}
          <circle className="circuit-particle" r="3">
            <animateMotion dur="5s" repeatCount="indefinite"><mpath href="#circuit-frontend" /></animateMotion>
          </circle>
          <circle className="circuit-particle" r="3">
            <animateMotion dur="5.8s" begin="-2s" repeatCount="indefinite"><mpath href="#circuit-backend" /></animateMotion>
          </circle>
          <circle className="circuit-particle" r="3">
            <animateMotion dur="6.2s" begin="-1.5s" repeatCount="indefinite"><mpath href="#circuit-commerce" /></animateMotion>
          </circle>
          <circle className="circuit-particle" r="3">
            <animateMotion dur="5.5s" begin="-3s" repeatCount="indefinite"><mpath href="#circuit-experience" /></animateMotion>
          </circle>
        </svg>

        <div className="tech-core">
          <div className="core-platform-wrap" aria-label="Animated holographic globe projector">
            <div className="holo-beam" />
            <svg className="holo-globe" viewBox="0 0 176 176" role="img" aria-label="Animated wireframe globe">
              <defs>
                <clipPath id="holo-globe-clip"><circle cx="88" cy="88" r="64" /></clipPath>
                <radialGradient id="holo-globe-fill" cx="38%" cy="28%" r="75%">
                  <stop offset="0%" stopColor="#8ff8ff" stopOpacity=".24" />
                  <stop offset="65%" stopColor="#1bb8e8" stopOpacity=".07" />
                  <stop offset="100%" stopColor="#0b6d9c" stopOpacity=".02" />
                </radialGradient>
              </defs>
              <circle className="globe-pulse" cx="88" cy="88" r="70" fill="none" stroke="rgba(105,239,255,.24)" strokeWidth=".8" strokeDasharray="2 5" />
              <circle className="globe-shell" cx="88" cy="88" r="64" fill="url(#holo-globe-fill)" />
              <g clipPath="url(#holo-globe-clip)">
                <g className="globe-spin">
                  <ellipse className="globe-grid" cx="88" cy="88" rx="25" ry="64" />
                  <ellipse className="globe-grid" cx="88" cy="88" rx="47" ry="64" />
                  <ellipse className="globe-grid-soft" cx="88" cy="88" rx="61" ry="64" />
                  <ellipse className="globe-grid" cx="88" cy="88" rx="64" ry="22" />
                  <ellipse className="globe-grid" cx="88" cy="88" rx="64" ry="43" />
                  <path className="globe-grid-soft" d="M24 88H152 M31 56H145 M31 120H145" />
                  <path className="globe-land" d="M48 48l9-9 13 3 6 9-5 8-11 2-4 10-9-4-5-11z M88 38l12-7 15 5 5 11-8 8-2 13-9 5-7-8-10-4 2-12z M99 91l13-8 13 5 5 13-8 8-3 15-12 7-9-11 2-13-7-7z M53 105l10-7 12 5 4 10-7 9-10-3-8-7z" />
                </g>
                <path className="globe-scan" d="M25 74 Q88 62 151 74" />
                <path d="M26 108 Q88 119 150 108" fill="none" stroke="rgba(104,235,255,.3)" strokeWidth=".8" />
              </g>
              <circle cx="88" cy="88" r="64" fill="none" stroke="#a8fbff" strokeOpacity=".9" strokeWidth="1.1" />
              <circle cx="88" cy="88" r="68" fill="none" stroke="rgba(100,232,255,.42)" strokeWidth=".7" strokeDasharray="3 5" />
            </svg>
            <div className="projector-rings" />
            <div className="projector-rings ring-two" />
            <div className="projector-base" />
          </div>
          <div className="core-label">DEEPANSHU SONI</div>
          <div className="core-caption">DEVELOPER CORE / 2026</div>
        </div>

        {technologies.map((item) => <TechnologyNode key={item.id} item={item} />)}
      </div>

      <div className="tech-bottom">
        <div className="tech-bottom-label"><Layers size={13} /> CONNECT WITH MY WORK</div>
        <div className="tech-bottom-links">
          <a href="https://www.linkedin.com/in/deepsoni4u/" target="_blank" rel="noopener noreferrer">
            <Globe /> LinkedIn <ArrowUpRight />
          </a>
          <a href="mailto:hello@deepanshusoni.in">
            <Mail /> Email <ArrowUpRight />
          </a>
        </div>
        <div className="tech-bottom-note">DESIGNED & DEVELOPED WITH PRECISION.</div>
      </div>
    </section>
  );
}
