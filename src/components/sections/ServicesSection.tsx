"use client";

import React from "react";
import {
  Globe,
  ShoppingBag,
  Palette,
  Code2,
  ShieldCheck,
  Check,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/portfolio";
import { SectionHeading, StaggerGrid, StaggerItem } from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";

function ServiceIcon({ name }: { name: ServiceItem["iconName"] }) {
  switch (name) {
    case "wordpress":
      return <Globe className="h-5 w-5 text-cyan-400" />;
    case "woocommerce":
      return <ShoppingBag className="h-5 w-5 text-purple-400" />;
    case "elementor":
      return <Palette className="h-5 w-5 text-rose-400" />;
    case "code":
      return <Code2 className="h-5 w-5 text-sky-400" />;
    case "shield":
      return <ShieldCheck className="h-5 w-5 text-emerald-400" />;
  }
}

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-indigo-600/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="End-to-End Web Solutions"
          highlight="Built to Perform"
          subtitle="Whether you need a custom WordPress presence, a high-converting WooCommerce store, or long-term technical care, every service is delivered with measurable quality."
        />

        <StaggerGrid className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <StaggerItem key={service.number}>
              <TiltCard className="flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04]">
                      <ServiceIcon name={service.iconName} />
                    </div>
                    <span className="font-mono text-2xl font-bold text-white/15 transition-colors group-hover:text-cyan-400/50">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-white/10 pt-5">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-slate-300"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
