"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { getCollection } from "@/lib/products";

export default function CollectionDetailPage() {
  const params = useParams();
  const { slug } = params as { slug: string };
  const collection = getCollection(slug);

  if (!collection) {
    return (
      <main className="min-h-screen bg-[#000000] pt-32 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-display font-bold text-white mb-4">Collection Not Found</h1>
          <Link href="/collections" className="text-xs tracking-[0.2em] text-[#888] border border-[#333] px-6 py-3 hover:border-white hover:text-white transition-all font-condensed font-semibold">BACK TO COLLECTIONS</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#000000] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <nav className="flex items-center gap-2 text-[10px] md:text-[11px] text-[#555] font-condensed tracking-wider mb-8">
          <Link href="/" className="hover:text-white transition-colors">HOME</Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-white transition-colors">COLLECTIONS</Link>
          <span>/</span>
          <span className="text-[#888]">{collection.name}</span>
        </nav>

        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-sm">🇧🇷</span>
            <h1 className="text-5xl md:text-7xl font-black tracking-[0.03em] leading-none font-display text-white">{collection.name}</h1>
          </div>
          <p className="text-xs tracking-[0.3em] text-[#888] font-condensed font-medium mb-3">{collection.subtitle}</p>
          <p className="text-xs text-[#666] font-condensed max-w-xl tracking-wide">{collection.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#1A1A1A]">
          {collection.products.map((product, i) => (
            <motion.div key={product.id} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15, duration: 0.5 }}>
              <Link href={`/collections/${slug}/${product.id}`} className="group block bg-[#000000] p-10 h-full flex flex-col relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#333] to-transparent group-hover:via-[#888] transition-all duration-700" />
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#333] to-transparent group-hover:via-[#888] transition-all duration-700" />
                <div className="absolute top-0 left-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#333] to-transparent group-hover:via-[#888] transition-all duration-700" />
                <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#333] to-transparent group-hover:via-[#888] transition-all duration-700" />

                <div className="aspect-[4/5] bg-gradient-to-br from-[#0A0A0A] to-[#111] border border-[#1A1A1A] group-hover:border-[#333] transition-all duration-500 flex items-center justify-center mb-6">
                  <div className="text-center">
                    <p className="text-[10px] tracking-[0.3em] text-[#444] font-condensed">KAIZO</p>
                    <div className="mt-3 w-12 h-0.5 bg-gradient-to-r from-transparent via-[#333] to-transparent mx-auto" />
                  </div>
                </div>

                <div className="flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-xl font-bold tracking-[0.08em] text-white font-display group-hover:tracking-[0.12em] transition-all duration-500">{product.name}</h2>
                    <span className="text-sm text-white font-condensed font-bold">${product.price}</span>
                  </div>
                  {product.originalPrice && <span className="text-[10px] text-[#666] line-through font-condensed self-end -mt-1">${product.originalPrice}</span>}
                  <p className="mt-3 text-[10px] text-[#555] font-condensed leading-relaxed tracking-wide line-clamp-2">{product.description}</p>
                  <div className="mt-4 flex gap-1">
                    {product.colors.map((c) => (
                      <span key={c.name} className="w-4 h-4 rounded-full border border-[#333]" style={{ background: c.hex }} title={c.name} />
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] text-[#666] font-condensed border border-[#1A1A1A] px-2 py-1">{product.rating}★</span>
                    <span className="text-[9px] text-[#444] font-condensed">({product.reviewCount})</span>
                  </div>
                  <span className="text-[10px] tracking-[0.3em] text-[#555] group-hover:text-white transition-colors font-condensed">VIEW</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
