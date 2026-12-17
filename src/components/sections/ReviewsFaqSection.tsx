"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Quote, Star } from "lucide-react";
import { CLIENT_REVIEWS, FAQS } from "@/data/portfolio";
import { Reveal, SectionHeading, StaggerGrid, StaggerItem } from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";

export default function ReviewsFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Client Reviews */}
        <div className="mb-12 flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl text-center md:text-left">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-widest text-cyan-300">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                Client Reviews
              </span>
              <h2 className="mt-4 font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Trusted by Founders &amp;{" "}
                <span className="bg-gradient-to-r from-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                  Growing Teams
                </span>
              </h2>
            </Reveal>
          </div>

          {/* 4.7/5 Rating Summary Badge */}
          <Reveal delay={0.1}>
            <div className="flex items-center gap-4 rounded-2xl border border-amber-400/25 bg-amber-400/[0.06] px-5 py-3.5 backdrop-blur-md">
              <div>
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mt-1 text-xs text-slate-300">
                  Average Client Satisfaction
                </p>
              </div>
              <div className="border-l border-white/10 pl-4">
                <span className="font-[family-name:var(--font-jakarta)] text-2xl font-extrabold text-white">
                  4.7
                </span>
                <span className="text-sm text-slate-400">/5</span>
              </div>
            </div>
          </Reveal>
        </div>

        <StaggerGrid className="grid gap-6 md:grid-cols-3">
          {CLIENT_REVIEWS.map((review) => (
            <StaggerItem key={review.name}>
              <TiltCard className="flex flex-col justify-between p-6" maxTilt={6}>
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-4 w-4 ${
                            idx < Math.floor(review.rating)
                              ? "fill-amber-400 text-amber-400"
                              : "fill-amber-400/40 text-amber-400"
                          }`}
                        />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-cyan-400/40" />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400/25 to-indigo-500/30 font-[family-name:var(--font-jakarta)] text-xs font-bold text-cyan-200 ring-1 ring-cyan-400/30">
                    {review.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{review.name}</p>
                    <p className="text-xs text-slate-400">
                      {review.role} · {review.projectType}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* Interactive FAQ Accordion */}
        <div className="mt-24">
          <SectionHeading
            eyebrow="FAQs"
            title="Common Questions"
            highlight="Answered Clearly"
            subtitle="Everything you need to know about turnaround times, WooCommerce capabilities, SEO performance, and ongoing support."
          />

          <div className="mx-auto max-w-3xl space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <Reveal key={faq.question} delay={idx * 0.04}>
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d111f]/75 backdrop-blur-xl transition-colors hover:border-cyan-400/30">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-[family-name:var(--font-jakarta)] text-base font-semibold text-white">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-cyan-400 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-white/8 px-6 pt-3 pb-5 text-sm leading-relaxed text-slate-300">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
