
"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import DeveloperTerminalSection from "@/components/sections/DeveloperTerminalSection";
import CodeShowcaseSection from "@/components/sections/CodeShowcaseSection";
import AboutSection from "@/components/sections/AboutSection";
import ToolsSection from "@/components/sections/ToolsSection";
import InteractiveSkillsSection from "@/components/sections/InteractiveSkillsSection";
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
import ShootingStarsBackground from "@/components/ui/ShootingStarsBackground";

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
    <div className="liquid-glass-theme relative isolate flex min-h-screen flex-col bg-[#06070b] text-[#f4f6fb]">
      <ShootingStarsBackground />
      <PageViewTracker />
      <div className="relative z-10">
        <Navbar />
      </div>

      <main className="relative z-10 flex-1">
        <HeroSection />
        <DeveloperTerminalSection />
        <CodeShowcaseSection />
        <AboutSection />
        <ToolsSection />
        <InteractiveSkillsSection />
        <WorksSection />

        {/* Certificates Section */}
        <CertificatesSection />

        <ServicesSection />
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
        <WhyWorkSection />
        <PricingSection onSelectPlan={handleSelectPlan} />
        <ReviewsFaqSection />
        <ContactSection
          selectedPlan={selectedPlan}
          onPlanChange={setSelectedPlan}
          prefillMessage={projectBrief}
        />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
      <div className="relative z-20">
        <DeepAIAssistant />
      </div>
    </div>
  );
}
