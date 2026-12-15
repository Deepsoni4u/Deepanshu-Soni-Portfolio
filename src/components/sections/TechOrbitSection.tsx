
"use client";

import React from "react";
import {
  Code2,
  Database,
  Server,
  ShoppingCart,
  Cloud,
  BriefcaseBusiness,
  ArrowUpRight,
  Layers,
  Globe,
  Terminal,
  Cpu,
} from "lucide-react";

const technologies = [
  {
    id: "frontend",
    number: "01",
    title: "FRONTEND",
    subtitle: "User Interface & Experience",
    description: "Building responsive, interactive and modern interfaces.",
    tech: ["React", "Next.js", "HTML", "CSS", "Tailwind"],
    icon: Code2,
    position: "node-frontend",
  },
  {
    id: "backend",
    number: "02",
    title: "BACKEND",
    subtitle: "Logic & Application Layer",
    description: "Creating application logic, APIs and secure workflows.",
    tech: ["PHP", "Node.js", "REST APIs"],
    icon: Server,
    position: "node-backend",
  },
  {
    id: "database",
    number: "03",
    title: "DATABASE",
    subtitle: "Data & Storage",
    description: "Managing structured data, authentication and storage.",
    tech: ["Supabase", "MySQL"],
    icon: Database,
    position: "node-database",
  },
  {
    id: "commerce",
    number: "04",
    title: "CMS & COMMERCE",
    subtitle: "Websites & Online Stores",
    description: "Building manageable websites and e-commerce platforms.",
    tech: ["WordPress", "WooCommerce", "Shopify", "Wix"],
    icon: ShoppingCart,
    position: "node-commerce",
  },
  {
    id: "deployment",
    number: "05",
    title: "DEPLOYMENT",
    subtitle: "Infrastructure & Launch",
    description: "Taking projects from development to production.",
    tech: ["Git", "GitHub", "Vercel", "Hosting"],
    icon: Cloud,
    position: "node-deployment",
  },
  {
    id: "experience",
    number: "06",
    title: "EXPERIENCE",
    subtitle: "Professional Development",
    description: "3+ years of hands-on website development experience.",
    tech: ["Web Development", "CMS", "E-commerce"],
    icon: BriefcaseBusiness,
    position: "node-experience",
  },
];

function TechnologyNode({
  item,
}: {
  item: (typeof technologies)[number];
}) {
  const Icon = item.icon;

  return (
    <article className={`tech-node ${item.position}`}>
      <div className="node-connector-dot" />

      <div className="node-visual">
        <div className="node-visual-glow" />
        <div className="node-icon">
          <Icon size={29} strokeWidth={1.5} />
        </div>
        <span className="node-number">{item.number}</span>
      </div>

      <div className="node-card">
        <div className="node-card-top">
          <span>{item.title}</span>
          <span className="node-status">
            <span />
            ACTIVE
          </span>
        </div>

        <h3>{item.subtitle}</h3>
        <p>{item.description}</p>

        <div className="node-tech-list">
          {item.tech.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function TechOrbitSection() {
  return (
    <section id="technology" className="tech-universe">
      <style>{`
        .tech-universe {
          --cyan: #72fff0;
          --blue: #638cff;
          --purple: #9c7aff;
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: 115px 24px 75px;
          color: #f4f7ff;
          background:
            radial-gradient(ellipse at 50% 43%, rgba(27, 93, 105, .16), transparent 36%),
            radial-gradient(ellipse at 15% 70%, rgba(70, 68, 160, .10), transparent 30%),
            #05070c;
        }

        .tech-universe::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          opacity: .45;
          background-image:
            radial-gradient(1px 1px at 10% 20%, #c7ffff 98%, transparent),
            radial-gradient(1px 1px at 30% 70%, #8ca9c9 98%, transparent),
            radial-gradient(1px 1px at 70% 15%, #d5ffff 98%, transparent),
            radial-gradient(1px 1px at 90% 60%, #8ca9c9 98%, transparent),
            radial-gradient(1px 1px at 50% 90%, #c7ffff 98%, transparent);
          background-size: 190px 170px, 230px 220px, 260px 190px, 210px 250px, 280px 210px;
          pointer-events: none;
        }

        .tech-universe::after {
          content: "";
          position: absolute;
          top: 20%;
          left: 50%;
          width: 580px;
          height: 580px;
          border: 1px solid rgba(114,255,240,.035);
          border-radius: 50%;
          transform: translateX(-50%);
          box-shadow: 0 0 100px rgba(72, 220, 222, .035);
          pointer-events: none;
          z-index: -1;
        }

        .tech-heading {
          max-width: 850px;
          margin: 0 auto;
          text-align: center;
          position: relative;
          z-index: 2;
        }

        .tech-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 8px 14px;
          border: 1px solid rgba(114,255,240,.2);
          border-radius: 3px;
          color: var(--cyan);
          background: rgba(114,255,240,.045);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.5px;
        }

        .tech-eyebrow span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--cyan);
          box-shadow: 0 0 12px var(--cyan);
          animation: techPulse 2s infinite;
        }

        .tech-heading h2 {
          margin: 23px 0 13px;
          font-size: clamp(34px, 5vw, 61px);
          line-height: 1.08;
          font-weight: 800;
          letter-spacing: -2.5px;
        }

        .tech-heading h2 strong {
          font-weight: 800;
          background: linear-gradient(100deg, #83fff1, #8d9fff 55%, #bd9aff);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .tech-heading p {
          max-width: 590px;
          margin: auto;
          color: #8993a7;
          font-size: 14px;
          line-height: 1.8;
        }

        .tech-map {
          position: relative;
          max-width: 1160px;
          height: 710px;
          margin: 25px auto 0;
        }

        .tech-circuit {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: visible;
          pointer-events: none;
        }

        .circuit-base {
          fill: none;
          stroke: rgba(91, 219, 217, .30);
          stroke-width: 1.25;
        }

        .circuit-glow {
          fill: none;
          stroke: rgba(114, 255, 240, .8);
          stroke-width: 1.5;
          stroke-dasharray: 5 13;
          animation: circuitFlow 7s linear infinite;
          filter: drop-shadow(0 0 5px rgba(114,255,240,.75));
        }

        .circuit-dot {
          fill: #8ffff2;
          filter: drop-shadow(0 0 6px #72fff0);
        }

        .tech-core {
          position: absolute;
          top: 48%;
          left: 50%;
          z-index: 4;
          width: 180px;
          text-align: center;
          transform: translate(-50%, -50%);
        }

        .core-platform {
          position: relative;
          display: grid;
          place-items: center;
          width: 100px;
          height: 100px;
          margin: 0 auto 18px;
          transform: rotate(45deg) scale(.78);
          border: 1px solid rgba(114,255,240,.8);
          background: linear-gradient(145deg, #142e36, #071117);
          box-shadow:
            0 0 16px rgba(114,255,240,.55),
            0 0 65px rgba(114,255,240,.22),
            inset 0 0 20px rgba(114,255,240,.18);
          animation: coreFloat 4s ease-in-out infinite;
        }

        .core-platform::before,
        .core-platform::after {
          content: "";
          position: absolute;
          inset: 11px;
          border: 1px solid rgba(114,255,240,.55);
        }

        .core-platform::after {
          inset: -10px;
          border-color: rgba(114,255,240,.17);
          animation: coreRing 5s linear infinite;
        }

        .core-platform svg {
          transform: rotate(-45deg);
          color: #a1fff7;
          filter: drop-shadow(0 0 10px #72fff0);
        }

        .core-label {
          color: #f2ffff;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
          white-space: nowrap;
        }

        .core-caption {
          margin-top: 7px;
          color: #728d9a;
          font-size: 9px;
          letter-spacing: 2px;
        }

        .tech-node {
          position: absolute;
          z-index: 3;
          width: 250px;
        }

        .node-frontend {
          top: 1%;
          left: 4%;
        }

        .node-backend {
          top: 1%;
          right: 4%;
        }

        .node-database {
          top: 37%;
          right: 0;
        }

        .node-commerce {
          bottom: 0;
          right: 13%;
        }

        .node-deployment {
          bottom: 0;
          left: 13%;
        }

        .node-experience {
          top: 37%;
          left: 0;
        }

        .node-visual {
          position: relative;
          width: 78px;
          height: 78px;
          display: grid;
          place-items: center;
          margin: 0 auto 13px;
          border: 1px solid rgba(114,255,240,.38);
          background: linear-gradient(145deg, rgba(20,49,57,.95), rgba(7,13,22,.98));
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          filter: drop-shadow(0 0 12px rgba(114,255,240,.15));
        }

        .node-visual-glow {
          position: absolute;
          width: 45px;
          height: 45px;
          border-radius: 50%;
          background: rgba(114,255,240,.18);
          filter: blur(17px);
        }

        .node-icon {
          position: relative;
          color: #9afff5;
          filter: drop-shadow(0 0 8px rgba(114,255,240,.7));
        }

        .node-number {
          position: absolute;
          right: 10px;
          bottom: 12px;
          color: #6c969a;
          font-size: 8px;
        }

        .node-card {
          padding: 16px;
          border: 1px solid rgba(137, 172, 194, .17);
          border-radius: 5px;
          background: linear-gradient(145deg, rgba(18,26,38,.91), rgba(7,11,18,.94));
          box-shadow: 0 15px 45px rgba(0,0,0,.28), inset 0 1px rgba(255,255,255,.035);
          transition: border-color .3s, transform .3s, box-shadow .3s;
        }

        .node-card:hover {
          transform: translateY(-5px);
          border-color: rgba(114,255,240,.55);
          box-shadow: 0 15px 50px rgba(0,0,0,.4), 0 0 25px rgba(114,255,240,.08);
        }

        .node-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #83e9e2;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.8px;
        }

        .node-status {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #687f8b;
          font-size: 8px;
          letter-spacing: 1px;
        }

        .node-status span {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #68edc2;
          box-shadow: 0 0 7px #68edc2;
        }

        .node-card h3 {
          margin: 11px 0 6px;
          color: #e8f1fa;
          font-size: 14px;
          font-weight: 700;
        }

        .node-card p {
          margin: 0;
          color: #8491a3;
          font-size: 11px;
          line-height: 1.6;
        }

        .node-tech-list {
          display: flex;
          flex-wrap: wrap;
          gap: 5px;
          margin-top: 13px;
        }

        .node-tech-list span {
          padding: 5px 7px;
          border: 1px solid rgba(114,255,240,.12);
          border-radius: 2px;
          color: #a7c6d0;
          background: rgba(114,255,240,.045);
          font-size: 9px;
        }

        .tech-bottom {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          max-width: 1160px;
          margin: 0 auto;
          padding-top: 25px;
          border-top: 1px solid rgba(151,177,198,.12);
        }

        .tech-bottom-label {
          color: #65788c;
          font-size: 9px;
          letter-spacing: 2px;
          font-weight: 700;
        }

        .tech-bottom-links {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
        }

        .tech-bottom-links a {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #9ba8b9;
          font-size: 11px;
          text-decoration: none;
          transition: color .2s;
        }

        .tech-bottom-links a:hover {
          color: var(--cyan);
        }

        .tech-bottom-links svg {
          width: 14px;
          height: 14px;
        }

        .tech-bottom-note {
          color: #566477;
          font-size: 10px;
        }

        @keyframes circuitFlow {
          to { stroke-dashoffset: -180; }
        }

        @keyframes coreFloat {
          0%, 100% { transform: rotate(45deg) scale(.78) translateY(0); }
          50% { transform: rotate(45deg) scale(.78) translateY(-7px); }
        }

        @keyframes coreRing {
          to { transform: rotate(360deg); }
        }

        @keyframes techPulse {
          50% { opacity: .35; }
        }

        @media (max-width: 900px) {
          .tech-map {
            height: 790px;
            max-width: 740px;
          }

          .tech-node {
            width: 215px;
          }

          .node-frontend { left: 0; }
          .node-backend { right: 0; }
          .node-experience { left: 0; top: 39%; }
          .node-database { right: 0; top: 39%; }
          .node-deployment { left: 4%; bottom: 0; }
          .node-commerce { right: 4%; bottom: 0; }

          .tech-core {
            top: 48%;
          }

          .tech-bottom {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        @media (max-width: 600px) {
          .tech-universe {
            padding: 80px 17px 45px;
          }

          .tech-heading h2 {
            letter-spacing: -1.5px;
          }

          .tech-heading p {
            font-size: 13px;
          }

          .tech-map {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
            height: auto;
            margin-top: 45px;
            padding-top: 0;
          }

          .tech-circuit {
            display: none;
          }

          .tech-core {
            position: relative;
            top: auto;
            left: auto;
            grid-column: 1 / -1;
            order: -1;
            width: 100%;
            margin: 0 auto 18px;
            transform: none;
          }

          .core-platform {
            width: 75px;
            height: 75px;
            margin-bottom: 13px;
          }

          .tech-node {
            position: relative;
            inset: auto;
            width: 100%;
            min-width: 0;
          }

          .node-visual {
            width: 57px;
            height: 57px;
            margin-bottom: 8px;
          }

          .node-icon svg {
            width: 22px;
            height: 22px;
          }

          .node-card {
            padding: 11px;
          }

          .node-card-top {
            font-size: 8px;
            letter-spacing: 1px;
          }

          .node-status {
            font-size: 7px;
          }

          .node-card h3 {
            font-size: 12px;
          }

          .node-card p {
            font-size: 10px;
          }

          .node-tech-list span {
            padding: 4px 5px;
            font-size: 8px;
          }

          .node-number {
            right: 7px;
            bottom: 9px;
          }

          .tech-bottom {
            margin-top: 30px;
            gap: 16px;
          }

          .tech-bottom-links {
            gap: 14px;
          }

          .tech-bottom-note {
            line-height: 1.6;
          }
        }

        @media (max-width: 360px) {
          .tech-map {
            grid-template-columns: 1fr;
          }

          .tech-core {
            grid-column: 1;
          }

          .node-visual {
            margin-bottom: 10px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .tech-universe *,
          .tech-universe *::before,
          .tech-universe *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
          }
        }


        /* ===== ISOMETRIC NETWORK FINISH ===== */
        .tech-map { perspective: 1400px; }

        .tech-node { transform-style: preserve-3d; }

        .node-visual {
          transform: perspective(700px) rotateX(12deg) rotateY(-13deg) translateZ(12px);
          border: 1px solid rgba(135,255,246,.72);
          background: linear-gradient(145deg, rgba(37,86,96,.98), rgba(6,16,27,.99));
          box-shadow:
            8px 9px 0 rgba(8,27,36,.92),
            13px 15px 0 rgba(4,13,22,.72),
            0 0 28px rgba(114,255,240,.2),
            inset 0 0 18px rgba(114,255,240,.16);
          transition: transform .45s ease, filter .45s ease;
          animation: nodeHover 5s ease-in-out infinite;
        }

        .tech-node:nth-of-type(2) .node-visual { animation-delay: -.8s; }
        .tech-node:nth-of-type(3) .node-visual { animation-delay: -1.6s; }
        .tech-node:nth-of-type(4) .node-visual { animation-delay: -2.4s; }
        .tech-node:nth-of-type(5) .node-visual { animation-delay: -3.2s; }
        .tech-node:nth-of-type(6) .node-visual { animation-delay: -4s; }

        .node-visual::before {
          content: "";
          position: absolute;
          inset: 8px;
          border: 1px solid rgba(170,255,250,.28);
          clip-path: inherit;
          pointer-events: none;
        }

        .tech-node:hover .node-visual {
          animation-play-state: paused;
          transform: perspective(700px) rotateX(4deg) rotateY(-4deg) translateY(-8px) translateZ(22px) scale(1.06);
          filter: drop-shadow(0 0 17px rgba(114,255,240,.35));
        }

        .node-card {
          transform: perspective(1100px) rotateX(4deg) rotateY(-2deg) translateZ(5px);
          border-color: rgba(114,255,240,.24);
          background: linear-gradient(145deg, rgba(20,39,52,.97), rgba(5,10,18,.98));
          box-shadow:
            0 19px 38px rgba(0,0,0,.42),
            inset 0 1px rgba(255,255,255,.07),
            0 0 24px rgba(83,230,220,.055);
          transition: transform .35s ease, border-color .35s ease, box-shadow .35s ease;
        }

        .node-card:hover {
          transform: perspective(1100px) rotateX(0) rotateY(0) translateY(-7px) translateZ(15px);
          border-color: rgba(114,255,240,.65);
          box-shadow: 0 25px 48px rgba(0,0,0,.5), 0 0 30px rgba(114,255,240,.13);
        }

        .core-platform {
          width: 112px;
          height: 112px;
          border: 2px solid rgba(140,255,247,.95);
          background: linear-gradient(145deg, #205c65, #0b202b 58%, #102c40);
          box-shadow:
            0 0 20px rgba(114,255,240,.72),
            0 0 65px rgba(114,255,240,.3),
            12px 12px 0 rgba(5,23,31,.92),
            18px 18px 0 rgba(4,13,22,.72),
            inset 0 0 25px rgba(114,255,240,.3);
        }

        .core-platform::before { inset: 13px; border-color: rgba(164,255,248,.85); }
        .core-platform::after { inset: -18px; border: 1px dashed rgba(114,255,240,.48); }
        .tech-core { filter: drop-shadow(0 0 20px rgba(114,255,240,.18)); }

        .circuit-base { stroke: rgba(91,219,217,.38); stroke-width: 1.5; }
        .circuit-glow {
          stroke: #91fff5;
          stroke-width: 1.8;
          stroke-dasharray: 4 12;
          filter: drop-shadow(0 0 7px rgba(114,255,240,.9));
        }
        .circuit-dot { r: 3.5; }

        .node-connector-dot {
          position: absolute;
          left: 50%;
          top: 35px;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #a4fff8;
          box-shadow: 0 0 12px #72fff0, 0 0 24px rgba(114,255,240,.65);
          transform: translate(-50%, -50%);
          z-index: 4;
        }

        .tech-universe::after {
          width: 720px;
          height: 720px;
          border-color: rgba(114,255,240,.065);
          box-shadow: 0 0 120px rgba(72,220,222,.065), inset 0 0 110px rgba(72,220,222,.035);
        }

        @keyframes nodeHover {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 -5px; }
        }

        @media (max-width: 900px) {
          .node-visual { animation: none; }
        }

        @media (max-width: 600px) {
          .node-visual {
            transform: perspective(500px) rotateX(8deg) rotateY(-8deg);
            animation: none;
          }
          .node-card { transform: none; }
          .core-platform { width: 85px; height: 85px; }
          .node-connector-dot { display: none; }
        }

        @media (prefers-reduced-motion: reduce) {
          .node-visual { animation: none !important; }
        }

        /* ===== FINAL ISOMETRIC DEPTH & NETWORK POLISH ===== */
        .tech-map {
          perspective: 1600px;
          transform-style: preserve-3d;
        }

        .tech-circuit {
          z-index: 1;
          overflow: visible;
        }

        .circuit-base {
          stroke: rgba(105, 232, 225, .34);
          stroke-width: 1.7;
          stroke-linecap: square;
          stroke-linejoin: bevel;
        }

        .circuit-glow {
          stroke: #9afff4;
          stroke-width: 1.8;
          stroke-dasharray: 3 15;
          stroke-linecap: round;
          filter: drop-shadow(0 0 5px rgba(114,255,240,.95));
          animation: circuitFlow 5s linear infinite;
        }

        .circuit-dot {
          fill: #b5fff9;
          filter: drop-shadow(0 0 5px #72fff0) drop-shadow(0 0 12px rgba(114,255,240,.65));
        }

        .tech-node {
          z-index: 3;
          transform-style: preserve-3d;
        }

        .node-visual {
          transform: perspective(750px) rotateX(17deg) rotateY(-18deg) translateZ(18px);
          border: 1px solid rgba(151,255,248,.72);
          background:
            linear-gradient(145deg, rgba(47,105,113,.98), rgba(8,24,34,.98) 62%, rgba(4,12,22,.99));
          box-shadow:
            7px 8px 0 rgba(10,35,43,.95),
            12px 14px 0 rgba(4,14,24,.82),
            0 0 25px rgba(114,255,240,.22),
            inset 0 0 20px rgba(114,255,240,.19);
          animation: nodeHover 5.5s ease-in-out infinite;
          transition: transform .4s ease, box-shadow .4s ease;
        }

        .node-visual::before {
          inset: 8px;
          border: 1px solid rgba(180,255,250,.38);
        }

        .node-visual::after {
          content: "";
          position: absolute;
          inset: auto 12px -7px 12px;
          height: 7px;
          background: linear-gradient(90deg, rgba(6,24,32,.95), rgba(68,160,163,.8), rgba(6,24,32,.95));
          transform: skewX(-35deg);
          opacity: .9;
          pointer-events: none;
        }

        .tech-node:nth-of-type(2) .node-visual { animation-delay: -.8s; }
        .tech-node:nth-of-type(3) .node-visual { animation-delay: -1.6s; }
        .tech-node:nth-of-type(4) .node-visual { animation-delay: -2.4s; }
        .tech-node:nth-of-type(5) .node-visual { animation-delay: -3.2s; }
        .tech-node:nth-of-type(6) .node-visual { animation-delay: -4s; }

        .tech-node:hover .node-visual {
          animation-play-state: paused;
          transform: perspective(750px) rotateX(5deg) rotateY(-6deg) translateY(-9px) translateZ(28px) scale(1.06);
          box-shadow:
            9px 11px 0 rgba(10,35,43,.95),
            15px 18px 0 rgba(4,14,24,.82),
            0 0 38px rgba(114,255,240,.42),
            inset 0 0 22px rgba(114,255,240,.24);
        }

        .node-card {
          position: relative;
          overflow: hidden;
          transform: perspective(1200px) rotateX(5deg) rotateY(-3deg) translateZ(8px);
          border-color: rgba(114,255,240,.28);
          background:
            linear-gradient(145deg, rgba(19,42,54,.97), rgba(5,11,20,.985));
          box-shadow:
            0 20px 42px rgba(0,0,0,.46),
            5px 6px 0 rgba(4,14,23,.55),
            inset 0 1px rgba(255,255,255,.075),
            0 0 22px rgba(83,230,220,.06);
        }

        .node-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: -65%;
          width: 45%;
          height: 1px;
          background: linear-gradient(90deg, transparent, #a6fff8, transparent);
          box-shadow: 0 0 12px #72fff0;
          animation: cardScan 6s ease-in-out infinite;
          pointer-events: none;
        }

        .node-card:hover {
          transform: perspective(1200px) rotateX(0) rotateY(0) translateY(-7px) translateZ(18px);
          border-color: rgba(114,255,240,.72);
          box-shadow:
            0 26px 48px rgba(0,0,0,.52),
            0 0 30px rgba(114,255,240,.15),
            inset 0 1px rgba(255,255,255,.09);
        }

        .core-platform {
          width: 116px;
          height: 116px;
          border: 2px solid rgba(151,255,248,.96);
          background:
            linear-gradient(145deg, #276d72 0%, #12343e 48%, #081824 100%);
          box-shadow:
            0 0 22px rgba(114,255,240,.78),
            0 0 72px rgba(114,255,240,.34),
            10px 10px 0 rgba(5,26,35,.96),
            17px 17px 0 rgba(3,13,23,.78),
            inset 0 0 25px rgba(114,255,240,.32);
        }

        .core-platform::before {
          inset: 13px;
          border: 1px solid rgba(190,255,250,.82);
        }

        .core-platform::after {
          inset: -19px;
          border: 1px dashed rgba(114,255,240,.55);
        }

        .core-platform svg {
          width: 44px;
          height: 44px;
        }

        .tech-core {
          filter: drop-shadow(0 0 22px rgba(114,255,240,.2));
        }

        .node-connector-dot {
          z-index: 4;
          background: #b5fff9;
          box-shadow:
            0 0 9px #72fff0,
            0 0 20px rgba(114,255,240,.9),
            0 0 34px rgba(114,255,240,.45);
        }

        .tech-universe::after {
          width: 760px;
          height: 760px;
          border-color: rgba(114,255,240,.075);
          box-shadow:
            0 0 130px rgba(72,220,222,.075),
            inset 0 0 120px rgba(72,220,222,.045);
        }

        @keyframes cardScan {
          0%, 15% { left: -65%; opacity: 0; }
          30% { opacity: .8; }
          65%, 100% { left: 125%; opacity: 0; }
        }

        @keyframes nodeHover {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 -6px; }
        }

        @media (max-width: 900px) {
          .node-visual { animation: none; }
          .node-card { transform: none; }
        }

        @media (max-width: 600px) {
          .node-visual {
            transform: perspective(500px) rotateX(9deg) rotateY(-9deg);
            animation: none;
          }
          .node-card { transform: none; }
          .core-platform { width: 88px; height: 88px; }
          .node-connector-dot { display: none; }
          .node-visual::after { display: none; }
        }

        @media (prefers-reduced-motion: reduce) {
          .node-visual,
          .node-card::before {
            animation: none !important;
          }
        }
      `}</style>

      <div className="tech-heading">
        <div className="tech-eyebrow">
          <span />
          INSIDE MY DEVELOPMENT WORLD
        </div>

        <h2>
          How I Build <strong>Digital Experiences.</strong>
        </h2>

        <p>
          Every great website is powered by a connected system.
          Explore the technologies, tools and development layers
          that bring my digital projects to life.
        </p>
      </div>

      <div className="tech-map">
        <svg
          className="tech-circuit"
          viewBox="0 0 1160 710"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <g className="circuit-base">
            <path d="M580 340 L520 280 L430 280 L430 155 L175 155 L175 90" />
            <path d="M580 340 L640 280 L730 280 L730 155 L985 155 L985 90" />
            <path d="M580 340 L720 340 L820 340 L900 395 L1035 395" />
            <path d="M580 340 L650 410 L650 515 L760 515 L850 575 L970 575" />
            <path d="M580 340 L510 410 L510 515 L400 515 L310 575 L190 575" />
            <path d="M580 340 L440 340 L340 340 L260 395 L125 395" />
          </g>

          <g className="circuit-glow">
            <path d="M580 340 L520 280 L430 280 L430 155 L175 155 L175 90" />
            <path d="M580 340 L640 280 L730 280 L730 155 L985 155 L985 90" />
            <path d="M580 340 L720 340 L820 340 L900 395 L1035 395" />
            <path d="M580 340 L650 410 L650 515 L760 515 L850 575 L970 575" />
            <path d="M580 340 L510 410 L510 515 L400 515 L310 575 L190 575" />
            <path d="M580 340 L440 340 L340 340 L260 395 L125 395" />
          </g>

          {[
            [580, 190],
            [340, 190],
            [820, 190],
            [950, 340],
            [820, 590],
            [340, 590],
            [210, 340],
          ].map(([x, y], index) => (
            <circle
              key={index}
              className="circuit-dot"
              cx={x}
              cy={y}
              r="3"
            />
          ))}
        </svg>

        <div className="tech-core">
          <div className="core-platform">
            <Cpu size={40} strokeWidth={1.4} />
          </div>
          <div className="core-label">DEEPANSHU SONI</div>
          <div className="core-caption">DEVELOPER CORE / 2026</div>
        </div>

        {technologies.map((item) => (
          <TechnologyNode key={item.id} item={item} />
        ))}
      </div>

      <div className="tech-bottom">
        <div className="tech-bottom-label">
          <Layers size={13} style={{ display: "inline", marginRight: 7 }} />
          CONNECT WITH MY WORK
        </div>

        <div className="tech-bottom-links">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            <Code2 /> GitHub <ArrowUpRight />
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            <Globe /> LinkedIn <ArrowUpRight />
          </a>

          <a href="mailto:hello@deepanshusoni.in">
            <Terminal /> Email <ArrowUpRight />
          </a>
        </div>

        <div className="tech-bottom-note">
          DESIGNED & DEVELOPED WITH PRECISION.
        </div>
      </div>
    </section>
  );
}
