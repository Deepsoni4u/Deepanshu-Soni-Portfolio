
  return (
    <div className="liquid-glass-theme relative isolate flex min-h-screen flex-col bg-[#06070b] text-[#f4f6fb]">
      <ShootingStarsBackground />
      <PageViewTracker />
      <div className="relative z-10">
        <Navbar />
      </div>

      <main className="relative z-10 flex-1">
        <HeroSection />
        <AboutSection />
        <ToolsSection />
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
