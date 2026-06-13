import Link from "next/link";

const posts = [
  {
    title: "The Making of Favela Phantom",
    excerpt: "Behind the scenes of our tactical darkwear collection shot in Rio&apos;s iconic hillside communities.",
    date: "March 15, 2025",
    category: "Behind the Seams",
    slug: "making-of-favela-phantom",
    accent: "#C0C0C0",
  },
  {
    title: "Kaizen: The Philosophy Behind the Brand",
    excerpt: "How the Japanese concept of continuous improvement shapes every stitch we make.",
    date: "April 2, 2025",
    category: "Culture",
    slug: "kaizen-philosophy",
    accent: "#7FBF3F",
  },
  {
    title: "Rio Ronin: East Meets West",
    excerpt: "Exploring the fusion of samurai aesthetics with Brazilian street culture in our latest collection.",
    date: "May 20, 2025",
    category: "Collections",
    slug: "rio-ronin-east-west",
    accent: "#8B1A1A",
  },
  {
    title: "Sustainable Style: Verde Eterno&apos;s Eco Mission",
    excerpt: "How we&apos;re reducing our carbon footprint while keeping the streets fresh.",
    date: "June 10, 2025",
    category: "Sustainability",
    slug: "verde-eterno-eco",
    accent: "#1A6B2E",
  },
];

export default function JournalPage() {
  return (
    <main className="min-h-screen bg-[#000000] pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-8">
        <nav className="flex items-center gap-2 text-[10px] md:text-[11px] text-[#555] font-condensed tracking-wider mb-12">
          <Link href="/" className="hover:text-white transition-colors">HOME</Link>
          <span>/</span>
          <span className="text-[#888]">JOURNAL</span>
        </nav>

        <div className="mb-16">
          <h1 className="text-5xl md:text-8xl font-black tracking-[0.03em] leading-none font-display"
            style={{ background: "linear-gradient(135deg, #444 0%, #CCC 30%, #FFF 50%, #CCC 70%, #333 100%)", backgroundSize: "200% 200%", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            JOURNAL
          </h1>
          <p className="mt-6 text-xs tracking-[0.3em] text-[#888] font-condensed font-medium">STORIES. CULTURE. DISPATCHES.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#1A1A1A]">
          {posts.map((post, i) => (
            <Link key={post.slug} href={`/journal/${post.slug}`} className="group block bg-[#000000] p-10 md:p-14 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#333] to-transparent group-hover:via-[#888] transition-all duration-700" />
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#333] to-transparent group-hover:via-[#888] transition-all duration-700" />
              <div className="absolute top-0 left-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#333] to-transparent group-hover:via-[#888] transition-all duration-700" />
              <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#333] to-transparent group-hover:via-[#888] transition-all duration-700" />

              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-[1px]" style={{ background: post.accent }} />
                  <span className="text-[9px] tracking-[0.25em] font-condensed font-medium" style={{ color: post.accent }}>{post.category}</span>
                  <span className="text-[9px] text-[#555] font-condensed">{post.date}</span>
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-white font-display tracking-wide group-hover:tracking-[0.03em] transition-all duration-500">{post.title}</h2>
                <p className="mt-4 text-xs text-[#777] font-condensed leading-relaxed tracking-wide flex-1">{post.excerpt}</p>
                <div className="mt-6 flex items-center gap-2">
                  <span className="text-[10px] tracking-[0.3em] text-[#555] group-hover:text-white transition-colors font-condensed">READ MORE</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-[#555] group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </div>
              </div>

              <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full opacity-0 group-hover:opacity-[0.04] transition-all duration-700" style={{ background: `radial-gradient(circle, ${post.accent} 0%, transparent 70%)` }} />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
