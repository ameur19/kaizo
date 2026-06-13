"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ETSet = {
  name: string;
  items: string[];
};

type CollectionItem = {
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  accentColor: string;
  etSets: ETSet[];
};

export default function ETCollection() {
  const sectionRef = useRef<HTMLElement>(null);

  const collections: CollectionItem[] = [
    {
      name: "FAVELA PHANTOM",
      slug: "favela-phantom",
      subtitle: "INVISIBLE. UNSTOPPABLE.",
      description: "Tactical silhouettes born from the labyrinthine favelas. Dark. Technical. Unseen.",
      accentColor: "#555",
      etSets: [
        { name: "FP-01", items: ["Phantom Hoodie", "Phantom Cargo", "Mask"] },
        { name: "FP-02", items: ["Phantom Vest", "Tactical Tee", "Carpenter Pants"] },
        { name: "FP-03", items: ["Long Coat", "Turtleneck", "Slim Cargos"] },
      ],
    },
    {
      name: "JAGUAR SPIRIT",
      slug: "jaguar-spirit",
      subtitle: "WILD. FREE. UNTAMED.",
      description: "Fierce elegance inspired by the apex predator of the Amazon.",
      accentColor: "#D4A017",
      etSets: [
        { name: "JS-01", items: ["Varsity Jacket", "Graphic Tee", "Denim"] },
        { name: "JS-02", items: ["Jaguar Hoodie", "Cargo Joggers", "Cap"] },
        { name: "JS-03", items: ["Bomber", "Polo", "Chinos"] },
      ],
    },
    {
      name: "SAMBA WARRIOR",
      slug: "samba-warrior",
      subtitle: "RHYTHM. POWER. RESISTANCE.",
      description: "Where capoeira meets street culture. Movement as weapons-grade style.",
      accentColor: "#7FBF3F",
      etSets: [
        { name: "SW-01", items: ["Track Jacket", "Warrior Joggers", "Tank"] },
        { name: "SW-02", items: ["Windbreaker", "Shorts", "Performance Tee"] },
        { name: "SW-03", items: ["Zip Hoodie", "Tapered Pants", "Cap"] },
      ],
    },
    {
      name: "COPACABANA NIGHT",
      slug: "copacabana-night",
      subtitle: "NEON. HAZE. DESIRE.",
      description: "Rio's shoreline after dark — where city lights kiss the ocean breeze.",
      accentColor: "#2E5FA3",
      etSets: [
        { name: "CN-01", items: ["Ocean Bomber", "Neon Tee", "Slim Jeans"] },
        { name: "CN-02", items: ["Wave Hoodie", "Board Shorts", "Bucket Hat"] },
        { name: "CN-03", items: ["Satin Shirt", "Slim Trousers", "Loafers"] },
      ],
    },
    {
      name: "RIO RONIN",
      slug: "rio-ronin",
      subtitle: "HONOR. CHAOS. REDEMPTION.",
      description: "A masterless samurai wandering Rio's streets. East meets west in black and red.",
      accentColor: "#8B1A1A",
      etSets: [
        { name: "RR-01", items: ["Kimono Jacket", "Hakama Pants", "Tabis"] },
        { name: "RR-02", items: ["Ronin Hoodie", "Wide Pants", "Mask"] },
        { name: "RR-03", items: ["Haori Coat", "Sashiko Tee", "Wrap Pants"] },
      ],
    },
    {
      name: "VERDE ETERNO",
      slug: "verde-eterno",
      subtitle: "ETERNAL GREEN. ETERNAL LIFE.",
      description: "The pulse of the Amazon woven into every stitch. Sustainable. Eternal.",
      accentColor: "#1A6B2E",
      etSets: [
        { name: "VE-01", items: ["Eterno Hoodie", "Amazon Cargo", "Knit Beanie"] },
        { name: "VE-02", items: ["Leaf Shirt", "Utility Vest", "Trail Pants"] },
        { name: "VE-03", items: ["Poncho", "Hiking Pants", "Eco Cap"] },
      ],
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".et-panel", { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: ".et-grid", start: "top 85%" } });
      gsap.fromTo(".et-brand", { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.8, scrollTrigger: { trigger: ".et-brand", start: "top 85%" } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-[#000000] py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#000000] to-[#050505] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 xl:grid-cols-[280px_1fr] gap-10">
          {/* Brand panel */}
          <div className="et-brand space-y-6">
            <div>
              <h2 className="text-6xl font-black tracking-[0.05em] leading-none font-display"
                style={{ background: "linear-gradient(135deg, #444 0%, #CCC 30%, #FFF 50%, #CCC 70%, #333 100%)", backgroundSize: "200% 200%", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                KAIZO
              </h2>
              <p className="text-sm text-[#555] font-jp mt-1 tracking-widest">改善</p>
            </div>
            <div className="space-y-4">
              <p className="text-sm text-[#777] font-condensed font-medium leading-relaxed tracking-wide">
                Born in the favelas. Forged in the chaos.<br />
                Every piece is a statement — a fusion of Brazilian soul and streets.
              </p>
              <p className="text-xs text-[#555] font-condensed tracking-widest">@KAIZO</p>
            </div>
            <div className="pt-4 border-t border-[#1A1A1A]">
              <Link href="/collections" className="text-xs tracking-[0.25em] text-[#888] hover:text-white transition-colors font-condensed font-semibold flex items-center gap-2 group">
                <span>VIEW ALL</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
            </div>
          </div>

          {/* ETT sets grid */}
          <div className="et-grid space-y-12">
            {collections.map((col, ci) => (
              <Link key={col.slug} href={`/collections/${col.slug}`} className="group block">
                <div className="et-panel border-t border-[#1A1A1A] pt-6 hover:border-opacity-60 transition-all duration-300">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <span className="text-sm">🇧🇷</span>
                      <h3 className="text-sm md:text-base tracking-[0.25em] text-white font-condensed font-bold">{col.name}</h3>
                    </div>
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map((s) => (
                        <svg key={s} xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill={s <= 4 ? col.accentColor : "#333"}><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      ))}
                    </div>
                  </div>

                  {/* Front/Back grid */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="aspect-[3/4] bg-gradient-to-br from-[#0A0A0A] to-[#111] border border-[#1A1A1A] group-hover:border-[#333] transition-all duration-500 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-[10px] tracking-[0.3em] text-[#444] font-condensed">FRONT</p>
                        <div className="mt-3 w-14 h-0.5 bg-gradient-to-r from-transparent via-[#333] to-transparent mx-auto" />
                      </div>
                    </div>
                    <div className="aspect-[3/4] bg-gradient-to-br from-[#0A0A0A] to-[#111] border border-[#1A1A1A] group-hover:border-[#333] transition-all duration-500 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-[10px] tracking-[0.3em] text-[#444] font-condensed">BACK</p>
                        <div className="mt-3 w-14 h-0.5 bg-gradient-to-r from-transparent via-[#333] to-transparent mx-auto" />
                      </div>
                    </div>
                  </div>

                  {/* Accent hover line */}
                  <div className="h-[1px] bg-gradient-to-r from-transparent via-[#222] to-transparent mb-4 group-hover:via-[#555] transition-all duration-700" />

                  {/* Info bar */}
                  <div className="flex flex-wrap gap-x-8 gap-y-3 text-[10px] md:text-[11px] text-[#666] font-condensed font-medium">
                    <div className="space-y-1">
                      <p className="text-[9px] tracking-[0.2em] text-[#444] uppercase">Details</p>
                      <p className="tracking-wide">{col.subtitle}</p>
                      <p className="text-[#555] max-w-[200px] leading-relaxed">{col.description}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] tracking-[0.2em] text-[#444] uppercase">Colors</p>
                      <div className="flex gap-1.5">
                        {[col.accentColor, "#000000", "#1A1A1A", "#C0C0C0", "#FFFFFF"].map((c, i) => (
                          <span key={i} className="w-4 h-4 rounded-full border border-[#333] inline-block" style={{ background: c }} title={c} />
                        ))}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] tracking-[0.2em] text-[#444] uppercase">Bandes / Labels</p>
                      <div className="flex gap-2 items-center">
                        <span className="px-2 py-0.5 border border-[#333] text-[9px] tracking-wider text-[#666]">PREMIUM</span>
                        <span className="px-2 py-0.5 border border-[#333] text-[9px] tracking-wider text-[#666]">LIMITED</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] tracking-[0.2em] text-[#444] uppercase">{col.name.substring(0,2)} Set</p>
                      <div className="flex gap-2">
                        {["01","02","03"].map((s) => (
                          <span key={s} className="text-[#888] hover:text-white transition-colors cursor-pointer">{s}</span>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] tracking-[0.2em] text-[#444] uppercase">Matériaux</p>
                      <ul className="list-none space-y-0.5">
                        <li className="text-[#555] text-[10px]">• Cotton</li>
                        <li className="text-[#555] text-[10px]">• Polyester</li>
                        <li className="text-[#555] text-[10px]">• Nylon</li>
                      </ul>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] tracking-[0.2em] text-[#444] uppercase">Packaging</p>
                      <div className="w-8 h-10 border border-[#333] flex items-center justify-center text-[9px] text-[#555]">BLACK<br/>BOX</div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}

            {/* Footer strip */}
            <div className="pt-8 border-t border-[#1A1A1A]">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[10px] md:text-[11px] text-[#555] font-condensed tracking-wider">
                <div className="flex items-center gap-3">
                  <span className="text-lg">🇧🇷</span>
                  <span>DESIGNED IN BRAZIL</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#666]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  <span>DISCIPLINE. EVOLVE. DOMINATE.</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#666]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" /></svg>
                  <span>JOIN THE EVOLUTION.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
