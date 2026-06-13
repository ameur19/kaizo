"use client";
import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <footer className="relative bg-[#000000] border-t border-[#1A1A1A] pt-16 pb-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <Link href="/" className="text-4xl font-black tracking-[0.1em] leading-none font-display"
                style={{ background: "linear-gradient(135deg, #444 0%, #CCC 30%, #FFF 50%, #CCC 70%, #333 100%)", backgroundSize: "200% 200%", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                KAIZO
              </Link>
              <p className="text-[10px] text-[#555] font-jp mt-1 tracking-[0.3em]">改善</p>
            </div>
            <p className="text-xs text-[#666] font-condensed font-medium tracking-wide leading-relaxed max-w-sm">
              Born in Brazil. Inspired by Chaos.<br />
              Streetwear as a weapon of self-expression.
            </p>
            <div className="flex gap-4">
              {["IG","TT","FB","YT"].map((s) => (
                <a key={s} href="#" className="text-[#555] hover:text-white transition-colors text-xs tracking-widest font-condensed">{s}</a>
              ))}
            </div>
          </div>

          {/* Inner circle */}
          <div className="space-y-4">
            <h4 className="text-xs tracking-[0.3em] text-white font-condensed font-bold">JOIN THE INNER CIRCLE</h4>
            <p className="text-[10px] text-[#666] font-condensed leading-relaxed">Get early access to drops, exclusive content, and 10% off your first order.</p>
            {subscribed ? (
              <p className="text-xs text-[#7FBF3F] font-condensed">✓ You&apos;re in. Welcome to the Inner Circle.</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex border border-[#2A2A2A]">
                <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} className="flex-1 bg-transparent px-4 py-3 text-xs text-white placeholder-[#555] outline-none font-condensed" />
                <button type="submit" className="px-5 py-3 bg-[#111] text-[#888] hover:bg-[#1A1A1A] hover:text-white transition-all text-xs tracking-widest font-condensed">→</button>
              </form>
            )}
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="text-xs tracking-[0.3em] text-white font-condensed font-bold">SHOP</h4>
            <div className="flex flex-col gap-2.5">
              {["All Collections","Favela Phantom","Jaguar Spirit","Samba Warrior","Copacabana Night","Rio Ronin","Verde Eterno"].map((l) => (
                <Link key={l} href="#" className="text-[10px] text-[#555] hover:text-white transition-colors font-condensed tracking-wide">{l}</Link>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs tracking-[0.3em] text-white font-condensed font-bold">COMPANY</h4>
            <div className="flex flex-col gap-2.5">
              {["About","World","Journal","Contact","Orders & Tracking","Size Guide"].map((l) => (
                <Link key={l} href={`/${l.toLowerCase().replace(/ & /g,"-").replace(/ /g,"-")}`} className="text-[10px] text-[#555] hover:text-white transition-colors font-condensed tracking-wide">{l}</Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#1A1A1A] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[9px] text-[#444] font-condensed tracking-widest">© 2025 KAIZO. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            {["Privacy","Terms","Shipping","Returns"].map((l) => (
              <Link key={l} href="#" className="text-[9px] text-[#444] hover:text-[#888] transition-colors font-condensed tracking-widest">{l}</Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[9px] text-[#444] font-condensed tracking-widest">MADE WITH 🖤 IN BRAZIL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
