"use client";

import React from "react";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { PRICING_TIERS } from "@/data/portfolio";
import { SectionHeading, StaggerGrid, StaggerItem } from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export default function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section id="plans" className="relative py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[140px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pricing Packages"
          title="Transparent Plans for"
          highlight="Every Growth Stage"
          subtitle="Fixed project pricing with zero hidden surprises. Choose a package that fits your launch goals or reach out for a custom scope."
        />

        <StaggerGrid className="grid items-stretch gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <StaggerItem key={tier.id}>
              <TiltCard
                highlighted={Boolean(tier.popular)}
                glowColor={
                  tier.popular
                    ? "rgba(34, 211, 238, 0.28)"
                    : "rgba(99, 102, 241, 0.2)"
                }
                className="flex flex-col justify-between p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-white">
                      {tier.name}
                    </h3>
                    {tier.popular && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.45)]">
                        <Sparkles className="h-3 w-3" />
                        Best Seller
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {tier.tagline}
                  </p>

                  <div className="mt-6 flex items-baseline gap-2 border-b border-white/10 pb-6">
                    <span className="font-[family-name:var(--font-jakarta)] text-4xl font-extrabold tracking-tight text-white">
                      {tier.price}
                    </span>
                    <span className="text-sm text-slate-400">{tier.period}</span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-slate-200"
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            tier.popular
                              ? "bg-cyan-400/20 text-cyan-300"
                              : "bg-white/10 text-emerald-400"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(`${tier.name} (${tier.price})`)}
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition-all duration-300 ${
                    tier.popular
                      ? "bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.4)] hover:brightness-110"
                      : "border border-white/15 bg-white/[0.05] text-white hover:border-cyan-400/45 hover:bg-white/[0.1]"
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
