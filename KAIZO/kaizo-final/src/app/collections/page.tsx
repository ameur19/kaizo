"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { getCollections } from "@/lib/products";

export default function CollectionsPage() {
  const collections = getCollections();

  return (
    <main className="min-h-screen bg-[#000000] pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-16">
          <h1 className="text-5xl md:text-7xl font-black tracking-[0.03em] leading-none font-display"
            style={{ background: "linear-gradient(135deg, #444 0%, #CCC 30%, #FFF 50%, #CCC 70%, #333 100%)", backgroundSize: "200% 200%", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            COLLECTIONS
          </h1>
          <p className="mt-4 text-xs tracking-[0.3em] text-[#888] font-condensed font-medium">SIX CHAPTERS. ONE VISION.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1A1A1A]">
          {collections.map((col, i) => (
            <motion.div key={col.slug} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1, duration: 0.5 }}>
              <Link href={`/collections/${col.slug}`} className="group block bg-[#000000] p-10 h-full flex flex-col relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#333] to-transparent group-hover:via-[#888] transition-all duration-700" />
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#333] to-transparent group-hover:via-[#888] transition-all duration-700" />
                <div className="absolute top-0 left-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#333] to-transparent group-hover:via-[#888] transition-all duration-700" />
                <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#333] to-transparent group-hover:via-[#888] transition-all duration-700" />

                <div className="flex-1 flex flex-col relative z-10">
                  <span className="text-[10px] tracking-[0.2em] text-[#555] font-condensed mb-4">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-[0.08em] text-white font-display group-hover:tracking-[0.12em] transition-all duration-500">{col.name}</h2>
                  <p className="mt-3 text-[11px] tracking-[0.25em] text-[#666] font-condensed font-medium">{col.subtitle}</p>
                  <p className="mt-4 text-[10px] text-[#555] font-condensed leading-relaxed tracking-wide">{col.description}</p>
                  <div className="mt-6 flex gap-2">
                    {col.products.map((p) => (
                      <span key={p.id} className="text-[9px] text-[#444] font-condensed border border-[#1A1A1A] px-2 py-1">{p.name}</span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between relative z-10">
                  <div className="w-8 h-[1px] bg-[#333] group-hover:w-16 transition-all duration-500" />
                  <span className="text-[10px] tracking-[0.3em] text-[#555] group-hover:text-white transition-colors font-condensed">EXPLORE</span>
                </div>

                <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full opacity-[0.03] group-hover:opacity-[0.08] transition-all duration-700" style={{ background: `radial-gradient(circle, ${col.accentColor} 0%, transparent 70%)` }} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
