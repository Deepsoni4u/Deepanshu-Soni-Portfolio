
"use client";

import { motion } from "framer-motion";
import {
  Monitor,
  Smartphone,
  Code2,
  Server,
  Database,
  Cloud,
  Globe,
  ShieldCheck,
  Zap,
  Layers,
  GitBranch,
  Workflow,
  LockKeyhole,
  Braces,
  RefreshCw,
  Cpu,
  ArrowRight,
  Terminal,
  ShoppingCart,
  Palette,
  FileCode2,
} from "lucide-react";

const frontend = [
  "React.js", "Next.js", "HTML5", "CSS3",
  "JavaScript", "TypeScript", "Tailwind CSS", "Framer Motion",
];

const backend = [
  "PHP", "Node.js", "REST API", "Supabase",
  "Authentication", "Server Logic", "Validation", "MySQL",
];

const stack = [
  "WordPress", "WooCommerce", "Shopify", "Elementor",
  "PHP", "React", "Next.js", "JavaScript",
  "HTML5", "CSS3", "Bootstrap", "MySQL",
  "Supabase", "PostgreSQL", "GitHub", "Vercel",
];

const workflow = [
  { title: "User", desc: "Visits the website", icon: Smartphone },
  { title: "Frontend", desc: "Displays the interface", icon: Monitor },
  { title: "API", desc: "Transfers the request", icon: Workflow },
  { title: "Backend", desc: "Processes the logic", icon: Server },
  { title: "Database", desc: "Stores and retrieves data", icon: Database },
  { title: "Response", desc: "Shows the result", icon: RefreshCw },
];

function TechPill({ name }: { name: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.12, y: -4 }}
      className="whitespace-nowrap rounded-full border border-cyan-400/20 bg-[#10182b]/90 px-3 py-2 text-xs font-bold text-slate-200 shadow-[0_0_15px_rgba(34,211,238,0.06)] transition-colors hover:border-cyan-300/60 hover:text-cyan-200"
    >
      {name}
    </motion.div>
  );
}

function OrbitBadge({
  name,
  position,
}: {
  name: string;
  position: string;
}) {
  return (
    <div className={`orbit-position ${position}`}>
      <div className="orbit-counter">
        <TechPill name={name} />
      </div>
    </div>
  );
}

function OrbitSystem() {
  return (
    <div className="orbit-system">
      <div className="orbit-circle orbit-circle-outer">
        <OrbitBadge name="WordPress" position="top" />
        <OrbitBadge name="Shopify" position="right" />
        <OrbitBadge name="Bootstrap" position="bottom" />
        <OrbitBadge name="WooCommerce" position="left" />
      </div>

      <div className="orbit-circle orbit-circle-middle">
        <OrbitBadge name="PHP" position="top" />
        <OrbitBadge name="MySQL" position="right" />
        <OrbitBadge name="Next.js" position="bottom" />
        <OrbitBadge name="Elementor" position="left" />
      </div>

      <div className="orbit-circle orbit-circle-inner">
        <OrbitBadge name="React" position="top" />
        <OrbitBadge name="JavaScript" position="right" />
        <OrbitBadge name="CSS3" position="bottom" />
        <OrbitBadge name="HTML5" position="left" />
      </div>

      <motion.div
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="orbit-center"
      >
        <div className="orbit-center-glow" />
        <Code2 className="relative z-10 h-12 w-12 text-cyan-300 sm:h-16 sm:w-16" />
        <span className="relative z-10 mt-2 text-[10px] font-black tracking-[0.2em] text-white">
          DEEP SONI
        </span>
        <span className="relative z-10 mt-1 text-[8px] tracking-widest text-cyan-300">
          WEB DEVELOPER
        </span>
      </motion.div>
    </div>
  );
}

function SystemCard({
  title,
  subtitle,
  description,
  icon: Icon,
  items,
  color,
  side,
}: {
  title: string;
  subtitle: string;
  description: string;
  icon: typeof Monitor;
  items: string[];
  color: "cyan" | "purple";
  side: "left" | "right";
}) {
  const cyan = color === "cyan";

  return (
    <motion.div
      initial={{ opacity: 0, x: side === "left" ? -35 : 35 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className={`system-card ${
        cyan ? "system-card-cyan" : "system-card-purple"
      }`}
    >
      <div className="flex items-center gap-4">
        <div className={`system-icon ${cyan ? "text-cyan-300" : "text-purple-300"}`}>
          <Icon className="h-7 w-7" />
        </div>
        <div>
          <span className={`text-[10px] font-bold uppercase tracking-[0.2em] ${cyan ? "text-cyan-300" : "text-purple-300"}`}>
            {subtitle}
          </span>
          <h3 className="text-2xl font-extrabold text-white">{title}</h3>
        </div>
      </div>

      <p className="mt-5 text-sm leading-7 text-slate-400">
        {description}
      </p>

      <div className="mt-6 grid grid-cols-2 gap-2">
        {items.map((item, index) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06 }}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-3 py-3"
          >
            <span className={`h-2 w-2 shrink-0 rounded-full ${cyan ? "bg-cyan-300" : "bg-purple-300"} animate-pulse`} />
            <span className="text-xs font-semibold text-slate-300">{item}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default function TechOrbitSection() {
  return (
    <section
      id="technology"
      className="tech-section relative overflow-hidden bg-[#060713] py-24 sm:py-32"
    >
      <div className="tech-bg-glow tech-glow-one" />
      <div className="tech-bg-glow tech-glow-two" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* INTRO */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
            <Cpu className="h-4 w-4" />
            Behind The Technology
          </span>

          <h2 className="mt-6 text-3xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
            How A Website
            <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Actually Works
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Discover what happens behind every click. Explore how frontend,
            backend, APIs and databases work together to power a modern website.
          </p>
        </motion.div>

        {/* MAIN VISUAL */}
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr_1fr]">

          <SystemCard
            title="Frontend"
            subtitle="01 · Client Side"
            description="The visual layer of a website. Everything visitors see and interact with, from layouts and navigation to forms and animations."
            icon={Monitor}
            items={frontend}
            color="cyan"
            side="left"
          />

          <div className="relative flex min-h-[370px] items-center justify-center sm:min-h-[500px]">
            <div className="absolute h-64 w-64 rounded-full bg-blue-600/20 blur-[90px] sm:h-80 sm:w-80" />

            <OrbitSystem />

            <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] font-bold tracking-widest text-slate-400">
              <SparklesIcon />
              TECHNOLOGY UNIVERSE
            </div>
          </div>

          <SystemCard
            title="Backend"
            subtitle="02 · Server Side"
            description="The engine behind a website. It handles requests, authentication, business logic, data processing and communication with databases."
            icon={Server}
            items={backend}
            color="purple"
            side="right"
          />
        </div>

        {/* API DATA FLOW */}
        <div className="mt-24">
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              Live Data Communication
            </span>
            <h3 className="mt-3 text-2xl font-extrabold text-white sm:text-4xl">
              How Data Travels
            </h3>
            <p className="mt-3 text-sm text-slate-400">
              Follow a request from the visitor to the database and back.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0b1020]/80 p-5 sm:p-8">
            <div className="data-flow">
              {[
                { label: "User", sub: "Browser", icon: Smartphone },
                { label: "Frontend", sub: "React / Next.js", icon: Monitor },
                { label: "API", sub: "Request", icon: Workflow },
                { label: "Backend", sub: "Server", icon: Server },
                { label: "Database", sub: "Storage", icon: Database },
              ].map((item, index, array) => {
                const Icon = item.icon;
                return (
                  <div className="flow-unit" key={item.label}>
                    <motion.div
                      animate={{ y: [0, -5, 0], borderColor: ["rgba(255,255,255,.12)", "rgba(34,211,238,.65)", "rgba(255,255,255,.12)"] }}
                      transition={{
                        duration: 2.4,
                        repeat: Infinity,
                        delay: index * 0.35,
                      }}
                      className="flow-node"
                    >
                      <Icon className="h-7 w-7 text-cyan-300" />
                      <span className="mt-3 text-sm font-bold text-white">
                        {item.label}
                      </span>
                      <span className="mt-1 text-[10px] text-slate-500">
                        {item.sub}
                      </span>
                    </motion.div>

                    {index !== array.length - 1 && (
                      <div className="flow-connector">
                        <ArrowRight className="h-5 w-5 text-cyan-400" />
                        <span className="data-packet" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2">
                <span className="text-cyan-300">→</span> Request
              </span>
              <span className="rounded-full border border-purple-400/20 bg-purple-400/5 px-4 py-2">
                <span className="text-purple-300">←</span> Response
              </span>
              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2">
                <ShieldCheck className="mr-1 inline h-3 w-3 text-emerald-300" />
                Validation & Security
              </span>
            </div>
          </div>
        </div>

        {/* DATABASE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="database-panel mt-8"
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <motion.div
                animate={{ rotateY: [0, 180, 360] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10"
              >
                <Database className="h-8 w-8 text-emerald-300" />
              </motion.div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
                  03 · Data Layer
                </span>
                <h3 className="text-xl font-extrabold text-white sm:text-2xl">
                  Database & Storage
                </h3>
              </div>
            </div>

            <p className="max-w-xl text-sm leading-7 text-slate-400">
              User accounts, products, orders, contact enquiries and website
              content can be stored, retrieved and updated securely.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            {["MySQL", "PostgreSQL", "Supabase", "Cloud Storage"].map((item) => (
              <TechPill key={item} name={item} />
            ))}
          </div>
        </motion.div>

        {/* STEP BY STEP */}
        <div className="mb-10 mt-24 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-purple-300">
            The Complete Journey
          </span>
          <h3 className="mt-3 text-2xl font-extrabold text-white sm:text-4xl">
            From Click To Result
          </h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {workflow.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="workflow-card"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10">
                    <Icon className="h-6 w-6 text-cyan-300" />
                  </div>
                  <span className="text-2xl font-black text-white/10">
                    0{index + 1}
                  </span>
                </div>
                <h4 className="mt-5 text-lg font-bold text-white">
                  {step.title}
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* REAL EXAMPLE + DEPLOYMENT */}
        <div className="mt-20 grid gap-6 lg:grid-cols-2">
          <div className="example-panel">
            <div className="flex items-center gap-3">
              <ShoppingCart className="h-6 w-6 text-cyan-300" />
              <h3 className="text-xl font-bold text-white">
                Real-World Example
              </h3>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              A visitor submits a contact form on a business website. This is
              what happens behind the scenes:
            </p>

            <div className="mt-6 space-y-4">
              {[
                "Visitor enters their name, email and message.",
                "Frontend sends the form data to an API.",
                "Backend validates the submitted information.",
                "Database saves the contact enquiry.",
                "Frontend displays a success message.",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  className="flex items-start gap-3"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-400/15 text-xs font-bold text-cyan-300">
                    {index + 1}
                  </span>
                  <p className="pt-1 text-sm text-slate-300">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="deployment-panel">
            <div className="flex items-center gap-3">
              <Cloud className="h-6 w-6 text-purple-300" />
              <h3 className="text-xl font-bold text-white">
                From Code To Live Website
              </h3>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              After development, code is tested, version-controlled and
              deployed so visitors can access the live website.
            </p>

            <div className="mt-10 flex items-center justify-between gap-2">
              {[
                { label: "GitHub", icon: GitBranch },
                { label: "Vercel", icon: Zap },
                { label: "Live Site", icon: Globe },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex flex-1 items-center gap-2">
                    <motion.div
                      animate={{ boxShadow: ["0 0 0px #8b5cf6", "0 0 24px #8b5cf655", "0 0 0px #8b5cf6"] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                      className="flex min-w-0 flex-1 flex-col items-center rounded-xl border border-purple-400/20 bg-purple-400/5 p-3"
                    >
                      <Icon className="h-6 w-6 text-purple-300" />
                      <span className="mt-2 text-xs font-bold text-white">
                        {item.label}
                      </span>
                    </motion.div>
                    {index !== 2 && (
                      <ArrowRight className="h-4 w-4 shrink-0 text-purple-300" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ALL TECHNOLOGIES */}
        <div className="mt-24 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
            My Development Toolkit
          </span>
          <h3 className="mt-4 text-2xl font-extrabold text-white sm:text-4xl">
            Technologies I Work With
          </h3>
          <p className="mt-3 text-sm text-slate-400">
            A collection of tools used across different projects and solutions.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {stack.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.035 }}
              >
                <TechPill name={item} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* CLOSING */}
        <div className="mt-20 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
            <Braces className="h-7 w-7 text-cyan-300" />
          </div>
          <h3 className="mt-5 text-2xl font-black text-white">
            Design. Develop. Connect. Deliver.
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-400">
            Every layer has a purpose. Together, they create a complete,
            responsive and reliable digital experience.
          </p>
        </div>
      </div>

      <style jsx>{`
        .tech-bg-glow {
          position: absolute;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          filter: blur(120px);
          pointer-events: none;
          animation: glowPulse 7s ease-in-out infinite alternate;
        }

        .tech-glow-one {
          top: 15%;
          left: -180px;
          background: rgba(37, 99, 235, .17);
        }

        .tech-glow-two {
          top: 45%;
          right: -180px;
          background: rgba(147, 51, 234, .16);
          animation-delay: 2s;
        }

        .orbit-system {
          position: relative;
          width: min(100%, 450px);
          aspect-ratio: 1;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .orbit-circle {
          position: absolute;
          border: 1px dashed rgba(148, 163, 184, .45);
          border-radius: 50%;
          animation: orbitRotate linear infinite;
        }

        .orbit-circle-outer {
          width: 96%;
          height: 96%;
          animation-duration: 42s;
        }

        .orbit-circle-middle {
          width: 70%;
          height: 70%;
          border-color: rgba(167, 139, 250, .5);
          animation-duration: 30s;
          animation-direction: reverse;
        }

        .orbit-circle-inner {
          width: 44%;
          height: 44%;
          border-color: rgba(34, 211, 238, .55);
          animation-duration: 21s;
        }

        .orbit-position {
          position: absolute;
          width: max-content;
        }

        .orbit-position.top {
          top: 0;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .orbit-position.right {
          top: 50%;
          right: 0;
          transform: translate(50%, -50%);
        }

        .orbit-position.bottom {
          bottom: 0;
          left: 50%;
          transform: translate(-50%, 50%);
        }

        .orbit-position.left {
          top: 50%;
          left: 0;
          transform: translate(-50%, -50%);
        }

        .orbit-counter {
          animation: orbitRotate linear infinite reverse;
          animation-duration: inherit;
        }

        .orbit-circle-outer .orbit-counter {
          animation-duration: 42s;
        }

        .orbit-circle-middle .orbit-counter {
          animation-duration: 30s;
          animation-direction: normal;
        }

        .orbit-circle-inner .orbit-counter {
          animation-duration: 21s;
        }

        .orbit-center {
          position: relative;
          z-index: 2;
          display: flex;
          width: 130px;
          height: 130px;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(34, 211, 238, .45);
          border-radius: 50%;
          background: radial-gradient(circle, #173b65 0%, #11132d 72%);
          box-shadow: 0 0 45px rgba(59, 130, 246, .25);
        }

        .orbit-center-glow {
          position: absolute;
          inset: -12px;
          border: 1px solid rgba(167, 139, 250, .25);
          border-radius: 50%;
          animation: glowPulse 3s ease-in-out infinite alternate;
        }

        .system-card,
        .database-panel,
        .workflow-card,
        .example-panel,
        .deployment-panel {
          position: relative;
          overflow: hidden;
          border-radius: 24px;
          background: rgba(12, 17, 34, .83);
          backdrop-filter: blur(16px);
        }

        .system-card {
          padding: 26px;
          border: 1px solid rgba(255, 255, 255, .1);
        }

        .system-card-cyan {
          border-color: rgba(34, 211, 238, .25);
          box-shadow: inset 0 0 45px rgba(34, 211, 238, .035);
        }

        .system-card-purple {
          border-color: rgba(167, 139, 250, .25);
          box-shadow: inset 0 0 45px rgba(167, 139, 250, .035);
        }

        .system-icon {
          display: flex;
          width: 54px;
          height: 54px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          background: rgba(255, 255, 255, .05);
        }

        .database-panel,
        .example-panel,
        .deployment-panel {
          padding: 26px;
          border: 1px solid rgba(255, 255, 255, .1);
        }

        .database-panel {
          border-color: rgba(52, 211, 153, .2);
          background: linear-gradient(120deg, rgba(16, 185, 129, .07), rgba(8, 15, 30, .9));
        }

        .workflow-card {
          padding: 23px;
          border: 1px solid rgba(255, 255, 255, .1);
          background: linear-gradient(145deg, rgba(17, 24, 44, .9), rgba(8, 12, 25, .95));
          transition: border-color .3s, box-shadow .3s;
        }

        .workflow-card:hover {
          border-color: rgba(34, 211, 238, .45);
          box-shadow: 0 0 25px rgba(34, 211, 238, .08);
        }

        .example-panel {
          border-color: rgba(34, 211, 238, .2);
          background: linear-gradient(140deg, rgba(34, 211, 238, .06), rgba(10, 15, 30, .95));
        }

        .deployment-panel {
          border-color: rgba(167, 139, 250, .2);
          background: linear-gradient(140deg, rgba(139, 92, 246, .07), rgba(10, 15, 30, .95));
        }

        .data-flow {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .flow-unit {
          display: flex;
          min-width: 0;
          flex: 1;
          align-items: center;
          gap: 10px;
        }

        .flow-node {
          display: flex;
          min-width: 0;
          min-height: 130px;
          flex: 1;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255, 255, 255, .12);
          border-radius: 17px;
          background: rgba(255, 255, 255, .035);
          padding: 12px 6px;
          text-align: center;
        }

        .flow-connector {
          position: relative;
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
        }

        .data-packet {
          position: absolute;
          top: -7px;
          left: 0;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #22d3ee;
          box-shadow: 0 0 12px #22d3ee;
          animation: packetMove 1.5s linear infinite;
        }

        @keyframes packetMove {
          from { transform: translateX(0); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          to { transform: translateX(25px); opacity: 0; }
        }

        @keyframes orbitRotate {
          to { transform: rotate(360deg); }
        }

        @keyframes glowPulse {
          from { opacity: .4; transform: scale(.96); }
          to { opacity: 1; transform: scale(1.05); }
        }

        @media (max-width: 700px) {
          .orbit-system {
            width: min(100%, 350px);
          }

          .orbit-center {
            width: 105px;
            height: 105px;
          }

          .data-flow {
            flex-direction: column;
            gap: 10px;
          }

          .flow-unit {
            width: 100%;
            flex-direction: column;
          }

          .flow-node {
            width: 100%;
            min-height: 95px;
          }

          .flow-connector {
            transform: rotate(90deg);
            height: 25px;
          }

          .data-packet {
            animation-duration: 1.5s;
          }
        }

        @media (max-width: 380px) {
          .system-card {
            padding: 18px;
          }

          .orbit-system {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .orbit-circle,
          .orbit-counter,
          .tech-bg-glow,
          .orbit-center-glow,
          .data-packet {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}

function SparklesIcon() {
  return <Zap className="h-3.5 w-3.5 text-cyan-300" />;
}
