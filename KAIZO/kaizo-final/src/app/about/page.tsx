import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#000000] pt-32 pb-20">
      <div className="max-w-5xl mx-auto px-8">
        <nav className="flex items-center gap-2 text-[10px] md:text-[11px] text-[#555] font-condensed tracking-wider mb-12">
          <Link href="/" className="hover:text-white transition-colors">HOME</Link>
          <span>/</span>
          <span className="text-[#888]">ABOUT</span>
        </nav>

        <div className="mb-16">
          <h1 className="text-5xl md:text-8xl font-black tracking-[0.03em] leading-none font-display"
            style={{ background: "linear-gradient(135deg, #444 0%, #CCC 30%, #FFF 50%, #CCC 70%, #333 100%)", backgroundSize: "200% 200%", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            ABOUT
          </h1>
          <p className="mt-6 text-xs tracking-[0.3em] text-[#888] font-condensed font-medium">THE STORY OF KAIZO</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white font-display tracking-wide">BORN IN BRAZIL. INSPIRED BY CHAOS.</h2>
            <p className="text-xs text-[#777] font-condensed leading-relaxed tracking-wide">
              KAIZO was founded in the heart of Brazil&apos;s most vibrant favelas — where creativity thrives amidst adversity. 
              The name derives from &ldquo;Kaizen&rdquo; (改善), the Japanese philosophy of continuous improvement, 
              fused with the raw, unfiltered energy of Brazilian street culture.
            </p>
            <p className="text-xs text-[#777] font-condensed leading-relaxed tracking-wide">
              Every piece we create is a bridge between the discipline of martial arts and the freedom of street expression. 
              Between the neon-lit beaches of Copacabana and the labyrinthine alleys of Rio&apos;s hillside communities.
            </p>
          </div>
          <div className="aspect-[4/3] bg-gradient-to-br from-[#0A0A0A] to-[#111] border border-[#1A1A1A] flex items-center justify-center">
            <div className="text-center">
              <span className="text-5xl font-black tracking-[0.08em] font-display"
                style={{ background: "linear-gradient(135deg, #444 0%, #CCC 30%, #FFF 50%, #CCC 70%, #333 100%)", backgroundSize: "200% 200%", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                KAIZO
              </span>
              <p className="text-xs text-[#555] font-jp mt-2">改善</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#1A1A1A] mb-20">
          {[
            { title: "MISSION", desc: "To redefine streetwear as a medium for cultural storytelling — weaving the narratives of Brazil&apos;s favelas, martial arts, and urban resilience into every garment." },
            { title: "VISION", desc: "A world where streetwear transcends fashion and becomes a language of identity. KAIZO aims to be the most authentic Brazilian streetwear brand globally." },
            { title: "ETHOS", desc: "Discipline. Evolve. Dominate. These are not just words — they are the code we live by. Every collection pushes boundaries, respects roots, and demands more." },
          ].map((item) => (
            <div key={item.title} className="bg-[#000000] p-10">
              <p className="text-[10px] tracking-[0.3em] text-[#888] font-condensed font-semibold mb-4">{item.title}</p>
              <p className="text-xs text-[#777] font-condensed leading-relaxed tracking-wide">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-[#1A1A1A] pt-12 text-center">
          <blockquote className="text-lg md:text-2xl text-[#CCC] font-condensed font-light italic tracking-wide max-w-2xl mx-auto leading-relaxed">
            &ldquo;The favela doesn&apos;t break you. It makes you. Every alley, every climb, every scar — it&apos;s all material. Wear it.&rdquo;
          </blockquote>
          <p className="mt-4 text-[10px] tracking-[0.3em] text-[#666] font-condensed">— FOUNDER, KAIZO</p>
          <div className="mt-8">
            <p className="text-4xl text-[#555] font-jp">改善</p>
          </div>
        </div>
      </div>
    </main>
  );
}
