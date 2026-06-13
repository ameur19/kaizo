"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getCollection, getProduct } from "@/lib/products";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/store";

export default function ProductPage() {
  const params = useParams();
  const { slug, productId } = params as { slug: string; productId: string };
  const collection = getCollection(slug);
  const product = getProduct(slug, productId);

  const { addItem, toggleWishlist, wishlist } = useCart();
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]?.name || "");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  if (!collection || !product) {
    return (
      <main className="min-h-screen bg-[#000000] pt-32 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-display font-bold text-white mb-4">Product Not Found</h1>
          <Link href="/collections" className="text-xs tracking-[0.2em] text-[#888] border border-[#333] px-6 py-3 hover:border-white hover:text-white transition-all font-condensed font-semibold">BACK TO COLLECTIONS</Link>
        </div>
      </main>
    );
  }

  const isWishlisted = wishlist.includes(product.id);
  const completeLook = collection.products.filter((p) => p.id !== product.id);

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addItem({
      id: `${product.id}-${selectedColor}-${selectedSize}`,
      name: product.name,
      price: product.price,
      image: product.images[0],
      color: selectedColor,
      size: selectedSize,
    });
  };

  return (
    <main className="min-h-screen bg-[#000000] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[10px] md:text-[11px] text-[#555] font-condensed tracking-wider mb-8">
          <Link href="/" className="hover:text-white transition-colors">HOME</Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-white transition-colors">COLLECTIONS</Link>
          <span>/</span>
          <Link href={`/collections/${slug}`} className="hover:text-white transition-colors text-[#888]">{collection.name}</Link>
          <span>/</span>
          <span className="text-[#666]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Image area */}
          <div className="flex gap-4">
            {/* Thumbnails */}
            <div className="hidden md:flex flex-col gap-3 w-20">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setActiveImage(i)} className={`w-20 h-24 bg-[#0A0A0A] border ${activeImage === i ? 'border-[#888]' : 'border-[#1A1A1A]'} flex items-center justify-center transition-all hover:border-[#555]`}>
                  <span className="text-[7px] text-[#444] tracking-wider font-condensed">KAIZO</span>
                </button>
              ))}
            </div>
            {/* Main image */}
            <div className="flex-1 aspect-[4/5] bg-gradient-to-br from-[#0A0A0A] to-[#111] border border-[#1A1A1A] relative flex items-center justify-center group">
              <span className="text-[8px] text-[#444] tracking-widest font-condensed absolute top-4 left-4">KAIZO // {product.collection.toUpperCase().replace(/ /g, "-")}</span>
              <div className="text-center">
                <p className="text-xs tracking-[0.25em] text-[#555] font-condensed animate-pulse">DRAG TO ROTATE</p>
                <div className="mt-4 w-12 h-0.5 bg-gradient-to-r from-transparent via-[#444] to-transparent mx-auto" />
              </div>
            </div>
          </div>

          {/* Product info */}
          <div className="space-y-6">
            <div>
              <p className="text-[10px] tracking-[0.3em] text-[#666] font-condensed font-medium">{product.collection}</p>
              <h1 className="text-3xl md:text-4xl font-bold text-white font-display tracking-wide mt-1">{product.name}</h1>
              <div className="flex items-center gap-4 mt-3">
                <span className="text-2xl text-white font-condensed font-bold">${product.price}</span>
                {product.originalPrice && <span className="text-sm text-[#666] line-through font-condensed">${product.originalPrice}</span>}
                <div className="flex items-center gap-1 ml-2">
                  {[1,2,3,4,5].map((s) => (
                    <svg key={s} xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill={s <= Math.round(product.rating) ? "#D4A017" : "#333"}>
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-[10px] text-[#666] font-condensed ml-1">({product.reviewCount})</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#777] font-condensed leading-relaxed tracking-wide">{product.description}</p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-2">
              {product.features.map((f, i) => (
                <div key={i} className="flex items-center gap-2 text-[10px] text-[#666] font-condensed">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-[#7FBF3F] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  <span>{f}</span>
                </div>
              ))}
            </div>

            {/* Color swatches */}
            <div>
              <p className="text-[10px] tracking-[0.2em] text-[#666] font-condensed mb-3">COLOR: <span className="text-white">{selectedColor}</span></p>
              <div className="flex gap-3">
                {product.colors.map((c) => (
                  <button key={c.name} onClick={() => setSelectedColor(c.name)} className={`w-10 h-10 rounded-full border-2 transition-all ${selectedColor === c.name ? 'border-white scale-110' : 'border-[#333] hover:border-[#666]'}`} style={{ background: c.hex }} title={c.name} />
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] tracking-[0.2em] text-[#666] font-condensed">SIZE: <span className="text-white">{selectedSize || "SELECT"}</span></p>
                <button onClick={() => setSizeGuideOpen(true)} className="text-[10px] text-[#888] hover:text-white underline underline-offset-2 font-condensed transition-colors">SIZE GUIDE</button>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {product.sizes.map((s) => (
                  <button key={s.label} disabled={!s.available} onClick={() => s.available && setSelectedSize(s.label)} className={`py-3 text-xs font-condensed font-semibold transition-all border ${selectedSize === s.label ? 'border-white bg-white/10 text-white' : s.available ? 'border-[#2A2A2A] text-[#888] hover:border-[#666] hover:text-white' : 'border-[#1A1A1A] text-[#333] line-through cursor-not-allowed'}`}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Add to cart */}
            <div className="flex items-center gap-6">
              <div className="flex items-center border border-[#2A2A2A]">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 text-xs text-[#888] hover:text-white hover:bg-[#1A1A1A] transition-all font-condensed">−</button>
                <span className="px-4 py-3 text-xs text-white font-condensed border-x border-[#2A2A2A] min-w-[40px] text-center">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-3 text-xs text-[#888] hover:text-white hover:bg-[#1A1A1A] transition-all font-condensed">+</button>
              </div>
              <button onClick={handleAddToCart} disabled={!selectedSize} className="flex-1 text-xs tracking-[0.2em] bg-[#0D4A1A] text-white py-4 hover:bg-[#1A6B2E] transition-all font-condensed font-semibold disabled:opacity-30 disabled:cursor-not-allowed relative overflow-hidden group">
                ADD TO CART
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </button>
              <button onClick={() => toggleWishlist(product.id)} className="p-4 border border-[#2A2A2A] text-[#888] hover:text-white hover:border-white transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill={isWishlisted ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#1A1A1A]">
              {[
                { icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z", label: "Secure Checkout", sub: "SSL Encrypted" },
                { icon: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4", label: "Free Shipping", sub: "Orders $200+" },
                { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", label: "30-Day Returns", sub: "No questions asked" },
              ].map((badge, i) => (
                <div key={i} className="text-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#555] mx-auto mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d={badge.icon} /></svg>
                  <p className="text-[9px] text-[#666] font-condensed font-semibold tracking-wider">{badge.label}</p>
                  <p className="text-[8px] text-[#444] font-condensed">{badge.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Complete the Look */}
        {completeLook.length > 0 && (
          <div className="mt-20 pt-12 border-t border-[#1A1A1A]">
            <h2 className="text-xl font-bold text-white font-display tracking-[0.15em] mb-8">COMPLETE THE LOOK</h2>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin">
              {completeLook.map((p) => (
                <Link key={p.id} href={`/collections/${slug}/${p.id}`} className="flex-shrink-0 w-64 group">
                  <div className="aspect-[3/4] bg-gradient-to-br from-[#0A0A0A] to-[#111] border border-[#1A1A1A] group-hover:border-[#333] transition-all duration-500 flex items-center justify-center mb-4">
                    <span className="text-[8px] text-[#444] tracking-wider font-condensed">KAIZO</span>
                  </div>
                  <p className="text-xs text-[#888] font-condensed font-semibold tracking-wide truncate group-hover:text-white transition-colors">{p.name}</p>
                  <p className="text-[10px] text-[#666] font-condensed tracking-wide">${p.price}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {sizeGuideOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/80 z-50" onClick={() => setSizeGuideOpen(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="fixed inset-x-4 top-[10%] max-w-lg mx-auto bg-[#0A0A0A] border border-[#2A2A2A] z-50 p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm tracking-[0.25em] text-white font-display font-bold">SIZE GUIDE</h3>
                <button onClick={() => setSizeGuideOpen(false)} className="text-[#666] hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-[10px] font-condensed">
                  <thead>
                    <tr className="border-b border-[#2A2A2A]">
                      <th className="text-left py-3 pr-4 text-[#888] tracking-wider font-semibold">Size</th>
                      <th className="text-left py-3 pr-4 text-[#888] tracking-wider font-semibold">Chest (in)</th>
                      <th className="text-left py-3 pr-4 text-[#888] tracking-wider font-semibold">Length (in)</th>
                      <th className="text-left py-3 pr-4 text-[#888] tracking-wider font-semibold">Waist (in)</th>
                      <th className="text-left py-3 text-[#888] tracking-wider font-semibold">Shoulder (in)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.sizeGuide.map((row) => (
                      <tr key={row.label} className="border-b border-[#1A1A1A]">
                        <td className="py-3 pr-4 text-white font-semibold">{row.label}</td>
                        <td className="py-3 pr-4 text-[#666]">{row.chest}</td>
                        <td className="py-3 pr-4 text-[#666]">{row.length}</td>
                        <td className="py-3 pr-4 text-[#666]">{row.waist}</td>
                        <td className="py-3 text-[#666]">{row.shoulder}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-[9px] text-[#555] font-condensed tracking-wide">Measurements may vary by style. If between sizes, size up for a relaxed fit.</p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
