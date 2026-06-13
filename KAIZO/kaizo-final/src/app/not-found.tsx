import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#000000]">
      <div className="text-center space-y-6 px-8">
        <h1 className="text-8xl font-black tracking-[0.05em] leading-none font-display"
          style={{ background: "linear-gradient(135deg, #444 0%, #CCC 30%, #FFF 50%, #CCC 70%, #333 100%)", backgroundSize: "200% 200%", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          404
        </h1>
        <p className="text-xs tracking-[0.3em] text-[#888] font-condensed font-medium">THIS PAGE DOES NOT EXIST</p>
        <p className="text-[10px] tracking-[0.2em] text-[#666] font-condensed">Lost in the favelas?</p>
        <Link href="/" className="inline-block text-xs tracking-[0.2em] text-[#888] border border-[#333] px-8 py-4 hover:border-white hover:text-white transition-all font-condensed font-semibold">RETURN HOME</Link>
      </div>
    </div>
  );
}
