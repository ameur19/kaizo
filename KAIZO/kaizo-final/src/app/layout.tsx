import type { Metadata } from "next";
import { Inter, Rajdhani, Bebas_Neue, Noto_Serif_JP } from "next/font/google";
import ClientLayout from "@/components/ClientLayout";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "500", "600", "700"],
  display: "swap",
  variable: "--font-rajdhani",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-bebas",
});

const notoSerifJP = Noto_Serif_JP({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-noto-jp",
});

export const metadata: Metadata = {
  title: "KAIZO | Born in Brazil | Inspired by Chaos",
  description: "Premium streetwear brand born in Brazil. Inspired by chaos, forged in the favelas.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${rajdhani.variable} ${bebasNeue.variable} ${notoSerifJP.variable}`}>
      <body className="min-h-screen bg-[#000000] text-[#CCC] font-body flex flex-col">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
