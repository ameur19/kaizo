"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/store";

type Step = "info" | "shipping" | "payment" | "confirm";

export default function CheckoutPage() {
  const { items, totalPrice } = useCart();
  const [step, setStep] = useState<Step>("info");
  const [confirmed, setConfirmed] = useState(false);
  const [orderId, setOrderId] = useState("");

  const [customer, setCustomer] = useState({ firstName: "", lastName: "", email: "", phone: "" });
  const [shipping, setShipping] = useState({ address: "", city: "", state: "", zip: "", country: "US" });
  const [payment, setPayment] = useState({ method: "stripe", cardNumber: "", exp: "", cvc: "" });

  const steps = [
    { key: "info" as Step, label: "Customer Info", number: 1 },
    { key: "shipping" as Step, label: "Shipping", number: 2 },
    { key: "payment" as Step, label: "Payment", number: 3 },
    { key: "confirm" as Step, label: "Confirm", number: 4 },
  ];

  const currentStepIndex = steps.findIndex((s) => s.key === step);

  const handlePlaceOrder = () => {
    setOrderId("KZ-" + Date.now().toString(36).toUpperCase() + "-BR");
    setConfirmed(true);
  };

  if (items.length === 0 && !confirmed) {
    return (
      <main className="min-h-screen bg-[#000000] pt-32 px-8">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <h1 className="text-4xl font-display font-bold text-white">CHECKOUT</h1>
          <p className="text-sm text-[#666] font-condensed tracking-widest">YOUR CART IS EMPTY</p>
          <Link href="/collections" className="inline-block text-xs tracking-[0.2em] text-[#888] border border-[#333] px-8 py-4 hover:border-white hover:text-white transition-all font-condensed font-semibold">SHOP COLLECTIONS</Link>
        </div>
      </main>
    );
  }

  if (confirmed) {
    return (
      <main className="min-h-screen bg-[#000000] pt-32 pb-20">
        <div className="max-w-2xl mx-auto px-8 text-center space-y-8">
          <div className="w-20 h-20 rounded-full bg-[#0D4A1A] flex items-center justify-center mx-auto">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white font-display tracking-wide">THANK YOU</h1>
            <p className="text-xs tracking-[0.3em] text-[#888] font-condensed mt-2">YOUR ORDER IS CONFIRMED</p>
          </div>
          <div className="border border-[#1A1A1A] bg-[#0A0A0A] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#888] font-condensed tracking-wider">Order ID</span>
              <span className="text-sm text-white font-condensed font-bold">{orderId}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#888] font-condensed tracking-wider">Email</span>
              <span className="text-xs text-white font-condensed">{customer.email}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#888] font-condensed tracking-wider">Total</span>
              <span className="text-base text-white font-condensed font-bold">${totalPrice.toFixed(2)}</span>
            </div>
          </div>
          <p className="text-[10px] text-[#555] font-condensed tracking-wide">A confirmation email has been sent to {customer.email}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/order-tracking" className="text-xs tracking-[0.2em] text-white bg-[#0D4A1A] px-8 py-4 hover:bg-[#1A6B2E] transition-all font-condensed font-semibold">TRACK ORDER</Link>
            <Link href="/collections" className="text-xs tracking-[0.2em] text-[#888] border border-[#333] px-8 py-4 hover:border-white hover:text-white transition-all font-condensed font-semibold">CONTINUE SHOPPING</Link>
          </div>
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
          <Link href="/cart" className="hover:text-white transition-colors">CART</Link>
          <span>/</span>
          <span className="text-[#888]">CHECKOUT</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h1 className="text-4xl md:text-6xl font-black tracking-[0.03em] leading-none font-display mb-10"
              style={{ background: "linear-gradient(135deg, #444 0%, #CCC 30%, #FFF 50%, #CCC 70%, #333 100%)", backgroundSize: "200% 200%", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              CHECKOUT
            </h1>

            {/* Steps */}
            <div className="flex items-center gap-4 mb-10">
              {steps.map((s, i) => (
                <div key={s.key} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-condensed font-bold transition-all ${i <= currentStepIndex ? 'bg-white text-black' : 'bg-[#1A1A1A] text-[#555]'}`}>{s.number}</div>
                  <span className={`text-[10px] tracking-wider font-condensed ${i <= currentStepIndex ? 'text-white' : 'text-[#555]'}`}>{s.label}</span>
                  {i < steps.length - 1 && <div className={`w-8 h-[1px] ${i < currentStepIndex ? 'bg-white' : 'bg-[#2A2A2A]'}`} />}
                </div>
              ))}
            </div>

            <div className="border border-[#1A1A1A] bg-[#0A0A0A] p-8">
              <AnimatePresence mode="wait">
                {step === "info" && (
                  <motion.div key="info" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                    <h2 className="text-sm tracking-[0.25em] text-white font-condensed font-bold mb-6">CUSTOMER INFORMATION</h2>
                    <div className="grid grid-cols-2 gap-4">
                      {[{ label: "First Name", key: "firstName" }, { label: "Last Name", key: "lastName" }].map((f) => (
                        <div key={f.key}>
                          <p className="text-[10px] text-[#666] font-condensed tracking-wider mb-1">{f.label}</p>
                          <input type="text" value={(customer as any)[f.key]} onChange={(e) => setCustomer({ ...customer, [f.key]: e.target.value })} className="w-full bg-[#111] border border-[#2A2A2A] px-4 py-3 text-xs text-white placeholder-[#555] outline-none focus:border-[#666] transition-colors font-condensed" placeholder={f.label} />
                        </div>
                      ))}
                    </div>
                    {[{ label: "Email", key: "email", type: "email" }, { label: "Phone (Optional)", key: "phone", type: "tel" }].map((f) => (
                      <div key={f.key}>
                        <p className="text-[10px] text-[#666] font-condensed tracking-wider mb-1">{f.label}</p>
                        <input type={f.type} value={(customer as any)[f.key]} onChange={(e) => setCustomer({ ...customer, [f.key]: e.target.value })} className="w-full bg-[#111] border border-[#2A2A2A] px-4 py-3 text-xs text-white placeholder-[#555] outline-none focus:border-[#666] transition-colors font-condensed" placeholder={f.label} />
                      </div>
                    ))}
                    <button onClick={() => setStep("shipping")} className="text-xs tracking-[0.2em] bg-[#0D4A1A] text-white px-8 py-4 hover:bg-[#1A6B2E] transition-all font-condensed font-semibold">CONTINUE TO SHIPPING</button>
                  </motion.div>
                )}

                {step === "shipping" && (
                  <motion.div key="shipping" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                    <h2 className="text-sm tracking-[0.25em] text-white font-condensed font-bold mb-6">SHIPPING ADDRESS</h2>
                    <div>
                      <p className="text-[10px] text-[#666] font-condensed tracking-wider mb-1">Address</p>
                      <input type="text" value={shipping.address} onChange={(e) => setShipping({ ...shipping, address: e.target.value })} className="w-full bg-[#111] border border-[#2A2A2A] px-4 py-3 text-xs text-white placeholder-[#555] outline-none focus:border-[#666] transition-colors font-condensed" placeholder="Street address" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[{ label: "City", key: "city" }, { label: "State", key: "state" }].map((f) => (
                        <div key={f.key}>
                          <p className="text-[10px] text-[#666] font-condensed tracking-wider mb-1">{f.label}</p>
                          <input type="text" value={(shipping as any)[f.key]} onChange={(e) => setShipping({ ...shipping, [f.key]: e.target.value })} className="w-full bg-[#111] border border-[#2A2A2A] px-4 py-3 text-xs text-white placeholder-[#555] outline-none focus:border-[#666] transition-colors font-condensed" placeholder={f.label} />
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[10px] text-[#666] font-condensed tracking-wider mb-1">ZIP Code</p>
                        <input type="text" value={shipping.zip} onChange={(e) => setShipping({ ...shipping, zip: e.target.value })} className="w-full bg-[#111] border border-[#2A2A2A] px-4 py-3 text-xs text-white placeholder-[#555] outline-none focus:border-[#666] transition-colors font-condensed" placeholder="ZIP" />
                      </div>
                      <div>
                        <p className="text-[10px] text-[#666] font-condensed tracking-wider mb-1">Country</p>
                        <select value={shipping.country} onChange={(e) => setShipping({ ...shipping, country: e.target.value })} className="w-full bg-[#111] border border-[#2A2A2A] px-4 py-3 text-xs text-[#888] outline-none focus:border-[#666] transition-colors font-condensed">
                          <option value="US">United States</option>
                          <option value="BR">Brazil</option>
                          <option value="JP">Japan</option>
                          <option value="FR">France</option>
                          <option value="UK">United Kingdom</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <button onClick={() => setStep("info")} className="text-xs tracking-[0.2em] text-[#888] border border-[#333] px-8 py-4 hover:border-white hover:text-white transition-all font-condensed font-semibold">BACK</button>
                      <button onClick={() => setStep("payment")} className="text-xs tracking-[0.2em] bg-[#0D4A1A] text-white px-8 py-4 hover:bg-[#1A6B2E] transition-all font-condensed font-semibold">CONTINUE TO PAYMENT</button>
                    </div>
                  </motion.div>
                )}

                {step === "payment" && (
                  <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                    <h2 className="text-sm tracking-[0.25em] text-white font-condensed font-bold mb-6">PAYMENT METHOD</h2>
                    <div className="flex gap-4 mb-6">
                      {[
                        { key: "stripe", label: "Credit Card", desc: "Visa / MC / Amex" },
                        { key: "paypal", label: "PayPal", desc: "Fast & secure" },
                      ].map((m) => (
                        <button key={m.key} onClick={() => setPayment({ ...payment, method: m.key })} className={`flex-1 p-4 border text-left transition-all ${payment.method === m.key ? 'border-white bg-white/5' : 'border-[#2A2A2A] hover:border-[#555]'}`}>
                          <p className="text-xs text-white font-condensed font-semibold tracking-wide">{m.label}</p>
                          <p className="text-[9px] text-[#666] font-condensed mt-1">{m.desc}</p>
                        </button>
                      ))}
                    </div>
                    {payment.method === "stripe" && (
                      <div className="space-y-4">
                        <div>
                          <p className="text-[10px] text-[#666] font-condensed tracking-wider mb-1">Card Number</p>
                          <input type="text" value={payment.cardNumber} onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value })} className="w-full bg-[#111] border border-[#2A2A2A] px-4 py-3 text-xs text-white placeholder-[#555] outline-none focus:border-[#666] transition-colors font-condensed" placeholder="4242 4242 4242 4242" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-[10px] text-[#666] font-condensed tracking-wider mb-1">Expiry</p>
                            <input type="text" value={payment.exp} onChange={(e) => setPayment({ ...payment, exp: e.target.value })} className="w-full bg-[#111] border border-[#2A2A2A] px-4 py-3 text-xs text-white placeholder-[#555] outline-none focus:border-[#666] transition-colors font-condensed" placeholder="MM/YY" />
                          </div>
                          <div>
                            <p className="text-[10px] text-[#666] font-condensed tracking-wider mb-1">CVC</p>
                            <input type="text" value={payment.cvc} onChange={(e) => setPayment({ ...payment, cvc: e.target.value })} className="w-full bg-[#111] border border-[#2A2A2A] px-4 py-3 text-xs text-white placeholder-[#555] outline-none focus:border-[#666] transition-colors font-condensed" placeholder="123" />
                          </div>
                        </div>
                      </div>
                    )}
                    {payment.method === "paypal" && (
                      <p className="text-xs text-[#666] font-condensed">You will be redirected to PayPal to complete your payment.</p>
                    )}
                    <div className="flex gap-4">
                      <button onClick={() => setStep("shipping")} className="text-xs tracking-[0.2em] text-[#888] border border-[#333] px-8 py-4 hover:border-white hover:text-white transition-all font-condensed font-semibold">BACK</button>
                      <button onClick={() => setStep("confirm")} className="text-xs tracking-[0.2em] bg-[#0D4A1A] text-white px-8 py-4 hover:bg-[#1A6B2E] transition-all font-condensed font-semibold">REVIEW ORDER</button>
                    </div>
                  </motion.div>
                )}

                {step === "confirm" && (
                  <motion.div key="confirm" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                    <h2 className="text-sm tracking-[0.25em] text-white font-condensed font-bold mb-6">CONFIRM ORDER</h2>
                    <div className="space-y-4 text-xs font-condensed">
                      <div className="border border-[#1A1A1A] p-4">
                        <p className="text-[9px] tracking-[0.2em] text-[#666] font-semibold mb-2">CUSTOMER</p>
                        <p className="text-white">{customer.firstName} {customer.lastName}</p>
                        <p className="text-[#888]">{customer.email}</p>
                        <p className="text-[#888]">{customer.phone}</p>
                      </div>
                      <div className="border border-[#1A1A1A] p-4">
                        <p className="text-[9px] tracking-[0.2em] text-[#666] font-semibold mb-2">SHIPPING</p>
                        <p className="text-white">{shipping.address}</p>
                        <p className="text-[#888]">{shipping.city}, {shipping.state} {shipping.zip}</p>
                        <p className="text-[#888]">{shipping.country}</p>
                      </div>
                      <div className="border border-[#1A1A1A] p-4">
                        <p className="text-[9px] tracking-[0.2em] text-[#666] font-semibold mb-2">PAYMENT</p>
                        <p className="text-white capitalize">{payment.method === "stripe" ? "Credit Card" : "PayPal"}</p>
                        {payment.method === "stripe" && <p className="text-[#888]">**** {payment.cardNumber.slice(-4)}</p>}
                      </div>
                      <div className="border border-[#1A1A1A] p-4">
                        <p className="text-[9px] tracking-[0.2em] text-[#666] font-semibold mb-2">ITEMS</p>
                        {items.map((item) => (
                          <div key={item.id} className="flex justify-between py-1"><span className="text-white">{item.name} × {item.quantity}</span><span className="text-[#888]">${(item.price * item.quantity).toFixed(2)}</span></div>
                        ))}
                        <div className="border-t border-[#1A1A1A] mt-2 pt-2 flex justify-between font-bold"><span className="text-white">Total</span><span className="text-white">${totalPrice.toFixed(2)}</span></div>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <button onClick={() => setStep("payment")} className="text-xs tracking-[0.2em] text-[#888] border border-[#333] px-8 py-4 hover:border-white hover:text-white transition-all font-condensed font-semibold">BACK</button>
                      <button onClick={handlePlaceOrder} className="text-xs tracking-[0.2em] bg-[#0D4A1A] text-white px-8 py-4 hover:bg-[#1A6B2E] transition-all font-condensed font-semibold">PLACE ORDER</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Order summary sidebar */}
          <div className="border border-[#1A1A1A] bg-[#0A0A0A] p-8 h-fit sticky top-28">
            <h3 className="text-sm tracking-[0.25em] text-white font-condensed font-bold mb-6">ORDER SUMMARY</h3>
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 pb-4 border-b border-[#1A1A1A]">
                  <div className="w-14 h-16 bg-[#111] border border-[#1A1A1A] flex items-center justify-center flex-shrink-0">
                    <span className="text-[7px] text-[#444] font-condensed">KZ</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-white font-condensed font-semibold truncate">{item.name}</p>
                    <p className="text-[9px] text-[#666] font-condensed">{item.color} / {item.size} × {item.quantity}</p>
                    <p className="text-xs text-white font-condensed font-bold mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-2 text-xs text-[#888] font-condensed">
              <div className="flex justify-between"><span>Subtotal</span><span className="text-white">${totalPrice.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span className="text-[#555]">Calculated</span></div>
              <div className="flex justify-between"><span>Tax</span><span className="text-[#555]">Calculated</span></div>
              <div className="border-t border-[#1A1A1A] pt-2 flex justify-between text-sm font-bold"><span className="text-white">Total</span><span className="text-white">${totalPrice.toFixed(2)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
