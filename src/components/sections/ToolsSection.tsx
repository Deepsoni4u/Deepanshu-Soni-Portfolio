"use client";

import React from "react";
import { motion } from "framer-motion";
import { TOOLS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/Reveal";
import { ToolBrandIcon } from "@/components/ui/BrandIcons";
import TiltCard from "@/components/ui/TiltCard";

export default function ToolsSection() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Tools I Use"
          title="Battle-Tested Stack for"
          highlight="Modern Web Craft"
          subtitle="From visual CMS flexibility to clean full-stack code, every tool in my daily workflow is chosen for reliability, speed, and polish."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {TOOLS.map((tool, index) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{
                  duration: 4.2 + index * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.35,
                }}
                className="h-full"
              >
                <TiltCard glowColor={tool.glow} className="p-5 text-center" maxTilt={10}>
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] shadow-inner transition-transform duration-300 group-hover:scale-110">
                    <ToolBrandIcon id={tool.id} className="h-8 w-8" />
                  </div>
                  <h3 className="font-[family-name:var(--font-jakarta)] text-base font-bold text-white">
                    {tool.name}
                  </h3>
                  <p
                    className="mt-1 font-mono text-[11px] font-medium uppercase tracking-wider"
                    style={{ color: tool.accent }}
                  >
                    {tool.subtitle}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-400">
                    {tool.description}
                  </p>
                </TiltCard>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
