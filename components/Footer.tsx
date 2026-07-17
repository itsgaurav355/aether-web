"use client";

import { ChevronRight } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer className="relative w-full bg-obsidian-dark border-t border-obsidian-border text-white/50 text-xs py-16 md:py-24 overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/5">
        {/* Brand block */}
        <div className="md:col-span-4 flex flex-col gap-6">
          <a href="#" className="text-white tracking-[0.4em] font-serif text-2xl font-light">
            A E T H E R<span className="text-gold">.</span>
          </a>
          <p className="max-w-sm text-white/40 text-xs leading-relaxed font-light">
            Aether Dynamics is dedicated to designing, crafting, and delivering the highest-performing, 
            zero-emission luxury land vehicles in human history. Pure speed, absolute luxury.
          </p>
          <div className="flex items-center gap-4 text-white/40 hover:text-white transition-colors">
            <a href="#" aria-label="Aether Instagram" className="hover:text-gold transition-colors duration-200">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#" aria-label="Aether YouTube" className="hover:text-gold transition-colors duration-200">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><polygon points="9.7 15 14.5 12 9.7 9 9.7 15"/></svg>
            </a>
            <a href="#" aria-label="Aether Twitter X" className="hover:text-gold transition-colors duration-200">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            <a href="#" aria-label="Aether LinkedIn" className="hover:text-gold transition-colors duration-200">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </div>
        </div>

        {/* Links section */}
        <div className="md:col-span-4 grid grid-cols-2 gap-8">
          <div className="flex flex-col gap-4">
            <span className="text-[10px] tracking-[0.25em] text-white font-semibold uppercase">VEHICLES</span>
            <a href="#design" className="hover:text-gold transition-colors duration-200 font-light">Aether One Coupe</a>
            <a href="#design" className="hover:text-gold transition-colors duration-200 font-light">Aether Roadster</a>
            <a href="#performance" className="hover:text-gold transition-colors duration-200 font-light">Specifications</a>
            <a href="#gallery" className="hover:text-gold transition-colors duration-200 font-light">Showcase Gallery</a>
          </div>
          <div className="flex flex-col gap-4">
            <span className="text-[10px] tracking-[0.25em] text-white font-semibold uppercase">COMPANY</span>
            <a href="#manifesto" className="hover:text-gold transition-colors duration-200 font-light">The Manifesto</a>
            <a href="#craftsmanship" className="hover:text-gold transition-colors duration-200 font-light">Artisanal Design</a>
            <a href="#" className="hover:text-gold transition-colors duration-200 font-light">Press Kit</a>
            <a href="#book" className="hover:text-gold transition-colors duration-200 font-light">Private Booking</a>
          </div>
        </div>

        {/* Newsletter subscription */}
        <div className="md:col-span-4 flex flex-col gap-4">
          <span className="text-[10px] tracking-[0.25em] text-white font-semibold uppercase">THE BRIEF</span>
          <p className="text-white/40 text-xs leading-relaxed font-light">
            Subscribe to receive private client updates on new models, track events, and engineering releases.
          </p>
          <form onSubmit={handleSubscribe} className="relative mt-2 flex">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={subscribed ? "Subscription Verified" : "Enter email for client logs..."}
              disabled={subscribed}
              className={`w-full px-4 py-3 rounded-l-lg bg-obsidian-medium border focus:border-gold/50 text-xs text-white placeholder-white/20 transition-all duration-300 focus:outline-none ${
                subscribed ? "border-gold/30 text-gold placeholder-gold bg-gold/5 font-semibold" : "border-white/10"
              }`}
            />
            <button
              type="submit"
              disabled={subscribed}
              className="px-4 bg-gold hover:bg-gold-hover text-black rounded-r-lg flex items-center justify-center transition-colors duration-300 disabled:bg-gold/40 cursor-pointer disabled:cursor-not-allowed"
              aria-label="Subscribe"
            >
              <ChevronRight size={16} />
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/30 text-[10px] tracking-wider">
        <span>© 2026 AETHER DYNAMICS. ALL RIGHTS RESERVED.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors duration-200 font-light">PRIVACY POLICY</a>
          <a href="#" className="hover:text-white transition-colors duration-200 font-light">TERMS & CONDITIONS</a>
          <a href="#" className="hover:text-white transition-colors duration-200 font-light">COOKIE SETTINGS</a>
        </div>
      </div>
    </footer>
  );
}
