"use client";

import React, { useState } from "react";
import { Coins, DollarSign, BarChart3, Gem, TrendingUp, TrendingDown, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface MarketAsset {
  symbol: string;
  name: string;
  payout: string;
  price: string;
  change: string;
  isPositive: boolean;
  sparkline: number[];
  status: "Open" | "Closed";
}

interface MarketCategory {
  id: string;
  label: string;
  icon: React.ReactNode;
  assets: MarketAsset[];
}

export default function MarketsTable() {
  const [activeTab, setActiveTab] = useState("crypto");

  const categories: MarketCategory[] = [
    {
      id: "crypto",
      label: "Cryptocurrencies",
      icon: <Coins className="w-4 h-4" />,
      assets: [
        {
          symbol: "BTC/USD",
          name: "Bitcoin / US Dollar",
          payout: "92%",
          price: "68,432.10",
          change: "+2.40%",
          isPositive: true,
          sparkline: [40, 50, 45, 60, 55, 70, 65, 80],
          status: "Open",
        },
        {
          symbol: "ETH/USD",
          name: "Ethereum / US Dollar",
          payout: "90%",
          price: "3,521.85",
          change: "+1.80%",
          isPositive: true,
          sparkline: [30, 35, 45, 40, 55, 50, 65, 75],
          status: "Open",
        },
        {
          symbol: "SOL/USD",
          name: "Solana / US Dollar",
          payout: "88%",
          price: "148.65",
          change: "-1.55%",
          isPositive: false,
          sparkline: [80, 75, 70, 78, 65, 60, 50, 45],
          status: "Open",
        },
        {
          symbol: "ADA/USD",
          name: "Cardano / US Dollar",
          payout: "85%",
          price: "0.4852",
          change: "+0.92%",
          isPositive: true,
          sparkline: [20, 25, 22, 28, 30, 28, 32, 40],
          status: "Open",
        },
      ],
    },
    {
      id: "forex",
      label: "Forex Pairs",
      icon: <DollarSign className="w-4 h-4" />,
      assets: [
        {
          symbol: "EUR/USD",
          name: "Euro / US Dollar",
          payout: "82%",
          price: "1.0842",
          change: "-0.12%",
          isPositive: false,
          sparkline: [60, 58, 62, 59, 57, 55, 54, 52],
          status: "Open",
        },
        {
          symbol: "GBP/USD",
          name: "British Pound / US Dollar",
          payout: "82%",
          price: "1.2645",
          change: "+0.05%",
          isPositive: true,
          sparkline: [40, 42, 41, 44, 43, 45, 44, 46],
          status: "Open",
        },
        {
          symbol: "USD/JPY",
          name: "US Dollar / Japanese Yen",
          payout: "80%",
          price: "157.82",
          change: "+0.45%",
          isPositive: true,
          sparkline: [20, 25, 30, 28, 35, 38, 42, 45],
          status: "Open",
        },
        {
          symbol: "AUD/USD",
          name: "Australian Dollar / US Dollar",
          payout: "78%",
          price: "0.6654",
          change: "-0.32%",
          isPositive: false,
          sparkline: [60, 55, 57, 50, 48, 52, 45, 40],
          status: "Open",
        },
      ],
    },
    {
      id: "indices",
      label: "Stock Indices",
      icon: <BarChart3 className="w-4 h-4" />,
      assets: [
        {
          symbol: "US30",
          name: "Dow Jones Industrial Average",
          payout: "94%",
          price: "39,122.40",
          change: "+0.65%",
          isPositive: true,
          sparkline: [30, 35, 32, 40, 38, 45, 42, 50],
          status: "Open",
        },
        {
          symbol: "SPX500",
          name: "S&P 500 Index",
          payout: "92%",
          price: "5,432.15",
          change: "+0.82%",
          isPositive: true,
          sparkline: [25, 30, 28, 35, 33, 42, 40, 48],
          status: "Open",
        },
        {
          symbol: "NAS100",
          name: "Nasdaq 100 Index",
          payout: "92%",
          price: "19,560.80",
          change: "+1.12%",
          isPositive: true,
          sparkline: [20, 28, 25, 38, 35, 45, 42, 55],
          status: "Open",
        },
        {
          symbol: "GER40",
          name: "DAX 40 Index",
          payout: "88%",
          price: "18,210.50",
          change: "-0.24%",
          isPositive: false,
          sparkline: [70, 68, 65, 67, 60, 62, 58, 55],
          status: "Open",
        },
      ],
    },
    {
      id: "commodities",
      label: "Commodities",
      icon: <Gem className="w-4 h-4" />,
      assets: [
        {
          symbol: "XAU/USD",
          name: "Gold / US Dollar",
          payout: "88%",
          price: "2,345.12",
          change: "+0.80%",
          isPositive: true,
          sparkline: [30, 38, 35, 42, 40, 48, 45, 52],
          status: "Open",
        },
        {
          symbol: "XAG/USD",
          name: "Silver / US Dollar",
          payout: "85%",
          price: "29.42",
          change: "+1.35%",
          isPositive: true,
          sparkline: [20, 28, 24, 32, 28, 38, 35, 45],
          status: "Open",
        },
        {
          symbol: "UKOIL",
          name: "Brent Crude Oil",
          payout: "82%",
          price: "85.24",
          change: "-1.10%",
          isPositive: false,
          sparkline: [70, 65, 68, 60, 58, 55, 50, 48],
          status: "Open",
        },
      ],
    },
  ];

  const currentCategory = categories.find((cat) => cat.id === activeTab) || categories[0];

  return (
    <section id="markets" className="py-24 bg-surface-container-lowest relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-12">
          {/* Header */}
          <div className="lg:col-span-6">
            <h2 className="font-display-lg text-3xl sm:text-4xl font-extrabold text-white mb-4">
              High-Yield Global Markets
            </h2>
            <p className="text-on-surface-variant text-base leading-relaxed">
              Trade over 23+ global assets with payout rates scaling up to 94%. Flawless high-frequency execution with deep institutional liquidity.
            </p>
          </div>

          {/* Interactive Navigation Tabs */}
          <div className="lg:col-span-6 flex flex-wrap gap-2 justify-start lg:justify-end">
            {categories.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all duration-200 cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-primary border-primary text-on-primary shadow-lg primary-glow"
                    : "bg-white/5 border-white/5 text-on-surface-variant hover:text-white hover:bg-white/10"
                }`}
              >
                {tab.icon}
                {tab.label.split(" ")[0]} {/* Shorten name for mobile responsiveness */}
              </button>
            ))}
          </div>
        </div>

        {/* Markets Table Display */}
        <Card className="border border-white/5 bg-surface-glass/40 backdrop-blur-2xl rounded-2xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-white/5 bg-white/2">
                  <th className="p-5 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Asset</th>
                  <th className="p-5 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Price</th>
                  <th className="p-5 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Change</th>
                  <th className="p-5 text-xs font-bold text-on-surface-variant uppercase tracking-wider">payout yield</th>
                  <th className="p-5 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Trend (24h)</th>
                  <th className="p-5 text-xs font-bold text-on-surface-variant uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {currentCategory.assets.map((asset, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-white/2 transition-colors group/row"
                  >
                    {/* Asset Name/Symbol */}
                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                          activeTab === "crypto"
                            ? "bg-primary/20 text-primary"
                            : activeTab === "forex"
                            ? "bg-secondary-container/20 text-secondary-fixed-dim"
                            : activeTab === "indices"
                            ? "bg-tertiary-container/20 text-tertiary-container"
                            : "bg-white/10 text-white"
                        }`}>
                          {asset.symbol.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-white text-sm">{asset.symbol}</div>
                          <div className="text-xs text-on-surface-variant">{asset.name}</div>
                        </div>
                      </div>
                    </td>

                    {/* Price */}
                    <td className="p-5 font-mono text-sm font-semibold text-white">
                      {asset.price}
                    </td>

                    {/* Change */}
                    <td className="p-5">
                      <span className={`inline-flex items-center gap-1 text-xs font-bold ${
                        asset.isPositive ? "text-secondary-fixed-dim" : "text-error"
                      }`}>
                        {asset.isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                        {asset.change}
                      </span>
                    </td>

                    {/* Payout */}
                    <td className="p-5">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-secondary-container/10 text-secondary-fixed-dim border border-secondary-container/20">
                        {asset.payout} Payout
                      </span>
                    </td>

                    {/* Sparkline Graphic */}
                    <td className="p-5">
                      <div className="w-24 h-8">
                        <svg className="w-full h-full" viewBox="0 0 100 30">
                          <path
                            d={`M ${asset.sparkline.map((val, i) => `${(i / (asset.sparkline.length - 1)) * 100} ${30 - val / 3}`).join(" L ")}`}
                            fill="none"
                            stroke={asset.isPositive ? "#00ffa3" : "#ffb4ab"}
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    </td>

                    {/* Trade Action Link */}
                    <td className="p-5 text-right">
                      <Button
                        size="sm"
                        className="bg-white/5 border border-white/10 text-white font-bold rounded-lg hover:bg-primary hover:border-primary hover:text-on-primary transition-all duration-200 flex items-center gap-1.5 ml-auto cursor-pointer"
                      >
                        Trade <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover/row:opacity-100 transition-opacity" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </section>
  );
}
