"use client";

import React from "react";
import { Check, ShieldCheck, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

interface ChallengeTier {
  id: string;
  name: string;
  badge: string;
  subTitle: string;
  fundingAmount: string;
  description: string;
  features: string[];
  price: string;
  period: string;
  isPopular: boolean;
  ctaText: string;
}

export default function Challenges() {
  const tiers: ChallengeTier[] = [
    {
      id: "starter",
      name: "Starter",
      badge: "The Launchpad",
      subTitle: "Funded Account",
      fundingAmount: "$1,000",
      description: "Test your skills with zero financial exposure. Perfect for beginners to step up their game.",
      features: [
        "No Challenge Fee Required",
        "85% Profit Split Simulation",
        "$0.00 Minimum Deposit",
        "23+ Global Markets Available",
        "24/7 Priority Support",
      ],
      price: "FREE",
      period: "No risk",
      isPopular: false,
      ctaText: "Start Free Now",
    },
    {
      id: "pro",
      name: "Pro",
      badge: "Professional Growth",
      subTitle: "Funded Account",
      fundingAmount: "$25,000",
      description: "Accelerate your career. Get access to substantial capital with standard trading objectives.",
      features: [
        "10% Simulated Profit Target",
        "No Time Limit Restrictions",
        "85% Real profit withdrawals",
        "Priority Payout Processing",
        "Advanced Analytics Dashboard",
        "Direct Manager Assistance",
      ],
      price: "$149.00",
      period: "One-time fee",
      isPopular: true,
      ctaText: "Start Challenge",
    },
    {
      id: "elite",
      name: "Elite",
      badge: "Institutional Grade",
      subTitle: "Funded Account",
      fundingAmount: "$100,000",
      description: "For professional elite traders. High scaling capability and white-glove conditions.",
      features: [
        "Scaling options up to $1,000,000",
        "Personal Account Manager",
        "Highest payout execution priority",
        "Exclusive Elite Discord Channel",
        "Custom trading conditions",
        "Direct payouts to crypto wallet",
      ],
      price: "$499.00",
      period: "One-time fee",
      isPopular: false,
      ctaText: "Start Challenge",
    },
  ];

  return (
    <section id="challenges" className="py-24 bg-surface-container-lowest/60 border-y border-white/5 relative overflow-hidden">
      {/* Background neon glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-secondary-container/10 border border-secondary-container/20 rounded-full mb-4">
            <ShieldCheck className="w-4 h-4 text-secondary-fixed-dim" />
            <span className="font-label-caps text-xs text-secondary-fixed-dim font-bold tracking-wider uppercase">
              Funding Opportunities
            </span>
          </div>
          <h2 className="font-display-lg text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Choose Your Challenge
          </h2>
          <p className="text-on-surface-variant text-base max-w-2xl mx-auto leading-relaxed">
            Select the account scale matching your proficiency. Climb from free starter options to elite-level capital allocations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-6">
          {tiers.map((tier) => (
            <Card
              key={tier.id}
              className={`relative flex flex-col justify-between border transition-all duration-300 ${
                tier.isPopular
                  ? "border-primary bg-surface-container-high/60 lg:scale-[1.03] shadow-2xl lg:z-10"
                  : "border-white/5 hover:border-white/20 bg-surface-glass"
              }`}
            >
              {tier.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-on-primary px-4 py-1 rounded-full text-xs font-black tracking-widest uppercase shadow-md">
                  Most Popular
                </div>
              )}

              <CardHeader className="pb-6">
                <span className={`font-label-caps text-xs uppercase tracking-wider font-extrabold block mb-2 ${
                  tier.isPopular ? "text-primary" : "text-on-surface-variant"
                }`}>
                  {tier.badge}
                </span>
                <CardTitle className="text-2xl font-black">{tier.name}</CardTitle>
                <CardDescription className="text-xs mt-1 min-h-[36px]">
                  {tier.description}
                </CardDescription>
                <div className="mt-6">
                  <span className="text-on-surface-variant text-sm font-semibold block">
                    {tier.subTitle}
                  </span>
                  <span className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight">
                    {tier.fundingAmount}
                  </span>
                </div>
              </CardHeader>

              <CardContent className="flex-grow">
                <ul className="space-y-3 pt-4 border-t border-white/5">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm">
                      <div className="w-5 h-5 rounded-full bg-secondary-container/10 border border-secondary-container/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 text-secondary-fixed-dim" />
                      </div>
                      <span className={tier.isPopular ? "text-on-surface" : "text-on-surface-variant"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="pt-6 border-t border-white/5 flex flex-col items-stretch gap-4">
                <div className="flex justify-between items-end">
                  <span className="text-xs text-on-surface-variant font-medium">Evaluation Fee</span>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-white font-mono">{tier.price}</span>
                    {tier.period && (
                      <span className="text-[10px] text-on-surface-variant block mt-0.5">
                        {tier.period}
                      </span>
                    )}
                  </div>
                </div>
                <Button
                  className={`w-full py-6 font-bold text-sm cursor-pointer rounded-xl transition-all duration-200 active:scale-95 ${
                    tier.isPopular
                      ? "bg-primary text-on-primary hover:brightness-110 primary-glow"
                      : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                  }`}
                >
                  {tier.ctaText}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
