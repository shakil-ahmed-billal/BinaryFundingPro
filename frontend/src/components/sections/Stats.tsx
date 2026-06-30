import React from "react";
import { Percent, Banknote, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Stats() {
  const stats = [
    {
      icon: <Percent className="w-6 h-6 text-primary" />,
      badgeBg: "bg-primary/10 border-primary/20",
      title: "85% Profit Split",
      description: "Keep the lion's share of your earnings. We provide the capital, you bring the strategy.",
    },
    {
      icon: <Banknote className="w-6 h-6 text-secondary-fixed-dim" />,
      badgeBg: "bg-secondary-container/10 border-secondary-container/20",
      title: "$100k Funding Limit",
      description: "Scale your trading. Start free and work your way up to professional institutional accounts.",
    },
    {
      icon: <Zap className="w-6 h-6 text-tertiary-container" />,
      badgeBg: "bg-tertiary-container/10 border-tertiary-container/20",
      title: "94% Payout Rate",
      description: "Trade high-liquidity assets with the highest industry payout rates per winning options contract.",
    },
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-[1440px] mx-auto px-6 md:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, idx) => (
            <Card
              key={idx}
              className="group p-8 border border-white/5 bg-surface-glass backdrop-blur-xl rounded-2xl hover:border-primary/20 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 shadow-lg"
            >
              <CardContent className="p-0 flex flex-col gap-6">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${stat.badgeBg} transition-transform group-hover:scale-110 duration-300`}>
                  {stat.icon}
                </div>
                <div>
                  <h3 className="font-headline-lg text-xl font-bold text-white mb-3">
                    {stat.title}
                  </h3>
                  <p className="text-on-surface-variant text-sm leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
