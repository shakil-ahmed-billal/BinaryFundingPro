import React from "react";
import { Mail, MessageSquare, Globe, AlertTriangle, Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full py-20 border-t border-white/5 bg-surface-container-lowest relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Column 1 - Brand info */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary-container flex items-center justify-center">
                <Shield className="w-4 h-4 text-on-primary" />
              </div>
              <span className="font-headline-lg text-lg font-black tracking-tighter text-white">
                TITAN OPTIONS
              </span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed">
              Empowering retail traders with institutional-grade capital, robust high-frequency trading infrastructure, and state-of-the-art analytical tools.
            </p>
          </div>

          {/* Column 2 - Company Links */}
          <div>
            <h5 className="font-label-caps text-xs text-white tracking-widest font-black uppercase mb-6">
              Company
            </h5>
            <ul className="space-y-4">
              {["About Us", "Affiliate Program", "Leaderboards", "Careers", "Contact"].map((item, idx) => (
                <li key={idx}>
                  <a className="text-text-muted hover:text-primary transition-colors text-sm font-medium" href="#">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Legal Links */}
          <div>
            <h5 className="font-label-caps text-xs text-white tracking-widest font-black uppercase mb-6">
              Legal
            </h5>
            <ul className="space-y-4">
              {["Terms of Service", "Privacy Policy", "Risk Disclosure", "Cookie Settings"].map((item, idx) => (
                <li key={idx}>
                  <a className="text-text-muted hover:text-primary transition-colors text-sm font-medium" href="#">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Connect & Warning */}
          <div className="flex flex-col gap-6">
            <div>
              <h5 className="font-label-caps text-xs text-white tracking-widest font-black uppercase mb-6">
                Connect With Us
              </h5>
              <div className="flex gap-3">
                <a
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-primary/20 hover:border-primary/30 transition-all text-white"
                  href="#"
                  aria-label="Email support"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-primary/20 hover:border-primary/30 transition-all text-white"
                  href="#"
                  aria-label="Discord server"
                >
                  <MessageSquare className="w-5 h-5" />
                </a>
                <a
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-primary/20 hover:border-primary/30 transition-all text-white"
                  href="#"
                  aria-label="Global community"
                >
                  <Globe className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="bg-primary/5 border border-primary/10 p-4 rounded-xl flex gap-3">
              <AlertTriangle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] text-primary font-bold uppercase tracking-wider">
                  High Risk Warning
                </p>
                <p className="text-[10px] text-on-surface-variant mt-1 leading-normal">
                  Binary options trading involves substantial risk of loss. Funded accounts are mock-capital simulations based on simulated evaluations.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-xs">
            © {new Date().getFullYear()} Titan Options Prop Firm. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a className="text-text-muted hover:text-white text-xs" href="#">
              Terms
            </a>
            <a className="text-text-muted hover:text-white text-xs" href="#">
              Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
