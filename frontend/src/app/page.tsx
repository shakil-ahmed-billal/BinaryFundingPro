"use client";

import React from "react";
import Navbar from "@/components/layout/Navbar";
import MarketTicker from "@/components/sections/MarketTicker";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Challenges from "@/components/sections/Challenges";
import HowItWorks from "@/components/sections/HowItWorks";
import MarketsTable from "@/components/sections/MarketsTable";
import Faq from "@/components/sections/Faq";
import Cta from "@/components/sections/Cta";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="selection:bg-primary-container selection:text-white bg-surface-container-lowest text-on-surface min-h-screen flex flex-col">
      {/* Navigation */}
      <Navbar />

      {/* Market Ticker (Spacer for fixed navigation bar) */}
      <div className="mt-20">
        <MarketTicker />
      </div>

      {/* Main Sections Stack */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        {/* Statistics and Features */}
        <Stats />

        {/* Challenge Pricing Grid */}
        <Challenges />

        {/* Step Progression Timeline */}
        <HowItWorks />

        {/* Interactive Asset Dashboard Table */}
        <MarketsTable />

        {/* FAQ Accordions */}
        <Faq />

        {/* Call to Action Banner */}
        <Cta />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
