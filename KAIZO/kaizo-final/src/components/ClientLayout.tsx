"use client";
import { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import { CartProvider } from "@/lib/store";

const sections = [
  { num: "01", path: "/", label: "Home" },
  { num: "02", path: "/collections", label: "Collections" },
  { num: "03", path: "/world", label: "World" },
  { num: "04", path: "/about", label: "About" },
  { num: "05", path: "/journal", label: "Journal" },
  { num: "06", path: "/contact", label: "Contact" },
];

export default function ClientLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <CartProvider>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />

      {/* Fixed section navigation */}
      <div className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 flex-col items-center gap-2 z-50">
        <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-[#444] to-transparent" />
        {sections.map((s) => (
          <Link key={s.num} href={s.path} className={`text-xs font-condensed font-semibold tracking-wider transition-all duration-300 ${pathname===s.path?'text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.3)] scale-110':'text-[#444] hover:text-[#888]'}`}>
            {s.num}
          </Link>
        ))}
        <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-[#444] to-transparent" />
      </div>
    </CartProvider>
  );
}
