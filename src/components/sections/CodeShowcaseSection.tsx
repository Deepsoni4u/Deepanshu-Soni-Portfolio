"use client";

import React, { useMemo, useState } from "react";
import { Check, Copy, Code2 } from "lucide-react";

type Tab = { name: string; language: string; code: string };

const tabs: Tab[] = [
  {
    name: "PortfolioCard.tsx",
    language: "tsx",
    code: `import { motion } from "framer-motion";\n\ntype Project = {\n  title: string;\n  description: string;\n  href: string;\n};\n\nexport function PortfolioCard({ project }: { project: Project }) {\n  return (\n    <motion.a\n      href={project.href}\n      whileHover={{ y: -6, scale: 1.01 }}\n      transition={{ type: "spring", stiffness: 260 }}\n      className="project-card glass-surface"\n    >\n      <h3>{project.title}</h3>\n      <p>{project.description}</p>\n    </motion.a>\n  );\n}`
  },
  {
    name: "api.php",
    language: "php",
    code: `<?php\n\nfunction get_portfolio_projects() {\n    $projects = get_posts([\n        'post_type'      => 'project',\n        'posts_per_page' => 6,\n        'post_status'    => 'publish',\n    ]);\n\n    return rest_ensure_response($projects);\n}`
  },
  {
    name: "globals.css",
    language: "css",
    code: `.glass-surface {\n  background: rgba(15, 22, 38, 0.58);\n  border: 1px solid rgba(148, 190, 255, 0.16);\n  backdrop-filter: blur(18px);\n  -webkit-backdrop-filter: blur(18px);\n  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.24);\n}\n\n.glass-surface:hover {\n  border-color: rgba(72, 210, 255, 0.42);\n}`
  }
];

export default function CodeShowcaseSection() {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const current = tabs[active];
  const lineNumbers = useMemo(() => current.code.split("\n").map((_, i) => i + 1), [current]);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="code-showcase" className="code-showcase-section relative z-10 mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
      <div className="mx-auto mb-9 max-w-2xl text-center">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/5 px-3 py-1 text-xs font-medium tracking-widest text-cyan-200">
          <Code2 size={14} /> CODE SHOWCASE
        </span>
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">A peek inside my <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">code</span></h2>
        <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">A few examples of how I build polished, responsive and maintainable web experiences.</p>
      </div>

      <div className="code-showcase-window overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-950/80 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2" aria-label="Code window controls">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="text-xs text-slate-400">deepanshu-soni / snippets</div>
          <button type="button" onClick={copyCode} className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-200" aria-label="Copy current code">
            {copied ? <Check size={14} /> : <Copy size={14} />}{copied ? "Copied" : "Copy code"}
          </button>
        </div>

        <div className="flex gap-1 overflow-x-auto border-b border-white/10 bg-slate-900/65 px-3 pt-2" role="tablist" aria-label="Code examples">
          {tabs.map((tab, index) => (
            <button key={tab.name} type="button" role="tab" aria-selected={active === index} onClick={() => { setActive(index); setCopied(false); }} className={`whitespace-nowrap rounded-t-lg border border-b-0 px-3 py-2 text-xs transition ${active === index ? "border-white/10 bg-slate-950 text-cyan-200" : "border-transparent text-slate-400 hover:text-white"}`}>
              {tab.name}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto bg-[#070b14] px-3 py-5 sm:px-5" role="tabpanel" aria-label={`${current.name} source code`}>
          <pre className="min-w-max text-[12px] leading-6 sm:text-[13px]"><code>{current.code.split("\n").map((line, index) => (
            <span key={`${active}-${index}`} className="code-showcase-line"><span className="code-showcase-line-number">{lineNumbers[index]}</span><span>{line || " "}</span>{"\n"}</span>
          ))}</code></pre>
        </div>
        <div className="flex items-center justify-between border-t border-white/10 bg-slate-950/80 px-4 py-2 text-[11px] text-slate-500 sm:px-5">
          <span>{current.language.toUpperCase()}</span><span>{lineNumbers.length} lines</span>
        </div>
      </div>
    </section>
  );
}
