"use client";

import React from "react";
import { Layers, Zap, Smartphone, LifeBuoy } from "lucide-react";
import { WHY_WORK_PILLARS, type WhyItem } from "@/data/portfolio";
import { SectionHeading, StaggerGrid, StaggerItem } from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";

function PillarIcon({ name }: { name: WhyItem["iconName"] }) {
  switch (name) {
    case "layers":
      return <Layers className="h-5 w-5 text-cyan-400" />;
    case "zap":
      return <Zap className="h-5 w-5 text-amber-400" />;
    case "smartphone":
      return <Smartphone className="h-5 w-5 text-indigo-400" />;
    case "lifeBuoy":
      return <LifeBuoy className="h-5 w-5 text-emerald-400" />;
  }
}

export default function WhyWorkSection() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Work With Me"
          title="Engineering Discipline Meets"
          highlight="Conversion Design"
          subtitle="Four core commitments behind every website I launch—so your site looks sharp, ranks higher, and stays dependable long after go-live."
        />

        <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_WORK_PILLARS.map((pillar) => (
            <StaggerItem key={pillar.title}>
              <TiltCard className="p-6" maxTilt={7}>
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04]">
                    <PillarIcon name={pillar.iconName} />
                  </div>
                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-300">
                    {pillar.metric}
                  </span>
                </div>

                <h3 className="mt-5 font-[family-name:var(--font-jakarta)] text-lg font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {pillar.description}
                </p>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
