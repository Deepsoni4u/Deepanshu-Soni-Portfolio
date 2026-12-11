"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight, Check, Clock3, CreditCard,
  Lightbulb, Package, Palette, Send, ShoppingBag, Truck, WandSparkles,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/Reveal";

type Props = { onRequestQuote: (plan: string, brief: string) => void };

const inputClass = "mt-2 w-full rounded-xl border border-white/10 bg-[#080b14] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10";
const labelClass = "text-xs font-semibold uppercase tracking-[.12em] text-slate-300";

export default function SmartProjectFinder({ onRequestQuote }: Props) {
  const [project, setProject] = useState("E-commerce Website");
  const [budget, setBudget] = useState("₹14,999 – ₹25,000");
  const [timeline, setTimeline] = useState("Within 1 week");
  const [products, setProducts] = useState("1–50 products");
  const [gateway, setGateway] = useState("Razorpay / UPI / Cards");
  const [shipping, setShipping] = useState("Shipping rates + order tracking");
  const [design, setDesign] = useState("Modern & premium");
  const [details, setDetails] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [savingLead, setSavingLead] = useState(false);
  const [leadError, setLeadError] = useState("");

  const submitProjectLead = async () => {
    setSavingLead(true); setLeadError("");
    try {
      const response = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ projectType: project, budget, timeline, brief, details: { products, gateway, shipping, design, additionalDetails: details, recommendation: recommendation.title, platform: recommendation.platform } }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not save your project enquiry.");
      onRequestQuote(project === "E-commerce Website" || project === "Online Store" ? "Professional (₹24,999)" : "Custom Web / Maintenance", brief);
    } catch (error) { setLeadError(error instanceof Error ? error.message : "Please try again."); }
    finally { setSavingLead(false); }
  };

  const recommendation = useMemo(() => {
    if (project === "E-commerce Website" || project === "Online Store") {
      return {
        title: "WordPress + WooCommerce Store",
        description: "A flexible online store with product management, secure checkout and an easy-to-manage dashboard.",
        features: ["Responsive storefront and product categories", "Cart, checkout and payment gateway setup", "Order management and stock controls", "Shipping configuration and basic SEO"],
        price: budget === "Under ₹8,000" ? "Custom scope required" : budget,
        platform: "WordPress + WooCommerce",
      };
    }
    if (project === "Business Website") return { title: "WordPress Business Website", description: "A professional website to present your services, build trust and generate enquiries.", features: ["Responsive pages and service sections", "Contact form and WhatsApp CTA", "Basic SEO and speed setup", "Easy content editing"], price: budget, platform: "WordPress + Elementor" };
    if (project === "Landing Page") return { title: "Conversion-Focused Landing Page", description: "A focused page for a campaign, product launch or lead-generation offer.", features: ["Clear headline and CTA structure", "Mobile-first responsive design", "Lead capture form", "Analytics-ready layout"], price: budget, platform: "WordPress / Custom UI" };
    if (project === "Portfolio Website") return { title: "Personal Portfolio Website", description: "A polished portfolio to showcase your work, skills and professional profile.", features: ["About, skills and project sections", "Responsive project gallery", "Contact and social links", "Basic SEO setup"], price: budget, platform: "WordPress / Custom UI" };
    return { title: "Custom Web Solution", description: "A tailored solution based on your workflow, features and integrations.", features: ["Requirement and feature planning", "Responsive interface", "Custom functionality", "Testing and launch support"], price: budget, platform: "Scope-dependent" };
  }, [project, budget]);

  const brief = `Project type: ${project}\nBudget: ${budget}\nTimeline requested: ${timeline}\nProducts: ${products}\nPayment gateway: ${gateway}\nShipping: ${shipping}\nDesign preference: ${design}\nAdditional details: ${details || "Not provided"}\nRecommended solution: ${recommendation.title} (${recommendation.platform}).`;

  return (
    <section id="project-finder" className="relative overflow-hidden py-20 sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/[0.08] blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Smart Project Finder" title="Find the Right Solution for" highlight="Your Project" subtitle="Answer a few quick questions and get a tailored website recommendation, suggested features and a clear next step." />

        <div className="grid items-start gap-7 lg:grid-cols-[1.05fr_.95fr]">
          <div className="glass-panel rounded-3xl p-5 sm:p-8">
            <div className="mb-7 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300"><WandSparkles className="h-5 w-5" /></span>
              <div><p className="font-semibold text-white">Project details</p><p className="text-xs text-slate-400">Takes about 1 minute</p></div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className={labelClass}>What do you want to build?
                <select className={inputClass} value={project} onChange={e => { setProject(e.target.value); setShowResult(false); }}>
                  {["E-commerce Website", "Online Store", "Business Website", "Portfolio Website", "Landing Page", "Custom Web Application"].map(v => <option key={v}>{v}</option>)}
                </select>
              </label>
              <label className={labelClass}>Estimated budget
                <select className={inputClass} value={budget} onChange={e => { setBudget(e.target.value); setShowResult(false); }}>
                  {["Under ₹8,000", "₹8,000 – ₹15,000", "₹14,999 – ₹25,000", "₹25,000+", "Need guidance"].map(v => <option key={v}>{v}</option>)}
                </select>
              </label>
              <label className={labelClass}>Preferred timeline
                <select className={inputClass} value={timeline} onChange={e => setTimeline(e.target.value)}>
                  {["Within 1 week", "Within 2 weeks", "Within 1 month", "Flexible"].map(v => <option key={v}>{v}</option>)}
                </select>
              </label>
              <label className={labelClass}>Design preference
                <select className={inputClass} value={design} onChange={e => setDesign(e.target.value)}>
                  {["Modern & premium", "Minimal & clean", "Bold & creative", "I have a reference website"].map(v => <option key={v}>{v}</option>)}
                </select>
              </label>
            </div>

            {(project === "E-commerce Website" || project === "Online Store") && <div className="mt-6 border-t border-white/10 pt-6">
              <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-white"><ShoppingBag className="h-4 w-4 text-purple-300" /> Store requirements</p>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={labelClass}>How many products?
                  <select className={inputClass} value={products} onChange={e => setProducts(e.target.value)}>{["1–50 products", "51–200 products", "200+ products", "Not decided yet"].map(v => <option key={v}>{v}</option>)}</select>
                </label>
                <label className={labelClass}>Payment gateway
                  <select className={inputClass} value={gateway} onChange={e => setGateway(e.target.value)}>{["Razorpay / UPI / Cards", "Cashfree", "PayU", "COD only", "Need recommendation"].map(v => <option key={v}>{v}</option>)}</select>
                </label>
                <label className={`${labelClass} sm:col-span-2`}>Shipping requirements
                  <select className={inputClass} value={shipping} onChange={e => setShipping(e.target.value)}>{["Shipping rates + order tracking", "Flat-rate shipping", "Local delivery only", "COD + shipping integration", "Need recommendation"].map(v => <option key={v}>{v}</option>)}</select>
                </label>
              </div>
            </div>}

            <label className={`${labelClass} mt-6 block`}>Anything else we should know? <span className="font-normal normal-case tracking-normal text-slate-500">(optional)</span>
              <textarea className={`${inputClass} min-h-28 resize-y`} value={details} onChange={e => setDetails(e.target.value)} placeholder="Tell us about your business, products, reference websites or special features..." />
            </label>
            <button type="button" onClick={() => setShowResult(true)} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-[0_0_28px_rgba(34,211,238,.2)] transition hover:brightness-110">
              Get My Recommendation <ArrowRight className="h-4 w-4" />
            </button>
            <p className="mt-3 text-center text-[11px] text-slate-500">Your answers are used to prepare the recommendation and are not sent until you submit an enquiry.</p>
          </div>

          <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:sticky lg:top-24">
            {!showResult ? <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-[2rem] border border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-300"><Lightbulb className="h-10 w-10" /><span className="absolute -right-2 -top-2 h-5 w-5 rounded-full border-4 border-[#0c101b] bg-purple-400" /></div>
              <h3 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-white">Your recommendation will appear here</h3>
              <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">Share a few details about your project. We’ll match them with a suitable platform, features and next steps.</p>
              <div className="mt-7 flex flex-wrap justify-center gap-2 text-xs text-slate-400"><span className="rounded-full border border-white/10 px-3 py-1.5">Platform match</span><span className="rounded-full border border-white/10 px-3 py-1.5">Feature checklist</span><span className="rounded-full border border-white/10 px-3 py-1.5">Project brief</span></div>
            </div> : <div>
              <div className="mb-6 flex items-center justify-between"><span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300"><Check className="h-3.5 w-3.5" /> Recommended solution</span><span className="text-[11px] text-slate-500">Based on your answers</span></div>
              <h3 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-white">{recommendation.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{recommendation.description}</p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[.03] p-4"><Package className="mb-2 h-4 w-4 text-cyan-300" /><p className="text-[10px] uppercase tracking-wider text-slate-500">Budget range</p><p className="mt-1 text-sm font-semibold text-white">{recommendation.price}</p></div>
                <div className="rounded-2xl border border-white/10 bg-white/[.03] p-4"><Clock3 className="mb-2 h-4 w-4 text-purple-300" /><p className="text-[10px] uppercase tracking-wider text-slate-500">Requested timeline</p><p className="mt-1 text-sm font-semibold text-white">{timeline}</p></div>
              </div>
              <div className="mt-5 rounded-2xl border border-cyan-400/15 bg-cyan-400/[.04] p-4"><p className="text-xs font-semibold uppercase tracking-wider text-cyan-200">Suggested platform</p><p className="mt-1 font-semibold text-white">{recommendation.platform}</p></div>
              <div className="mt-6"><p className="mb-3 text-sm font-semibold text-white">Suggested features</p><ul className="space-y-3">{recommendation.features.map(item => <li key={item} className="flex gap-2.5 text-sm text-slate-300"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />{item}</li>)}</ul></div>
              {(project === "E-commerce Website" || project === "Online Store") && <div className="mt-5 space-y-2 rounded-2xl border border-white/10 bg-white/[.025] p-4 text-xs text-slate-400"><p className="flex items-center gap-2"><CreditCard className="h-3.5 w-3.5 text-purple-300" /> {gateway}</p><p className="flex items-center gap-2"><Truck className="h-3.5 w-3.5 text-purple-300" /> {shipping}</p><p className="flex items-center gap-2"><Palette className="h-3.5 w-3.5 text-purple-300" /> {design} design · {products}</p></div>}
              <button type="button" onClick={submitProjectLead} disabled={savingLead} className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 px-5 py-3.5 text-sm font-bold text-slate-950 transition hover:brightness-110">{savingLead ? "Saving enquiry…" : "Send Project Enquiry"} <Send className="h-4 w-4" /></button>
              {leadError && <p role="alert" className="mt-3 text-xs text-rose-300">{leadError}</p>}
              <button type="button" onClick={() => setShowResult(false)} className="mt-3 w-full text-xs text-slate-400 transition hover:text-white">Edit my answers</button>
              <p className="mt-4 text-center text-[10px] leading-5 text-slate-500">Budget and delivery are indicative only. Final quote and timeline are confirmed after reviewing the complete scope, content and integrations.</p>
            </div>}
          </div>
        </div>
      </div>
    </section>
  );
}
