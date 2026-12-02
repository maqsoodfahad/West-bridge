"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { DataOpportunitySection } from "@/components/sections/DataOpportunitySection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { PrivacySection } from "@/components/sections/PrivacySection";
import { WhoQualifiesSection } from "@/components/sections/WhoQualifiesSection";
import { WhyWestbridgeSection } from "@/components/sections/WhyWestbridgeSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { EligibilityFormSection } from "@/components/sections/EligibilityFormSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export function HomePageClient() {
  const [selectedSector, setSelectedSector] = useState<string>("");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="relative flex min-h-screen flex-col"
    >
      <Navbar />
      <main id="main" className="flex-1">
        <HeroSection />
        <DataOpportunitySection />
        <HowItWorksSection />
        <PrivacySection />
        <WhoQualifiesSection onSelectSector={setSelectedSector} />
        <WhyWestbridgeSection />
        <FaqSection />
        <EligibilityFormSection
          selectedSector={selectedSector}
          onSectorChange={setSelectedSector}
        />
        <FinalCtaSection />
      </main>
      <Footer />
    </motion.div>
  );
}
