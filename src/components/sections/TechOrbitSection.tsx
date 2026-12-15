"use client";

import React from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Cpu,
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
          width: 190px;
          text-align: center;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }
        .core-platform-wrap {
          position: relative;
          width: 142px;
          height: 124px;
          margin: 0 auto 4px;
          display: grid;
          place-items: center;
          filter: drop-shadow(0 0 19px rgba(114,255,240,.22));
        }
        .core-platform {
          position: relative;
          display: grid;
          place-items: center;
          width: 78px;
          height: 78px;
          transform: rotate(45deg);
          border: 1px solid rgba(140,255,247,.95);
          background: linear-gradient(145deg, #205c65, #0b202b 58%, #102c40);
          box-shadow: 8px 8px 0 rgba(5,23,31,.95), 14px 14px 0 rgba(4,13,22,.76), 0 0 24px rgba(114,255,240,.65), inset 0 0 24px rgba(114,255,240,.3);
          animation: coreFloat 4.5s ease-in-out infinite;
        }
        .core-platform::before, .core-platform::after {
          content: "";
          position: absolute;
          inset: 9px;
          border: 1px solid rgba(164,255,248,.65);
        }
        .core-platform::after {
          inset: -13px;
          border-style: dashed;
          border-color: rgba(114,255,240,.36);
          animation: coreRing 18s linear infinite;
        }
        .core-platform svg {
          transform: rotate(-45deg);
          color: #c5fffa;
          filter: drop-shadow(0 0 8px #72fff0);
        }
        .core-orbit {
          position: absolute;
          width: 128px;
          height: 76px;
          border: 1px solid rgba(114,255,240,.25);
          transform: rotate(-28deg) skewX(-18deg);
          border-radius: 50%;
        }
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
        @keyframes coreFloat { 0%,100% { translate: 0 0; } 50% { translate: 0 -6px; } }
        @keyframes coreRing { to { rotate: 360deg; } }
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
          .core-platform-wrap { height: 108px; }
          .core-platform { width: 68px; height: 68px; }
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
          <div className="core-platform-wrap">
            <div className="core-orbit" />
            <div className="core-platform"><Cpu size={34} strokeWidth={1.5} /></div>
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
