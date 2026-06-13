"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/store";

const navLinks = [
  { name: "HOME", path: "/" }, { name: "COLLECTIONS", path: "/collections" },
  { name: "ABOUT", path: "/about" }, { name: "WORLD", path: "/world" },
  { name: "JOURNAL", path: "/journal" }, { name: "CONTACT", path: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState("EN");
  const { totalItems, setCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-[rgba(0,0,0,0.95)] backdrop-blur-md border-b border-[#1A1A1A]" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="relative z-10 group flex items-center gap-2">
            <img src="/logo-nav.png" alt="KAIZO" className="h-10 md:h-12 w-auto object-contain drop-shadow-[0_0_10px_rgba(255,255,255,0.15)]" />
            <p className="text-[7px] tracking-[0.4em] text-[#666] font-jp mt-1 group-hover:text-[#888] transition-colors">改善</p>
          </Link>

          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link key={link.path} href={link.path} className="text-xs tracking-[0.2em] text-[#888] hover:text-white transition-colors duration-200 font-condensed font-semibold">{link.name}</Link>
            ))}
          </div>

          <div className="flex items-center gap-5">
            <div className="relative hidden md:block">
              <button onClick={() => setLangOpen(!langOpen)} className="flex items-center gap-1 text-xs text-[#888] hover:text-white transition-colors font-condensed">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span>{lang}</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} className="absolute top-full right-0 mt-2 w-36 bg-[#111] border border-[#2A2A2A] rounded-sm shadow-lg">
                    {["EN ENGLISH","FR FRANÇAIS","AR العربية"].map((l) => (
                      <button key={l} onClick={() => { setLang(l.split(" ")[0]); setLangOpen(false); }} className="block w-full text-left px-4 py-3 text-xs text-[#CCC] hover:bg-[#1A1A1A] font-condensed transition-colors">{l}</button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button onClick={() => setCartOpen(true)} className="text-xs text-[#888] hover:text-white transition-colors font-condensed font-semibold tracking-wider">CART ({totalItems})</button>

            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-[#888] hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-[#1A1A1A]">
            <div className="px-8 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link key={link.path} href={link.path} onClick={() => setMobileOpen(false)} className="text-lg tracking-[0.2em] text-[#888] hover:text-white transition-colors font-display">{link.name}</Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
