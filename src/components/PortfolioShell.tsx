"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import DeferredSection from "@/components/performance/DeferredSection";
import DeferredDeepAIAssistant from "@/components/assistant/DeferredDeepAIAssistant";
import PageViewTracker from "@/components/analytics/PageViewTracker";
import ShootingStarsBackground from "@/components/ui/ShootingStarsBackground";

// Keep below-the-fold section code in separate chunks. These imports are
// resolved only when DeferredSection mounts the corresponding component.
const DeveloperTerminalSection = dynamic(
  () => import("@/components/sections/DeveloperTerminalSection"),
  { loading: () => null },
);
const CodeShowcaseSection = dynamic(
  () => import("@/components/sections/CodeShowcaseSection"),
  { loading: () => null },
);
const AboutSection = dynamic(
  () => import("@/components/sections/AboutSection"),
  { loading: () => null },
);
const ToolsSection = dynamic(
  () => import("@/components/sections/ToolsSection"),
  { loading: () => null },
);
const LinkedInPresenceSection = dynamic(
  () => import("@/components/sections/LinkedInPresenceSection"),
  { loading: () => null },
);
const WorksSection = dynamic(
  () => import("@/components/sections/WorksSection"),
  { loading: () => null },
);
const CertificatesSection = dynamic(
  () => import("@/components/sections/CertificatesSection"),
  { loading: () => null },
);
const ServicesSection = dynamic(
  () => import("@/components/sections/ServicesSection"),
  { loading: () => null },
);
const SmartProjectFinder = dynamic(
  () => import("@/components/sections/SmartProjectFinder"),
  { loading: () => null },
);
const WhyWorkSection = dynamic(
  () => import("@/components/sections/WhyWorkSection"),
  { loading: () => null },
);
const PricingSection = dynamic(
  () => import("@/components/sections/PricingSection"),
  { loading: () => null },
);
const ReviewsFaqSection = dynamic(
  () => import("@/components/sections/ReviewsFaqSection"),
  { loading: () => null },
);
const ContactSection = dynamic(
  () => import("@/components/sections/ContactSection"),
  { loading: () => null },
);

export default function PortfolioShell() {
  const [selectedPlan, setSelectedPlan] = useState("Premium (₹14,999)");
  const [projectBrief, setProjectBrief] = useState("");

  const handleSelectPlan = (planName: string) => {
    setSelectedPlan(planName);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleRequestQuote = (plan: string, brief: string) => {
    setSelectedPlan(plan);
    setProjectBrief(brief);
    window.setTimeout(
      () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }),
      50,
    );
  };

  return (
    <div className="liquid-glass-theme relative isolate flex min-h-screen flex-col bg-[#06070b] text-[#f4f6fb]">
      <ShootingStarsBackground />
      <PageViewTracker />
      <div className="relative z-10">
        <Navbar />
      </div>

      <main className="relative z-10 flex-1">
        {/* Keep the hero eager for the fastest useful first paint. */}
        <HeroSection />

        <DeferredSection minHeight={460} rootMargin="500px 0px">
          <DeveloperTerminalSection />
        </DeferredSection>
        <DeferredSection id="code-showcase" minHeight={560}>
          <CodeShowcaseSection />
        </DeferredSection>
        <DeferredSection id="about" minHeight={620}>
          <AboutSection />
        </DeferredSection>
        <DeferredSection minHeight={460}>
          <ToolsSection />
        </DeferredSection>
        <DeferredSection id="linkedin" minHeight={820}>
          <LinkedInPresenceSection />
        </DeferredSection>
        <DeferredSection id="works" minHeight={760}>
          <WorksSection />
        </DeferredSection>
        <DeferredSection id="certificates" minHeight={480}>
          <CertificatesSection />
        </DeferredSection>
        <DeferredSection id="services" minHeight={560}>
          <ServicesSection />
        </DeferredSection>
        <DeferredSection id="project-finder" minHeight={680}>
          <SmartProjectFinder onRequestQuote={handleRequestQuote} />
        </DeferredSection>
        <DeferredSection minHeight={480}>
          <WhyWorkSection />
        </DeferredSection>
        <DeferredSection id="plans" minHeight={680}>
          <PricingSection onSelectPlan={handleSelectPlan} />
        </DeferredSection>
        <DeferredSection minHeight={620}>
          <ReviewsFaqSection />
        </DeferredSection>
        <DeferredSection id="contact" minHeight={640}>
          <ContactSection
            selectedPlan={selectedPlan}
            onPlanChange={setSelectedPlan}
            prefillMessage={projectBrief}
          />
        </DeferredSection>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
      <div className="relative z-20">
        <DeferredDeepAIAssistant />
      </div>
    </div>
  );
}
