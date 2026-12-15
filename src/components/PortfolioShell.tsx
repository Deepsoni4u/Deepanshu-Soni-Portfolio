
"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ToolsSection from "@/components/sections/ToolsSection";
import WorksSection from "@/components/sections/WorksSection";
import CertificatesSection from "@/components/sections/CertificatesSection";
import ServicesSection from "@/components/sections/ServicesSection";
import SmartProjectFinder from "@/components/sections/SmartProjectFinder";
import WhyWorkSection from "@/components/sections/WhyWorkSection";
import PricingSection from "@/components/sections/PricingSection";
import ReviewsFaqSection from "@/components/sections/ReviewsFaqSection";
import ContactSection from "@/components/sections/ContactSection";
import DeepAIAssistant from "@/components/assistant/DeepAIAssistant";
import PageViewTracker from "@/components/analytics/PageViewTracker";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function PortfolioShell() {
  const [selectedPlan, setSelectedPlan] = useState("Premium (₹14,999)");
  const [projectBrief, setProjectBrief] = useState("");

  const handleSelectPlan = (planName: string) => {
    setSelectedPlan(planName);
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-[#06070b] text-[#f4f6fb]">
      <PageViewTracker />
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <ScrollReveal><AboutSection /></ScrollReveal>
        <ScrollReveal delay={50}><ToolsSection /></ScrollReveal>
        <ScrollReveal delay={30}>
  <WorksSection />
</ScrollReveal>

        {/* Certificates Section */}
        <ScrollReveal delay={50}><CertificatesSection /></ScrollReveal>

        <ScrollReveal delay={30}><ServicesSection /></ScrollReveal>
        <ScrollReveal delay={40}>
          <SmartProjectFinder
            onRequestQuote={(plan, brief) => {
              setSelectedPlan(plan);
              setProjectBrief(brief);
              window.setTimeout(
                () =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" }),
                50
              );
            }}
          />
        </ScrollReveal>
        <ScrollReveal delay={30}><WhyWorkSection /></ScrollReveal>
        <ScrollReveal delay={40}><PricingSection onSelectPlan={handleSelectPlan} /></ScrollReveal>
        <ScrollReveal delay={30}><ReviewsFaqSection /></ScrollReveal>
        <ScrollReveal delay={30}>
          <ContactSection
            selectedPlan={selectedPlan}
            onPlanChange={setSelectedPlan}
            prefillMessage={projectBrief}
          />
        </ScrollReveal>
      </main>

      <Footer />
      <DeepAIAssistant />
    </div>
  );
}
