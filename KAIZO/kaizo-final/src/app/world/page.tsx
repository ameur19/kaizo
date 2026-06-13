import Link from "next/link";

const events = [
  {
    title: "São Paulo Fashion Week",
    subtitle: "SS25 COLLECTION DEBUT",
    date: "March 2025",
    description: "KAIZO made its runway debut at SPFW, presenting the full Favela Phantom collection to a standing-room-only crowd.",
    accent: "#C0C0C0",
    slug: "spfw-ss25",
  },
  {
    title: "Tokyo Pop-Up",
    subtitle: "SHIBUYA EXCLUSIVE",
    date: "June 2025",
    description: "A 2-week immersive pop-up experience in Shibuya, featuring the Rio Ronin collection and a live calligraphy demonstration.",
    accent: "#8B1A1A",
    slug: "tokyo-popup",
  },
  {
    title: "Rio Block Party",
    subtitle: "VERDE ETERNO LAUNCH",
    date: "September 2025",
    description: "We transformed a Lapa street into a block party to launch Verde Eterno — with live samba, street art, and a sustainable fashion workshop.",
    accent: "#1A6B2E",
    slug: "rio-block-party",
  },
  {
    title: "Paris Fashion Week",
    subtitle: "COUTURE COLLABORATION",
    date: "January 2026",
    description: "KAIZO partners with a Parisian atelier for a limited-edition fusion collection — Brazilian soul meets French craftsmanship.",
    accent: "#D4A017",
    slug: "paris-couture",
  },
];

export default function WorldPage() {
  return (
    <main className="min-h-screen bg-[#000000] pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-8">
        <nav className="flex items-center gap-2 text-[10px] md:text-[11px] text-[#555] font-condensed tracking-wider mb-12">
          <Link href="/" className="hover:text-white transition-colors">HOME</Link>
          <span>/</span>
          <span className="text-[#888]">WORLD</span>
        </nav>

        <div className="mb-16">
          <h1 className="text-5xl md:text-8xl font-black tracking-[0.03em] leading-none font-display"
            style={{ background: "linear-gradient(135deg, #444 0%, #CCC 30%, #FFF 50%, #CCC 70%, #333 100%)", backgroundSize: "200% 200%", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            WORLD
          </h1>
          <p className="mt-6 text-xs tracking-[0.3em] text-[#888] font-condensed font-medium">EVENTS. ACTIVATIONS. CULTURE.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#1A1A1A]">
          {events.map((event, i) => (
            <Link key={event.slug} href={`/world/${event.slug}`} className="group block bg-[#000000] p-10 md:p-14 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#333] to-transparent group-hover:via-[#888] transition-all duration-700" />
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#333] to-transparent group-hover:via-[#888] transition-all duration-700" />
              <div className="absolute top-0 left-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#333] to-transparent group-hover:via-[#888] transition-all duration-700" />
              <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#333] to-transparent group-hover:via-[#888] transition-all duration-700" />

              <div className="relative z-10">
                <span className="text-[10px] tracking-[0.2em] text-[#555] font-condensed">{String(i + 1).padStart(2, "0")}</span>
                <div className="mt-4 mb-6 w-16 h-[1px]" style={{ background: event.accent }} />
                <h2 className="text-2xl md:text-3xl font-bold text-white font-display tracking-wide group-hover:tracking-[0.05em] transition-all duration-500">{event.title}</h2>
                <p className="text-xs tracking-[0.25em] text-[#666] font-condensed font-medium mt-3">{event.subtitle}</p>
                <p className="text-[10px] text-[#555] font-condensed mt-1">{event.date}</p>
                <p className="mt-4 text-xs text-[#777] font-condensed leading-relaxed tracking-wide">{event.description}</p>
                <div className="mt-8 flex items-center gap-3">
                  <span className="text-[10px] tracking-[0.3em] text-[#555] group-hover:text-white transition-colors font-condensed">VIEW EVENT</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-[#555] group-hover:text-white group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </div>
              </div>

              <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full opacity-0 group-hover:opacity-[0.04] transition-all duration-700" style={{ background: `radial-gradient(circle, ${event.accent} 0%, transparent 70%)` }} />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
