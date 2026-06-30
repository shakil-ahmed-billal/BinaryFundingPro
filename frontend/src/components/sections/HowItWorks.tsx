"use client";

import React from "react";
import { UserCheck, Target, Award, ArrowRight } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      step: 1,
      icon: <UserCheck className="w-6 h-6 text-primary" />,
      glowColor: "bg-primary/20",
      title: "Choose Your Path",
      description: "Select from our $1,000 Free Starter account or opt for higher-tier paid challenges scaling up to $100,000.",
    },
    {
      step: 2,
      icon: <Target className="w-6 h-6 text-secondary-fixed-dim" />,
      glowColor: "bg-secondary-container/20",
      title: "Hit the Target",
      description: "Trade your preferred assets on our platform. Maintain risk management metrics and reach the simulated profit target.",
    },
    {
      step: 3,
      icon: <Award className="w-6 h-6 text-white" />,
      glowColor: "bg-white/20",
      title: "Unlock Funding",
      description: "Graduate to a live funded account allocation and keep a massive 85% profit split. Receive rapid digital payouts.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      {/* Background neon accent */}
      <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-display-lg text-3xl sm:text-4xl font-extrabold text-white mb-4">
            The Path to Live Capital
          </h2>
          <p className="text-on-surface-variant text-base max-w-2xl mx-auto leading-relaxed">
            Our structured evaluations are built around trading freedom, risk parameters, and rapid payout schedules.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="absolute top-1/2 left-[12%] right-[12%] h-0.5 bg-white/5 -translate-y-1/2 hidden lg:block pointer-events-none">
            <div className="w-[60%] h-full bg-gradient-to-r from-primary via-secondary-container to-white/5"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
            {steps.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                {/* Step Circle with Icon */}
                <div className="w-20 h-20 bg-surface-container-high border border-white/10 rounded-full flex items-center justify-center mb-8 relative transition-transform duration-300 group-hover:scale-105">
                  <div className={`absolute inset-0 rounded-full ${item.glowColor} blur-xl opacity-80 group-hover:opacity-100 transition-opacity`}></div>
                  <div className="relative z-10 bg-surface-container-high w-full h-full rounded-full flex items-center justify-center border border-white/5">
                    {item.icon}
                  </div>
                  {/* Floating Step Number */}
                  <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-primary text-on-primary text-[10px] font-black flex items-center justify-center border border-surface-container-high">
                    {item.step}
                  </span>
                </div>

                <h3 className="font-headline-lg text-xl font-bold text-white mb-3 flex items-center gap-2">
                  {item.title}
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed max-w-sm px-4">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
