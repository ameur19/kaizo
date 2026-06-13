"use client";
import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className="min-h-screen bg-[#000000] pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-8">
        <nav className="flex items-center gap-2 text-[10px] md:text-[11px] text-[#555] font-condensed tracking-wider mb-12">
          <Link href="/" className="hover:text-white transition-colors">HOME</Link>
          <span>/</span>
          <span className="text-[#888]">CONTACT</span>
        </nav>

        <div className="mb-16">
          <h1 className="text-5xl md:text-8xl font-black tracking-[0.03em] leading-none font-display"
            style={{ background: "linear-gradient(135deg, #444 0%, #CCC 30%, #FFF 50%, #CCC 70%, #333 100%)", backgroundSize: "200% 200%", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            CONTACT
          </h1>
          <p className="mt-6 text-xs tracking-[0.3em] text-[#888] font-condensed font-medium">GET IN TOUCH</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            {sent ? (
              <div className="text-center py-20 border border-[#1A1A1A] bg-[#0A0A0A] p-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#0D4A1A] flex items-center justify-center mx-auto">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <p className="text-white font-condensed font-bold tracking-wide">MESSAGE SENT</p>
                <p className="text-xs text-[#666] font-condensed">We will get back to you within 24 hours.</p>
                <button onClick={() => setSent(false)} className="text-xs text-[#888] border border-[#333] px-6 py-3 hover:border-white hover:text-white transition-all font-condensed font-semibold">SEND ANOTHER</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  {[{ label: "First Name", key: "firstName" }, { label: "Last Name", key: "lastName" }].map((f) => (
                    <div key={f.key}>
                      <p className="text-[10px] text-[#666] font-condensed tracking-wider mb-1">{f.label}</p>
                      <input type="text" required className="w-full bg-[#111] border border-[#2A2A2A] px-4 py-3 text-xs text-white placeholder-[#555] outline-none focus:border-[#666] transition-colors font-condensed" placeholder={f.label} />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-[10px] text-[#666] font-condensed tracking-wider mb-1">Email</p>
                  <input type="email" required className="w-full bg-[#111] border border-[#2A2A2A] px-4 py-3 text-xs text-white placeholder-[#555] outline-none focus:border-[#666] transition-colors font-condensed" placeholder="your@email.com" />
                </div>
                <div>
                  <p className="text-[10px] text-[#666] font-condensed tracking-wider mb-1">Subject</p>
                  <select className="w-full bg-[#111] border border-[#2A2A2A] px-4 py-3 text-xs text-[#888] outline-none focus:border-[#666] transition-colors font-condensed">
                    <option>General Inquiry</option>
                    <option>Order Support</option>
                    <option>Collaboration</option>
                    <option>Press</option>
                    <option>Careers</option>
                  </select>
                </div>
                <div>
                  <p className="text-[10px] text-[#666] font-condensed tracking-wider mb-1">Message</p>
                  <textarea rows={5} required className="w-full bg-[#111] border border-[#2A2A2A] px-4 py-3 text-xs text-white placeholder-[#555] outline-none focus:border-[#666] transition-colors font-condensed resize-none" placeholder="Your message..." />
                </div>
                <button type="submit" className="text-xs tracking-[0.2em] bg-[#0D4A1A] text-white px-8 py-4 hover:bg-[#1A6B2E] transition-all font-condensed font-semibold">SEND MESSAGE</button>
              </form>
            )}
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-xs tracking-[0.3em] text-white font-condensed font-bold mb-4">EMAIL</h3>
              <p className="text-xs text-[#777] font-condensed">hello@kaizo.com</p>
              <p className="text-xs text-[#777] font-condensed">press@kaizo.com</p>
            </div>
            <div>
              <h3 className="text-xs tracking-[0.3em] text-white font-condensed font-bold mb-4">CAREERS</h3>
              <p className="text-xs text-[#777] font-condensed">We are always looking for talented individuals who embody the KAIZO spirit.</p>
              <p className="text-xs text-[#888] font-condensed mt-2">careers@kaizo.com</p>
            </div>
            <div>
              <h3 className="text-xs tracking-[0.3em] text-white font-condensed font-bold mb-4">STUDIO</h3>
              <p className="text-xs text-[#777] font-condensed">Rio de Janeiro, Brazil</p>
              <p className="text-xs text-[#777] font-condensed">São Paulo, Brazil</p>
            </div>
            <div className="border-t border-[#1A1A1A] pt-8 flex gap-6">
              {["Instagram", "TikTok", "Facebook", "YouTube"].map((s) => (
                <a key={s} href="#" className="text-[10px] tracking-wider text-[#555] hover:text-white transition-colors font-condensed">{s}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
