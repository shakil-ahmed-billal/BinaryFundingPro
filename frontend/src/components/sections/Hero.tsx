"use client";

import React from "react";
import { ArrowRight, TrendingUp, DollarSign, Sparkles, CheckCircle2, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <header className="relative pt-32 pb-24 md:py-32 overflow-hidden">
      {/* Background Neon Gradients */}
      <div className="absolute top-10 left-10 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-secondary-container/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.015)_1.5px,transparent_1.5px)] bg-[size:32px_32px] pointer-events-none"></div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full mb-6 animate-pulse">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="font-label-caps text-xs text-primary font-bold tracking-wider uppercase">
              The Prop Trading Revolution
            </span>
          </div>

          <h1 className="font-display-lg text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-6 bg-gradient-to-br from-white via-white to-white/50 bg-clip-text text-transparent">
            Pass the Challenge.
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary-container">
              Trade Our Capital.
            </span>
          </h1>

          <p className="text-on-surface-variant font-body-md text-base sm:text-lg max-w-2xl mb-10 leading-relaxed">
            Binary Funded is the #1 binary options prop firm. Get a{" "}
            <span className="text-white font-bold">$1,000 funded account completely FREE</span>. Choose paid challenges up to $100,000 and keep 85% of all profits. No deposits, no credit card required.
          </p>

          <div className="flex flex-wrap gap-4 w-full sm:w-auto">
            <Button className="w-full sm:w-auto px-8 h-14 bg-primary text-on-primary font-bold rounded-xl primary-glow hover:brightness-110 active:scale-95 transition-all duration-200 cursor-pointer text-base">
              Claim Free Account
            </Button>
            <Button variant="outline" className="w-full sm:w-auto px-8 h-14 border-white/10 text-white font-bold rounded-xl hover:bg-white/5 active:scale-95 transition-all duration-200 cursor-pointer text-base">
              Try $10,000 Demo
            </Button>
          </div>

          {/* Social Proof */}
          <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-8 border-t border-white/5 w-full">
            <div className="flex -space-x-3">
              <img
                className="w-10 h-10 rounded-full border-2 border-surface-container-lowest object-cover"
                alt="Trader Portrait 1"
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80"
              />
              <img
                className="w-10 h-10 rounded-full border-2 border-surface-container-lowest object-cover"
                alt="Trader Portrait 2"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80"
              />
              <img
                className="w-10 h-10 rounded-full border-2 border-surface-container-lowest object-cover"
                alt="Trader Portrait 3"
                src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=100&h=100&q=80"
              />
            </div>
            <div className="text-on-surface-variant text-sm">
              Join <span className="text-white font-extrabold">12,400+</span> traders already funded with{" "}
              <span className="text-secondary-fixed-dim font-bold">Titan Options</span>
            </div>
          </div>
        </div>

        {/* Right Content - Trading Terminal Mockup */}
        <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[480px]">
            {/* Glow backing */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-secondary-container/10 rounded-2xl blur-2xl pointer-events-none"></div>

            {/* Glowing terminal wrapper */}
            <div className="relative glass-card p-4 rounded-2xl border border-white/10 shadow-2xl overflow-hidden bg-surface-container-low/40 backdrop-blur-2xl">
              {/* Header of Mock Terminal */}
              <div className="flex justify-between items-center pb-3 border-b border-white/5 mb-4">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="flex items-center gap-2 px-2.5 py-0.5 rounded bg-white/5 border border-white/5">
                  <span className="w-1.5 h-1.5 bg-secondary-fixed-dim rounded-full animate-ping"></span>
                  <span className="text-[10px] text-white/60 tracking-wider font-semibold font-mono">LIVE CHART</span>
                </div>
              </div>

              {/* Chart Graphic Area */}
              <div className="w-full aspect-[4/3] rounded-xl bg-surface-container-lowest/80 border border-white/5 relative p-4 overflow-hidden flex flex-col justify-between">
                <div className="flex justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-on-surface-variant font-bold">BTC/USD (1m)</span>
                    <span className="text-lg font-mono text-white font-black">$68,432.10</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-secondary-fixed-dim font-bold">+2.4%</span>
                    <span className="block text-[8px] text-on-surface-variant">Payout: 92%</span>
                  </div>
                </div>

                {/* SVG Trading Wave Chart */}
                <div className="w-full h-2/3 absolute bottom-4 left-0 right-0 px-1">
                  <svg className="w-full h-full" viewBox="0 0 400 150" fill="none" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#00ffa3" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#00ffa3" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    {/* Grid lines */}
                    <line x1="0" y1="30" x2="400" y2="30" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                    <line x1="0" y1="70" x2="400" y2="70" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                    <line x1="0" y1="110" x2="400" y2="110" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

                    {/* Gradient Area under curve */}
                    <path
                      d="M 0 140 Q 50 110 100 120 T 200 60 T 300 80 T 400 20 L 400 150 L 0 150 Z"
                      fill="url(#chart-glow)"
                    />
                    {/* The line itself */}
                    <path
                      d="M 0 140 Q 50 110 100 120 T 200 60 T 300 80 T 400 20"
                      stroke="#00ffa3"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Blinking point at the end */}
                    <circle cx="400" cy="20" r="4" fill="#00ffa3" />
                    <circle cx="400" cy="20" r="8" fill="#00ffa3" className="animate-ping" opacity="0.5" />
                  </svg>
                </div>
              </div>

              {/* Floating interactive-looking widget */}
              <div className="z-200 absolute -bottom-6 -left-6 glass-card p-5 rounded-2xl border border-secondary-container/20 success-glow flex items-center gap-3.5 bg-surface-container-high/90 animate-bounce duration-[4000ms] overflow-visible">
                <div className="w-10 h-10 rounded-xl bg-secondary-container/20 flex items-center justify-center text-secondary-fixed-dim">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-base font-black text-white">$12,450.00</div>
                  <div className="text-[9px] font-bold text-secondary-fixed-dim uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-secondary-fixed-dim" /> Last Payout Sent
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
