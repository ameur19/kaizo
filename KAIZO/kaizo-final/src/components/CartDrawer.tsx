"use client";
import { useCart } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function CartDrawer() {
  const { items, cartOpen, setCartOpen, totalPrice, removeItem, updateQuantity } = useCart();

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 z-[60]" onClick={() => setCartOpen(false)} />
          <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 300 }} className="fixed top-0 right-0 bottom-0 w-full max-w-[420px] bg-[#0A0A0A] border-l border-[#1A1A1A] z-[70] flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-[#1A1A1A]">
              <h2 className="text-lg tracking-[0.25em] text-white font-display font-bold">CART</h2>
              <button onClick={() => setCartOpen(false)} className="text-[#666] hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8">
                <p className="text-sm text-[#666] font-condensed tracking-widest mb-4">YOUR CART IS EMPTY</p>
                <Link href="/collections" onClick={() => setCartOpen(false)} className="text-xs tracking-[0.2em] text-[#888] border border-[#333] px-6 py-3 hover:border-white hover:text-white transition-all font-condensed font-semibold">SHOP COLLECTIONS</Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-6 space-y-5">
                  {items.map((item) => (
                    <div key={`${item.id}-${item.color}-${item.size}`} className="flex gap-4 pb-5 border-b border-[#1A1A1A]">
                      <div className="w-20 h-24 bg-[#111] border border-[#1A1A1A] flex items-center justify-center flex-shrink-0">
                        <span className="text-[8px] text-[#444] tracking-wider font-condensed">KAIZO</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm text-white font-condensed font-bold tracking-wide truncate">{item.name}</h3>
                        <p className="text-xs text-[#666] font-condensed mt-0.5">{item.color} / {item.size}</p>
                        <p className="text-sm text-white font-condensed font-semibold mt-1">${item.price}</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-[#2A2A2A]">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1.5 text-xs text-[#888] hover:text-white hover:bg-[#1A1A1A] transition-all">−</button>
                            <span className="px-3 py-1.5 text-xs text-white font-condensed border-x border-[#2A2A2A]">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1.5 text-xs text-[#888] hover:text-white hover:bg-[#1A1A1A] transition-all">+</button>
                          </div>
                          <button onClick={() => removeItem(item.id)} className="text-[9px] tracking-wider text-[#555] hover:text-[#8B1A1A] transition-colors font-condensed">REMOVE</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#1A1A1A] p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-widest text-[#888] font-condensed">SUBTOTAL</span>
                    <span className="text-lg text-white font-condensed font-bold">${totalPrice.toFixed(2)}</span>
                  </div>
                  <p className="text-[10px] text-[#555] font-condensed tracking-wide">Shipping & taxes calculated at checkout</p>
                  <Link href="/checkout" onClick={() => setCartOpen(false)} className="block w-full text-center text-xs tracking-[0.2em] bg-[#0D4A1A] text-white py-4 hover:bg-[#1A6B2E] transition-all font-condensed font-semibold">CHECKOUT</Link>
                  <button onClick={() => setCartOpen(false)} className="block w-full text-center text-[10px] tracking-[0.2em] text-[#666] hover:text-white transition-colors font-condensed">CONTINUE SHOPPING</button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
