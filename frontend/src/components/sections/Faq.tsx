"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { Card } from "@/components/ui/card";

interface FaqItem {
  question: string;
  answer: string;
}

export default function Faq() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs: FaqItem[] = [
    {
      question: "Is the $1,000 Starter account really free?",
      answer:
        "Yes! The Starter challenge requires absolutely no credit cards, registration fees, or deposits. It operates on a simulated environment where you can practice real-time execution parameters and earn a simulated 85% profit split.",
    },
    {
      question: "How does the evaluation challenge work?",
      answer:
        "Once you select a paid challenge (e.g. Pro $25k or Elite $100k), you receive simulated credentials. Your goal is to reach a 10% simulated profit target while maintaining risk parameters. There are no time limits so you can trade at your own pace.",
    },
    {
      question: "What are the allowed payment and payout methods?",
      answer:
        "We support quick processing for cryptocurrency (USDT, BTC, ETH) and standard wire transfers. Once you pass your challenge and trade live capital simulations, payout requests are evaluated and processed within 24-48 hours.",
    },
    {
      question: "Are there consistency rules or trading limits?",
      answer:
        "To protect our capital pools, we employ simple risk metrics such as a 5% maximum daily loss limit and an overall 10% maximum trailing drawdown limit. There are no restrictions on trading styles, high-frequency executions, or indicators.",
    },
    {
      question: "Can I upgrade my account size later?",
      answer:
        "Yes, we have a clear scaling plan. If you consistently achieve target objectives in your active funded tier, your account limits can be scaled up to $1,000,000 upon review.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 relative overflow-hidden bg-surface-container-lowest/40 border-t border-white/5">
      {/* Background glow overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full mb-4">
            <HelpCircle className="w-4 h-4 text-primary" />
            <span className="font-label-caps text-xs text-primary font-bold tracking-wider uppercase">
              Frequently Asked Questions
            </span>
          </div>
          <h2 className="font-display-lg text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Got Questions? We Have Answers.
          </h2>
          <p className="text-on-surface-variant text-base max-w-2xl mx-auto leading-relaxed">
            Review detailed answers to standard client questions regarding challenges, payouts, scaling plans, and rule requirements.
          </p>
        </div>

        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <Card
                key={index}
                className={`border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "border-primary/30 bg-surface-container-high/40 shadow-lg"
                    : "border-white/5 bg-surface-glass hover:border-white/20"
                }`}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full p-6 text-left flex justify-between items-center gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="font-bold text-white text-base sm:text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-on-surface-variant shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[300px] border-t border-white/5 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                  }`}
                >
                  <p className="p-6 text-on-surface-variant text-sm sm:text-base leading-relaxed bg-white/1">
                    {faq.answer}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
