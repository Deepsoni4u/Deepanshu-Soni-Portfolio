"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";

interface ContactSectionProps {
  selectedPlan: string;
  onPlanChange: (plan: string) => void;
  prefillMessage?: string;
}

const PLAN_OPTIONS = [
  "Starter (₹7,999)",
  "Premium (₹14,999)",
  "Professional (₹24,999)",
  "Custom Web / Maintenance",
];

export default function ContactSection({
  selectedPlan,
  onPlanChange,
  prefillMessage = "",
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (prefillMessage) setMessage(prefillMessage);
  }, [prefillMessage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          plan: selectedPlan,
          message,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        setStatus("error");
        setFeedback(data.error || "Please check your details and try again.");
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Thanks for reaching out! Deepanshu will reply within 24 hours."
      );
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        "Unable to send right now. You can reach me directly at info@deepanshusoni.in."
      );
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[130px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let&apos;s Build Something"
          highlight="High-Converting"
          subtitle="Have a business website, WooCommerce store, or redesign in mind? Send your brief and receive a clear timeline and quote."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Panel */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="glass-panel flex h-full flex-col justify-between rounded-3xl p-7 sm:p-8">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Available for Freelance Projects
                  </span>

                  <h3 className="mt-5 font-[family-name:var(--font-jakarta)] text-2xl font-bold text-white">
                    Direct Contact Details
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    Prefer email or a quick call? Connect directly—typically
                    responding within a few hours during IST business days.
                  </p>

                  <div className="mt-8 space-y-4">
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan-400/40 hover:bg-white/[0.06]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300">
                        <Mail className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs text-slate-400">Business Email</p>
                        <p className="text-sm font-semibold text-white">
                          {CONTACT_INFO.email}
                        </p>
                        <p className="text-xs text-cyan-300/85">
                          {CONTACT_INFO.gmail}
                        </p>
                      </div>
                    </a>

                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan-400/40 hover:bg-white/[0.06]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
                        <Phone className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs text-slate-400">Phone / WhatsApp</p>
                        <p className="text-sm font-semibold text-white">
                          {CONTACT_INFO.phone}
                        </p>
                      </div>
                    </a>

                    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/20 text-purple-300">
                        <MapPin className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs text-slate-400">Location</p>
                        <p className="text-sm font-semibold text-white">
                          Meerut, {CONTACT_INFO.country}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-xs text-slate-400">
                  Typical kickoff: <span className="text-slate-200">Within 24–48 hours</span>{" "}
                  after finalizing scope &amp; assets.
                </div>
              </div>
            </Reveal>
          </div>

          {/* Interactive Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <form
                onSubmit={handleSubmit}
                className="glass-panel rounded-3xl p-7 sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/12 bg-[#070a13]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/12 bg-[#070a13]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full rounded-xl border border-white/12 bg-[#070a13]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-plan"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                    >
                      Interested Package
                    </label>
                    <select
                      id="contact-plan"
                      value={selectedPlan}
                      onChange={(e) => onPlanChange(e.target.value)}
                      className="w-full rounded-xl border border-white/12 bg-[#070a13]/80 px-4 py-3 text-sm text-white transition focus:border-cyan-400 focus:outline-none"
                    >
                      {PLAN_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-[#0b0e1a]">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your business, website goals, reference sites, or timeline..."
                    className="w-full resize-none rounded-xl border border-white/12 bg-[#070a13]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                {feedback && (
                  <div
                    role="status"
                    className={`mt-5 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                      status === "success"
                        ? "border-emerald-400/35 bg-emerald-400/10 text-emerald-200"
                        : "border-rose-400/35 bg-rose-400/10 text-rose-200"
                    }`}
                  >
                    {status === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    )}
                    <span>{feedback}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.35)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Project Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
