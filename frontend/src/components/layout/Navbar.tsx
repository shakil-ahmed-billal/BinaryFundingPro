"use client";

import React, { useState } from "react";
import { Menu, X, ArrowRight, Wallet, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Markets", href: "#markets" },
    { label: "Challenges", href: "#challenges" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Leaderboard", href: "#" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-surface-container-lowest/80 backdrop-blur-xl">
      <div className="max-w-[1440px] mx-auto px-6 md:px-8 flex justify-between items-center h-20">
        {/* Brand Logo */}
        <div className="flex items-center gap-12">
          <a className="flex items-center gap-2 group" href="#">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary-container flex items-center justify-center shadow-lg primary-glow transition-transform group-hover:scale-105 duration-300">
              <Shield className="w-5 h-5 text-on-primary" />
            </div>
            <span className="font-headline-lg text-headline-lg font-black text-white hover:text-primary transition-colors duration-300">
              TITAN OPTIONS
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                className="text-on-surface-variant hover:text-white transition-colors duration-200 font-body-md text-sm relative py-2 group"
                href={link.href}
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" className="text-on-surface hover:text-white text-sm font-semibold cursor-pointer">
            Login
          </Button>
          <Button className="bg-primary text-on-primary font-bold px-6 py-2.5 rounded-xl primary-glow hover:brightness-110 active:scale-95 transition-all duration-200 text-sm cursor-pointer flex items-center gap-2">
            Start Trading <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Mobile Burger Menu Button */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-on-surface-variant hover:text-white p-2 focus:outline-none transition-colors duration-200"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-down Menu */}
      {isOpen && (
        <div className="lg:hidden border-b border-white/5 bg-surface-container-low px-6 py-6 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-4">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                onClick={() => setIsOpen(false)}
                className="text-on-surface-variant hover:text-white text-lg font-medium py-2 border-b border-white/5 last:border-b-0"
                href={link.href}
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-4 pt-4">
              <Button variant="outline" className="w-full text-white border-white/10 py-3 text-sm cursor-pointer">
                Login
              </Button>
              <Button className="w-full bg-primary text-on-primary py-3 font-bold text-sm cursor-pointer flex items-center justify-center gap-2">
                Start Trading <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
