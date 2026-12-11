"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ToolsSection from "@/components/sections/ToolsSection";
import WorksSection from "@/components/sections/WorksSection";
import ServicesSection from "@/components/sections/ServicesSection";
import WhyWorkSection from "@/components/sections/WhyWorkSection";
import PricingSection from "@/components/sections/PricingSection";
import ReviewsFaqSection from "@/components/sections/ReviewsFaqSection";
import ContactSection from "@/components/sections/ContactSection";
import DeepAIAssistant from "@/components/assistant/DeepAIAssistant";

export default function PortfolioShell() {
  const [selectedPlan, setSelectedPlan] = useState("Premium (₹14,999)");

  const handleSelectPlan = (planName: string) => {
    setSelectedPlan(planName);
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-[#06070b] text-[#f4f6fb]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ToolsSection />
        <WorksSection />
        <ServicesSection />
        <WhyWorkSection />
        <PricingSection onSelectPlan={handleSelectPlan} />
        <ReviewsFaqSection />
        <ContactSection
          selectedPlan={selectedPlan}
          onPlanChange={setSelectedPlan}
        />
      </main>
      <Footer />
      <DeepAIAssistant />
    </div>
  );
}
