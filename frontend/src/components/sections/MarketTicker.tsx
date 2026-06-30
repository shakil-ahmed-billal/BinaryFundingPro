"use client";

import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface TickerItem {
  symbol: string;
  price: string;
  change: string;
  isPositive: boolean;
}

export default function MarketTicker() {
  const tickerItems: TickerItem[] = [
    { symbol: "BTC/USD", price: "68,432.10", change: "+2.4%", isPositive: true },
    { symbol: "ETH/USD", price: "3,521.85", change: "+1.8%", isPositive: true },
    { symbol: "EUR/USD", price: "1.0842", change: "-0.12%", isPositive: false },
    { symbol: "GBP/USD", price: "1.2645", change: "+0.05%", isPositive: true },
    { symbol: "XAU/USD", price: "2,345.12", change: "+0.8%", isPositive: true },
    { symbol: "SOL/USD", price: "148.65", change: "-1.55%", isPositive: false },
  ];

  // Duplicate list to make scrolling loop seamless
  const duplicatedItems = [...tickerItems, ...tickerItems, ...tickerItems];

  return (
    <div className="w-full bg-surface-container-lowest border-b border-white/5 overflow-hidden py-3">
      <div className="flex w-max ticker-scroll whitespace-nowrap">
        <div className="flex gap-16 px-6 items-center">
          {duplicatedItems.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 select-none">
              <span className="font-label-caps text-xs text-white/60 tracking-wider font-bold">
                {item.symbol}
              </span>
              <span className="font-mono text-sm text-white font-medium">
                {item.price}
              </span>
              <span
                className={`flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
                  item.isPositive
                    ? "bg-secondary-container/10 text-secondary-fixed-dim"
                    : "bg-destructive/10 text-error"
                }`}
              >
                {item.isPositive ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                {item.change}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
