"use client";

import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Cta() {
  return (
    <section className="py-24 relative overflow-hidden bg-surface-container-lowest">
      {/* Background neon glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-primary/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-8 relative z-10">
        <div className="relative glass-card border border-primary/20 bg-surface-container-high/40 p-12 md:p-16 rounded-3xl overflow-hidden shadow-2xl flex flex-col items-center text-center max-w-5xl mx-auto">
          {/* Decorative grid pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(173,198,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span className="font-label-caps text-xs text-primary font-bold tracking-wider uppercase">
              Immediate Access
            </span>
          </div>

          <h2 className="font-display-lg text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight tracking-tight">
            Ready to Prove Your Skills and
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary-container">
              Get Funded?
            </span>
          </h2>

          <p className="text-on-surface-variant text-base sm:text-lg max-w-2xl mb-10 leading-relaxed">
            Get started today with our completely free $1,000 Starter account or take a major step forward with our high-capital evaluations. Keep up to 85% of your simulated trading profits.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center items-center">
            <Button className="w-full sm:w-auto px-8 h-14 bg-primary text-on-primary font-bold rounded-xl primary-glow hover:brightness-110 active:scale-95 transition-all duration-200 cursor-pointer text-base flex items-center justify-center gap-2">
              Claim Free Account <ArrowRight className="w-4 h-4" />
            </Button>
            <Button variant="outline" className="w-full sm:w-auto px-8 h-14 border-white/10 text-white font-bold rounded-xl hover:bg-white/5 active:scale-95 transition-all duration-200 cursor-pointer text-base">
              Explore Challenges
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
