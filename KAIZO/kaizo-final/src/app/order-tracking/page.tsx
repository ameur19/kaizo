"use client";
import { useState } from "react";
import Link from "next/link";

const statusSteps = [
  { label: "ORDER PLACED", date: "June 8, 2025", completed: true },
  { label: "CONFIRMED", date: "June 8, 2025", completed: true },
  { label: "IN PRODUCTION", date: "June 10, 2025", completed: true },
  { label: "QUALITY CHECK", date: "June 12, 2025", completed: false },
  { label: "SHIPPED", date: null, completed: false },
  { label: "DELIVERED", date: null, completed: false },
];

export default function OrderTrackingPage() {
  const [orderId, setOrderId] = useState("");
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderId) setSearched(true);
  };

  return (
    <main className="min-h-screen bg-[#000000] pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-8">
        <nav className="flex items-center gap-2 text-[10px] md:text-[11px] text-[#555] font-condensed tracking-wider mb-12">
          <Link href="/" className="hover:text-white transition-colors">HOME</Link>
          <span>/</span>
          <span className="text-[#888]">ORDER TRACKING</span>
        </nav>

        <div className="mb-12">
          <h1 className="text-5xl md:text-7xl font-black tracking-[0.03em] leading-none font-display"
            style={{ background: "linear-gradient(135deg, #444 0%, #CCC 30%, #FFF 50%, #CCC 70%, #333 100%)", backgroundSize: "200% 200%", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            TRACK ORDER
          </h1>
          <p className="mt-4 text-xs tracking-[0.3em] text-[#888] font-condensed font-medium">ENTER YOUR ORDER ID TO CHECK STATUS</p>
        </div>

        <form onSubmit={handleSearch} className="flex border border-[#2A2A2A] mb-12 max-w-md">
          <input type="text" value={orderId} onChange={(e) => setOrderId(e.target.value)} placeholder="e.g. KZ-ABC123-BR" className="flex-1 bg-transparent px-5 py-4 text-xs text-white placeholder-[#555] outline-none font-condensed tracking-wider" />
          <button type="submit" className="px-6 py-4 bg-[#111] text-[#888] hover:bg-[#1A1A1A] hover:text-white transition-all text-xs tracking-[0.2em] font-condensed font-semibold">SEARCH</button>
        </form>

        {searched && (
          <div className="space-y-10">
            <div className="border border-[#1A1A1A] bg-[#0A0A0A] p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-[10px] tracking-[0.3em] text-[#666] font-condensed">ORDER ID</p>
                  <p className="text-lg text-white font-condensed font-bold tracking-wide">{orderId}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] tracking-[0.3em] text-[#666] font-condensed">ESTIMATED DELIVERY</p>
                  <p className="text-sm text-white font-condensed font-bold">June 20-25, 2025</p>
                </div>
              </div>

              <div className="relative">
                {statusSteps.map((step, i) => (
                  <div key={step.label} className="flex items-start gap-4 pb-8 relative last:pb-0">
                    {i < statusSteps.length - 1 && (
                      <div className={`absolute left-[7px] top-5 w-[1px] h-full ${step.completed ? 'bg-[#7FBF3F]' : 'bg-[#2A2A2A]'}`} />
                    )}
                    <div className={`w-[15px] h-[15px] rounded-full flex-shrink-0 mt-0.5 border-2 ${step.completed ? 'bg-[#7FBF3F] border-[#7FBF3F]' : 'bg-transparent border-[#555]'}`}>
                      {step.completed && (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`text-xs font-condensed font-bold tracking-wider ${step.completed ? 'text-white' : 'text-[#555]'}`}>{step.label}</p>
                      {step.date && <p className="text-[10px] text-[#666] font-condensed mt-0.5">{step.date}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[#1A1A1A] bg-[#0A0A0A] p-8">
              <h3 className="text-sm tracking-[0.25em] text-white font-condensed font-bold mb-6">SHIPPING DETAILS</h3>
              <div className="grid grid-cols-2 gap-6 text-xs font-condensed">
                <div>
                  <p className="text-[9px] tracking-[0.2em] text-[#666] font-semibold mb-2">CARRIER</p>
                  <p className="text-white">KAIZO Logistics</p>
                </div>
                <div>
                  <p className="text-[9px] tracking-[0.2em] text-[#666] font-semibold mb-2">TRACKING</p>
                  <p className="text-[#888]">Available once shipped</p>
                </div>
                <div>
                  <p className="text-[9px] tracking-[0.2em] text-[#666] font-semibold mb-2">SHIPPING TO</p>
                  <p className="text-white">123 Favorites Lane<br />Rio de Janeiro, RJ 20000-000<br />Brazil</p>
                </div>
                <div>
                  <p className="text-[9px] tracking-[0.2em] text-[#666] font-semibold mb-2">ITEMS</p>
                  <p className="text-white">Phantom Hoodie × 1</p>
                  <p className="text-white">Warrior Joggers × 1</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
