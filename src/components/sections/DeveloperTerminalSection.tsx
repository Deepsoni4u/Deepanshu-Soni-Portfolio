"use client";

import React, { useState } from "react";

const commands = [
  {
    command: "whoami",
    output: ["Deepanshu Soni", "WordPress Developer · Full-Stack Web Creator"],
  },
  {
    command: "cat skills.json",
    output: [
      '{ "frontend": ["HTML", "CSS", "JavaScript", "React", "Next.js"],',
      '  "backend": ["PHP", "Node.js", "MySQL", "Supabase"],',
      '  "cms": ["WordPress", "WooCommerce", "Shopify"] }',
    ],
  },
  {
    command: "ls projects/",
    output: [
      "daily-visitor-counter/   ds-upi-payment-verifier/",
      "ecommerce-websites/     business-websites/",
      "custom-wordpress-solutions/",
    ],
  },
  {
    command: "npm run build",
    output: [
      "✓ Creating an optimized production build...",
      "✓ Compiled successfully",
      "Ready to turn ideas into digital experiences.",
    ],
  },
];

export default function DeveloperTerminalSection() {
  const [activeCommand, setActiveCommand] = useState(0);
  const active = commands[activeCommand];

  return (
    <section id="developer-terminal" className="developer-terminal-section relative z-10 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-9 text-center">
          <span className="terminal-eyebrow">A LITTLE LOOK UNDER THE HOOD</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Developer <span className="terminal-gradient-text">Terminal</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            A quick interactive snapshot of who I am, what I build, and the tools I use.
          </p>
        </div>

        <div className="terminal-window">
          <div className="terminal-titlebar">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="terminal-dot terminal-dot-red" />
              <span className="terminal-dot terminal-dot-yellow" />
              <span className="terminal-dot terminal-dot-green" />
            </div>
            <span className="terminal-title">deepanshu — zsh — 80×24</span>
            <span className="terminal-titlebar-mark">⌘</span>
          </div>

          <div className="terminal-body">
            <div className="terminal-welcome">
              <span className="terminal-muted">Last login: today on portfolio.local</span>
              <p className="mt-3"><span className="terminal-prompt">deepanshu@portfolio</span><span className="terminal-muted">:~$</span> <span className="terminal-command">./welcome.sh</span></p>
              <pre className="terminal-ascii" aria-label="Welcome message">{`  ____                   _                         
 |  _ \  ___  ___ _ __  | |__   __ _ _ __  ___| |__  
 | | | |/ _ \/ _ \ '_ \ | '_ \ / _ | '_ \/ __| '_ \ 
 | |_| |  __/  __/ |_) || | | | (_| | | | \__ \ | | |
 |____/ \___|\___| .__/ |_| |_|\__,_|_| |_|___/_| |_|
                  |_|`}</pre>
              <p className="terminal-muted mt-2">Welcome to my corner of the internet.</p>
            </div>

            <div className="terminal-command-area" aria-live="polite">
              <p className="mb-3 text-xs uppercase tracking-[0.18em] text-slate-500">Try a command</p>
              <div className="terminal-command-list">
                {commands.map((item, index) => (
                  <button
                    key={item.command}
                    type="button"
                    className={`terminal-command-chip ${activeCommand === index ? "is-active" : ""}`}
                    onClick={() => setActiveCommand(index)}
                    aria-pressed={activeCommand === index}
                  >
                    {item.command}
                  </button>
                ))}
              </div>
              <div className="terminal-output-panel">
                <p className="mb-3"><span className="terminal-prompt">deepanshu@portfolio</span><span className="terminal-muted">:~$</span> <span className="terminal-command">{active.command}</span></p>
                {active.output.map((line, index) => (
                  <p className="terminal-output-line" key={`${active.command}-${index}`}>{line}</p>
                ))}
                <p className="mt-3"><span className="terminal-prompt">deepanshu@portfolio</span><span className="terminal-muted">:~$</span> <span className="terminal-cursor" /></p>
              </div>
            </div>
          </div>
          <div className="terminal-footer"><span><i /> SYSTEM ONLINE</span><span>BUILT WITH CURIOSITY &amp; COFFEE</span></div>
        </div>
      </div>
    </section>
  );
}
