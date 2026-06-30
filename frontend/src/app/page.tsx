"use client";

import React from "react";

export default function Home() {
  return (
    <div className="selection:bg-primary-container selection:text-white">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl border-b border-white/5 bg-surface-glass shadow-sm">
        <div className="max-w-7xl mx-auto px-container-margin flex justify-between items-center h-20">
          <div className="flex items-center gap-12">
            <a className="font-headline-lg text-headline-lg font-black tracking-tighter text-primary" href="#">
              TITAN OPTIONS
            </a>
            <div className="hidden md:flex gap-8">
              <a className="text-primary font-bold border-b-2 border-primary pb-1 font-body-md text-body-md" href="#">
                Markets
              </a>
              <a className="text-on-surface-variant hover:text-on-surface transition-all duration-300 font-body-md text-body-md" href="#">
                Challenges
              </a>
              <a className="text-on-surface-variant hover:text-on-surface transition-all duration-300 font-body-md text-body-md" href="#">
                Payouts
              </a>
              <a className="text-on-surface-variant hover:text-on-surface transition-all duration-300 font-body-md text-body-md" href="#">
                Leaderboard
              </a>
              <a className="text-on-surface-variant hover:text-on-surface transition-all duration-300 font-body-md text-body-md" href="#">
                Academy
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-on-surface-variant hover:text-on-surface px-4 py-2 font-body-md text-body-md transition-all active:scale-95 duration-200">
              Login
            </button>
            <button className="bg-primary text-on-primary font-bold px-6 py-2.5 rounded-lg primary-glow active:scale-95 transition-all duration-200 font-body-md text-body-md cursor-pointer">
              Start Trading
            </button>
          </div>
        </div>
      </nav>

      {/* Market Ticker */}
      <div className="mt-20 w-full bg-surface-container-lowest border-b border-white/5 overflow-hidden py-3">
        <div className="flex ticker-scroll whitespace-nowrap">
          {/* Ticker Items (duplicated for loop) */}
          <div className="flex gap-12 px-6 items-center">
            <div className="flex items-center gap-3">
              <span className="font-label-caps text-label-caps text-on-surface">BTC/USD</span>
              <span className="font-data-sm text-data-sm text-secondary-fixed-dim">68,432.10</span>
              <span className="text-[10px] text-secondary-fixed-dim font-semibold">+2.4%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-label-caps text-label-caps text-on-surface">ETH/USD</span>
              <span className="font-data-sm text-data-sm text-secondary-fixed-dim">3,521.85</span>
              <span className="text-[10px] text-secondary-fixed-dim font-semibold">+1.8%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-label-caps text-label-caps text-on-surface">EUR/USD</span>
              <span className="font-data-sm text-data-sm text-error">1.0842</span>
              <span className="text-[10px] text-error font-semibold">-0.12%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-label-caps text-label-caps text-on-surface">GBP/USD</span>
              <span className="font-data-sm text-data-sm text-secondary-fixed-dim">1.2645</span>
              <span className="text-[10px] text-secondary-fixed-dim font-semibold">+0.05%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-label-caps text-label-caps text-on-surface">GOLD/USD</span>
              <span className="font-data-sm text-data-sm text-secondary-fixed-dim">2,345.12</span>
              <span className="text-[10px] text-secondary-fixed-dim font-semibold">+0.8%</span>
            </div>
          </div>
          {/* Duplicated Items */}
          <div className="flex gap-12 px-6 items-center">
            <div className="flex items-center gap-3">
              <span className="font-label-caps text-label-caps text-on-surface">BTC/USD</span>
              <span className="font-data-sm text-data-sm text-secondary-fixed-dim">68,432.10</span>
              <span className="text-[10px] text-secondary-fixed-dim font-semibold">+2.4%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-label-caps text-label-caps text-on-surface">ETH/USD</span>
              <span className="font-data-sm text-data-sm text-secondary-fixed-dim">3,521.85</span>
              <span className="text-[10px] text-secondary-fixed-dim font-semibold">+1.8%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-label-caps text-label-caps text-on-surface">EUR/USD</span>
              <span className="font-data-sm text-data-sm text-error">1.0842</span>
              <span className="text-[10px] text-error font-semibold">-0.12%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-label-caps text-label-caps text-on-surface">GBP/USD</span>
              <span className="font-data-sm text-data-sm text-secondary-fixed-dim">1.2645</span>
              <span className="text-[10px] text-secondary-fixed-dim font-semibold">+0.05%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-label-caps text-label-caps text-on-surface">GOLD/USD</span>
              <span className="font-data-sm text-data-sm text-secondary-fixed-dim">2,345.12</span>
              <span className="text-[10px] text-secondary-fixed-dim font-semibold">+0.8%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <header className="relative pt-24 pb-section-gap overflow-hidden">
        <div className="max-w-7xl mx-auto px-container-margin grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="font-label-caps text-label-caps text-primary uppercase">Prop Trading Revolution</span>
            </div>
            <h1 className="font-display-lg text-display-lg mb-6 bg-gradient-to-br from-white to-white/60 bg-clip-text text-transparent">
              Pass the Challenge.
              <br />
              Trade Our Capital.
            </h1>
            <p className="text-on-surface-variant font-body-md text-body-md max-w-xl mb-10 leading-relaxed">
              Binary Funded is the #1 binary options prop firm. Get a{" "}
              <span className="text-white font-bold">$1,000 funded account completely FREE</span>. Choose paid challenges up to $100,000 and keep 85% of all profits. No deposit, no credit card required.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-primary text-on-primary font-bold rounded-lg primary-glow hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer">
                Claim Free Account
              </button>
              <button className="px-8 py-4 bg-white/5 border border-white/10 text-on-surface font-bold rounded-lg hover:bg-white/10 active:scale-95 transition-all duration-200 cursor-pointer">
                Try $10,000 Demo
              </button>
            </div>
            <div className="mt-8 flex items-center gap-6">
              <div className="flex -space-x-3">
                <img
                  className="w-10 h-10 rounded-full border-2 border-background object-cover"
                  alt="Trader Portrait 1"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZs-CS9Qqf1obfgln0nYfYrbOVLn30gTayhbkKJk6AKDTlrXyWr3EXKCQjAYoCUEqdEjN2pFz_kJCwua3bYUhAy_Lk46hOMIwV7VS1zCj_zxXutoaeyOdeBi_B6P-gm7L-KTh0vlb0eJs3gzNKxBueY8JkSi9aMTBcE7iTvKRNvz64WTYgeJUqgSMi9NBHMIkL6hR_ZbfbxlFZTHCqHYf6qMS03GyFsEKruHeZofsXU3o2SF-szr8S8d2zV7xZjf9_LfkZvZ3CPpo"
                />
                <img
                  className="w-10 h-10 rounded-full border-2 border-background object-cover"
                  alt="Trader Portrait 2"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxIirYbWOv6ZQY5nFCsEJ4sj8eM2fHDXw4u8rhH-U4MIwDFnAwXph8rwMCUx3USlFM499408rJ_ZrkvHzaWL_dLFURoGJmKMJtZJDR6dVSddS-RzECWkzLB2BsMSRQfwKWiEIaYd-nc5BR-SZB7AAMwhwVkAhyZ-TTF5z4L2k6FBDMcJH1QNT51OTahdsl3kosb-9Z7diPU16_dBJBTNkIy4t4SIvio3qekEb_UdACcy8u87-8tu8MMDM04gliKL6fO7kCRIczK9k"
                />
                <img
                  className="w-10 h-10 rounded-full border-2 border-background object-cover"
                  alt="Trader Portrait 3"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPyi9rssH7yDCT1tUZRqpqgPRuIEspb7zWP51Y4r8ewtKUHQdC9sZhN0DIXWrkkMsZIGIeKVXXB_5KlvhzZfn6Vmk-KoIP_n8PKgoLe9RbjnSxboUAClMNS4Nu9XP42u_-osyIraML2yg3v-9__Jf_HQSx73MKwie45oxi8_BrWXj2O16bclfarKn7lkjzGK7u38D0_FjL4hxQlyEmh0JevcQdHhMfivk6jMm6NBiTs6Nv2ZSTfQYWJM94TmooIurSEeMGQXIPqbs"
                />
              </div>
              <span className="text-on-surface-variant font-body-md text-sm">
                Join <span className="text-white font-bold">12,400+</span> traders already funded
              </span>
            </div>
          </div>
          <div className="relative">
            <div className="glass-card p-4 rounded-xl relative overflow-hidden">
              <img
                className="rounded-lg w-full aspect-video object-cover shadow-2xl"
                alt="Binary Options Trading Terminal"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXhlkYwfHcFTdy93JLPrfnJs3XEoLLwmf7QW3xDNRDSK_JrWT9KzjX7KSy7cus6bCNV5iKAjddDxV4NhyGqrG4FoiOFslvgP0g54Wpi50h4qHZrKwteeqNFs492YdwXPFGnyEMMPHL-Kr50wHvgEw7O23uuKnDp-kzPy-O6k4qt_g3kgxUaPmXvF_ElemCKC6dgLmllbybg595F0K8fAOWaHKcTKIqzLR-uqQDQj-wtYc7S-TMalJFtFLwJCiiLwVhk8tovQ8dNwM"
              />
              <div
                className="absolute -bottom-6 -left-6 glass-card p-6 rounded-xl border-primary/20 success-glow animate-bounce"
                style={{ animationDuration: "4s" }}
              >
                <span className="material-symbols-outlined text-secondary-fixed-dim text-4xl block mb-2">
                  payments
                </span>
                <div className="font-data-lg text-data-lg text-white">$12,450.00</div>
                <div className="font-label-caps text-label-caps text-secondary-fixed-dim">
                  LAST PAYOUT SENT
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Key Stats */}
      <section className="py-section-gap">
        <div className="max-w-7xl mx-auto px-container-margin grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-8 rounded-xl group transition-all duration-500 hover:translate-y-[-8px]">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
              <span className="material-symbols-outlined text-primary text-3xl">percent</span>
            </div>
            <h3 className="font-data-lg text-data-lg text-white mb-2">85% Profit Split</h3>
            <p className="text-on-surface-variant font-body-md">
              Keep the lion's share of your earnings. We provide the capital; you keep 85% of the gains.
            </p>
          </div>
          <div className="glass-card p-8 rounded-xl group transition-all duration-500 hover:translate-y-[-8px]">
            <div className="w-12 h-12 bg-secondary-container/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-secondary-container/20 transition-colors">
              <span className="material-symbols-outlined text-secondary-container text-3xl">account_balance</span>
            </div>
            <h3 className="font-data-lg text-data-lg text-white mb-2">$100k Funding Limit</h3>
            <p className="text-on-surface-variant font-body-md">
              Scale your trading. Start free and work your way up to professional management accounts.
            </p>
          </div>
          <div className="glass-card p-8 rounded-xl group transition-all duration-500 hover:translate-y-[-8px]">
            <div className="w-12 h-12 bg-tertiary-container/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-tertiary-container/20 transition-colors">
              <span className="material-symbols-outlined text-tertiary-container text-3xl">bolt</span>
            </div>
            <h3 className="font-data-lg text-data-lg text-white mb-2">94% Payout Rate</h3>
            <p className="text-on-surface-variant font-body-md">
              Trade high-liquidity markets with the highest industry payouts per winning trade.
            </p>
          </div>
        </div>
      </section>

      {/* Funding Packages */}
      <section className="py-section-gap bg-surface-container-lowest relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-container-margin relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-headline-lg text-headline-lg text-white mb-4">Choose Your Challenge</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">
              Select the funding tier that matches your trading skills. From free starters to elite professional accounts.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Starter (Free) */}
            <div className="glass-card p-8 rounded-xl flex flex-col border-white/5">
              <div className="mb-8">
                <span className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-2 block">
                  The Launchpad
                </span>
                <h4 className="font-headline-lg text-headline-lg text-white mb-4">Starter</h4>
                <div className="font-data-lg text-display-lg text-white">$1,000</div>
                <div className="text-primary font-bold mt-1">Funded Account</div>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex items-center gap-3 text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary-fixed-dim text-xl">check_circle</span>
                  <span>No Challenge Fee</span>
                </li>
                <li className="flex items-center gap-3 text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary-fixed-dim text-xl">check_circle</span>
                  <span>85% Profit Split</span>
                </li>
                <li className="flex items-center gap-3 text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary-fixed-dim text-xl">check_circle</span>
                  <span>$0.00 Deposit</span>
                </li>
                <li className="flex items-center gap-3 text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary-fixed-dim text-xl">check_circle</span>
                  <span>23+ Markets Available</span>
                </li>
              </ul>
              <div className="pt-6 border-t border-white/5">
                <div className="text-white font-bold text-xl mb-4">FREE</div>
                <button className="w-full py-4 border border-white/10 text-on-surface font-bold rounded-lg hover:bg-white/5 active:scale-95 transition-all duration-200 cursor-pointer">
                  Start Free Now
                </button>
              </div>
            </div>

            {/* Pro (Popular) */}
            <div className="glass-card p-8 rounded-xl flex flex-col border-primary/40 relative transform scale-105 shadow-2xl bg-surface-container-high">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-on-primary px-4 py-1 rounded-full font-label-caps text-xs uppercase tracking-widest font-black">
                Most Popular
              </div>
              <div className="mb-8">
                <span className="font-label-caps text-label-caps text-primary uppercase mb-2 block">
                  Professional Growth
                </span>
                <h4 className="font-headline-lg text-headline-lg text-white mb-4">Pro</h4>
                <div className="font-data-lg text-display-lg text-white">$25,000</div>
                <div className="text-primary font-bold mt-1">Funded Account</div>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex items-center gap-3 text-on-surface">
                  <span className="material-symbols-outlined text-secondary-fixed-dim text-xl">check_circle</span>
                  <span>10% Profit Target</span>
                </li>
                <li className="flex items-center gap-3 text-on-surface">
                  <span className="material-symbols-outlined text-secondary-fixed-dim text-xl">check_circle</span>
                  <span>No Time Limit</span>
                </li>
                <li className="flex items-center gap-3 text-on-surface">
                  <span className="material-symbols-outlined text-secondary-fixed-dim text-xl">check_circle</span>
                  <span>85% Profit Split</span>
                </li>
                <li className="flex items-center gap-3 text-on-surface">
                  <span className="material-symbols-outlined text-secondary-fixed-dim text-xl">check_circle</span>
                  <span>Priority Payouts</span>
                </li>
              </ul>
              <div className="pt-6 border-t border-white/5">
                <div className="text-white font-bold text-xl mb-4">
                  $149.00 <span className="text-on-surface-variant font-normal text-sm">One-time</span>
                </div>
                <button className="w-full py-4 bg-primary text-on-primary font-bold rounded-lg primary-glow hover:brightness-110 active:scale-95 transition-all duration-200 cursor-pointer">
                  Start Challenge
                </button>
              </div>
            </div>

            {/* Elite */}
            <div className="glass-card p-8 rounded-xl flex flex-col border-white/5">
              <div className="mb-8">
                <span className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-2 block">
                  Institutional Grade
                </span>
                <h4 className="font-headline-lg text-headline-lg text-white mb-4">Elite</h4>
                <div className="font-data-lg text-display-lg text-white">$100,000</div>
                <div className="text-primary font-bold mt-1">Funded Account</div>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex items-center gap-3 text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary-fixed-dim text-xl">check_circle</span>
                  <span>Scaling up to $1M</span>
                </li>
                <li className="flex items-center gap-3 text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary-fixed-dim text-xl">check_circle</span>
                  <span>Dedicated Manager</span>
                </li>
                <li className="flex items-center gap-3 text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary-fixed-dim text-xl">check_circle</span>
                  <span>Highest Payout Rates</span>
                </li>
                <li className="flex items-center gap-3 text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary-fixed-dim text-xl">check_circle</span>
                  <span>Elite Discord Access</span>
                </li>
              </ul>
              <div className="pt-6 border-t border-white/5">
                <div className="text-white font-bold text-xl mb-4">
                  $499.00 <span className="text-on-surface-variant font-normal text-sm">One-time</span>
                </div>
                <button className="w-full py-4 border border-white/10 text-on-surface font-bold rounded-lg hover:bg-white/5 active:scale-95 transition-all duration-200 cursor-pointer">
                  Start Challenge
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-section-gap relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-container-margin">
          <div className="text-center mb-20">
            <h2 className="font-headline-lg text-headline-lg text-white mb-4">The Path to Funding</h2>
            <p className="text-on-surface-variant">Our process is designed to be fair, transparent, and built for your success.</p>
          </div>
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/5 -translate-y-1/2 hidden lg:block">
              <div className="w-2/3 h-full bg-gradient-to-r from-primary via-secondary-container to-transparent"></div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
              <div className="text-center">
                <div className="w-20 h-20 bg-surface-container-high border border-white/10 rounded-full flex items-center justify-center mx-auto mb-8 relative">
                  <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl"></div>
                  <span className="font-display-lg text-headline-lg text-primary relative">1</span>
                </div>
                <h4 className="font-headline-lg text-2xl text-white mb-4">Choose Your Path</h4>
                <p className="text-on-surface-variant px-6">
                  Select a Free $1,000 account or a paid challenge up to $100,000 based on your trading goals.
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-surface-container-high border border-white/10 rounded-full flex items-center justify-center mx-auto mb-8 relative">
                  <div className="absolute inset-0 rounded-full bg-secondary-container/20 blur-xl"></div>
                  <span className="font-display-lg text-headline-lg text-secondary-container relative">2</span>
                </div>
                <h4 className="font-headline-lg text-2xl text-white mb-4">Hit the Target</h4>
                <p className="text-on-surface-variant px-6">
                  Trade your way to the profit target with no time limits. Show us your skill and discipline.
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-surface-container-high border border-white/10 rounded-full flex items-center justify-center mx-auto mb-8 relative">
                  <div className="absolute inset-0 rounded-full bg-white/20 blur-xl"></div>
                  <span className="font-display-lg text-headline-lg text-white relative">3</span>
                </div>
                <h4 className="font-headline-lg text-2xl text-white mb-4">Get Funded</h4>
                <p className="text-on-surface-variant px-6">
                  Receive your live account and keep 85% of everything you earn. Instant payout processing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Markets List Section */}
      <section className="py-section-gap bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-container-margin">
          <div className="glass-card rounded-2xl p-12 overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-headline-lg text-headline-lg text-white mb-6">Global Markets at Your Fingertips</h2>
                <p className="text-on-surface-variant mb-8 leading-relaxed">
                  Trade over 23+ high-volatility markets with industry-leading payouts. We provide the liquidity and technical infrastructure for flawless execution.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white/5 p-4 rounded-xl">
                    <span className="font-label-caps text-label-caps text-primary mb-2 block">CRYPTO</span>
                    <p className="text-on-surface text-sm">84–92% Payout</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl">
                    <span className="font-label-caps text-label-caps text-secondary-fixed-dim mb-2 block">FOREX</span>
                    <p className="text-on-surface text-sm">78–82% Payout</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl">
                    <span className="font-label-caps text-label-caps text-tertiary-container mb-2 block">INDICES</span>
                    <p className="text-on-surface text-sm">90–94% Payout</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl">
                    <span className="font-label-caps text-label-caps text-on-surface-variant mb-2 block">COMMODITIES</span>
                    <p className="text-on-surface text-sm">82–88% Payout</p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="space-y-4">
                  {/* Live Market Rows Mock */}
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border-l-2 border-primary">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-xs text-primary">
                        B
                      </span>
                      <span className="font-data-sm text-white">BTC/USD</span>
                    </div>
                    <span className="font-data-sm text-secondary-fixed-dim">92% Payout</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border-l-2 border-secondary-container">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-secondary-container/20 flex items-center justify-center font-bold text-xs text-secondary-container">
                        E
                      </span>
                      <span className="font-data-sm text-white">EUR/USD</span>
                    </div>
                    <span className="font-data-sm text-secondary-fixed-dim">82% Payout</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border-l-2 border-tertiary-container">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-tertiary-container/20 flex items-center justify-center font-bold text-xs text-tertiary-container">
                        U
                      </span>
                      <span className="font-data-sm text-white">US30 (Dow Jones)</span>
                    </div>
                    <span className="font-data-sm text-secondary-fixed-dim">94% Payout</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border-l-2 border-primary">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-xs text-primary">
                        G
                      </span>
                      <span className="font-data-sm text-white">XAU/USD (Gold)</span>
                    </div>
                    <span className="font-data-sm text-secondary-fixed-dim">88% Payout</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-section-gap border-t border-white/5 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-container-margin grid grid-cols-1 md:grid-cols-4 gap-gutter">
          <div className="col-span-1 md:col-span-1">
            <h4 className="font-headline-lg text-headline-lg font-bold text-on-surface mb-6">TITAN OPTIONS</h4>
            <p className="text-text-muted font-body-md text-sm leading-relaxed pr-8">
              Empowering retail traders with institutional-grade capital and high-frequency trading technology. Trade binary options with confidence.
            </p>
          </div>
          <div>
            <h5 className="font-label-caps text-label-caps text-white mb-6 uppercase">Company</h5>
            <ul className="space-y-4">
              <li>
                <a className="text-text-muted hover:text-primary transition-colors font-body-md" href="#">
                  About Us
                </a>
              </li>
              <li>
                <a className="text-text-muted hover:text-primary transition-colors font-body-md" href="#">
                  Affiliate Program
                </a>
              </li>
              <li>
                <a className="text-text-muted hover:text-primary transition-colors font-body-md" href="#">
                  Support
                </a>
              </li>
              <li>
                <a className="text-text-muted hover:text-primary transition-colors font-body-md" href="#">
                  Careers
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-label-caps text-label-caps text-white mb-6 uppercase">Legal</h5>
            <ul className="space-y-4">
              <li>
                <a className="text-text-muted hover:text-primary transition-colors font-body-md" href="#">
                  Terms of Service
                </a>
              </li>
              <li>
                <a className="text-text-muted hover:text-primary transition-colors font-body-md" href="#">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a className="text-text-muted hover:text-primary transition-colors font-body-md" href="#">
                  Risk Disclosure
                </a>
              </li>
              <li>
                <a className="text-text-muted hover:text-primary transition-colors font-body-md" href="#">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-label-caps text-label-caps text-white mb-6 uppercase">Connect</h5>
            <div className="flex gap-4 mb-8">
              <a className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-primary/20 transition-all text-white" href="#">
                <span className="material-symbols-outlined">alternate_email</span>
              </a>
              <a className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-primary/20 transition-all text-white" href="#">
                <span className="material-symbols-outlined">groups</span>
              </a>
              <a className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-primary/20 transition-all text-white" href="#">
                <span className="material-symbols-outlined">public</span>
              </a>
            </div>
            <div className="bg-primary/10 border border-primary/20 p-4 rounded-lg">
              <p className="text-xs text-primary font-bold">TRADING WARNING:</p>
              <p className="text-[10px] text-on-surface-variant mt-1 leading-tight">
                Binary options trading involves substantial risk of loss and is not suitable for all investors.
              </p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-container-margin mt-16 pt-8 border-t border-white/5">
          <p className="text-text-muted text-xs text-center">
            © 2026 Titan Options Prop Firm. All rights reserved. Trading involves significant risk.
          </p>
        </div>
      </footer>
    </div>
  );
}
