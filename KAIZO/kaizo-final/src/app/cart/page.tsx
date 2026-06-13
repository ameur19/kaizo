"use client";
import Link from "next/link";
import { useCart } from "@/lib/store";

export default function CartPage() {
  const { items, totalPrice, removeItem, updateQuantity } = useCart();

  return (
    <main className="min-h-screen bg-[#000000] pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-10">
          <h1 className="text-5xl md:text-7xl font-black tracking-[0.03em] leading-none font-display"
            style={{ background: "linear-gradient(135deg, #444 0%, #CCC 30%, #FFF 50%, #CCC 70%, #333 100%)", backgroundSize: "200% 200%", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            CART
          </h1>
          <p className="mt-3 text-xs tracking-[0.3em] text-[#888] font-condensed font-medium">{items.length} {items.length === 1 ? "ITEM" : "ITEMS"}</p>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-20 space-y-6">
            <p className="text-sm text-[#666] font-condensed tracking-widest">YOUR CART IS EMPTY</p>
            <Link href="/collections" className="inline-block text-xs tracking-[0.2em] text-[#888] border border-[#333] px-8 py-4 hover:border-white hover:text-white transition-all font-condensed font-semibold">SHOP COLLECTIONS</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={`${item.id}-${item.color}-${item.size}`} className="flex gap-6 p-6 border border-[#1A1A1A] bg-[#0A0A0A]">
                  <div className="w-24 h-28 bg-[#111] border border-[#1A1A1A] flex items-center justify-center flex-shrink-0">
                    <span className="text-[8px] text-[#444] tracking-wider font-condensed">KAIZO</span>
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm text-white font-condensed font-bold tracking-wide">{item.name}</h3>
                      <p className="text-xs text-[#666] font-condensed mt-1">{item.color} / {item.size}</p>
                      <p className="text-base text-white font-condensed font-bold mt-2">${item.price}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-[#2A2A2A]">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-4 py-2 text-xs text-[#888] hover:text-white hover:bg-[#1A1A1A] transition-all font-condensed">−</button>
                        <span className="px-4 py-2 text-xs text-white font-condensed border-x border-[#2A2A2A]">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-4 py-2 text-xs text-[#888] hover:text-white hover:bg-[#1A1A1A] transition-all font-condensed">+</button>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-[9px] tracking-wider text-[#555] hover:text-[#8B1A1A] transition-colors font-condensed">REMOVE</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border border-[#1A1A1A] bg-[#0A0A0A] p-8 h-fit sticky top-28">
              <h3 className="text-sm tracking-[0.25em] text-white font-condensed font-bold mb-6">ORDER SUMMARY</h3>
              <div className="space-y-3 text-xs text-[#888] font-condensed">
                <div className="flex justify-between"><span>Subtotal</span><span className="text-white">${totalPrice.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span className="text-[#555]">Calculated at checkout</span></div>
                <div className="flex justify-between"><span>Tax</span><span className="text-[#555]">Calculated at checkout</span></div>
                <div className="border-t border-[#1A1A1A] pt-3 flex justify-between text-sm text-white font-semibold">
                  <span>Total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>
              <Link href="/checkout" className="block w-full text-center text-xs tracking-[0.2em] bg-[#0D4A1A] text-white py-4 mt-6 hover:bg-[#1A6B2E] transition-all font-condensed font-semibold">CHECKOUT</Link>
              <Link href="/collections" className="block w-full text-center text-[10px] tracking-[0.2em] text-[#666] py-3 mt-2 hover:text-white transition-colors font-condensed">CONTINUE SHOPPING</Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
