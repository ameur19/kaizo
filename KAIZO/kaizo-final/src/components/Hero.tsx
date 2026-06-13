"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const refs = {
    container: useRef<HTMLDivElement>(null),
    logo: useRef<HTMLHeadingElement>(null),
    leftChar: useRef<HTMLDivElement>(null),
    rightChar: useRef<HTMLDivElement>(null),
    christ: useRef<HTMLDivElement>(null),
    lightRays: useRef<HTMLDivElement>(null),
    tagline: useRef<HTMLDivElement>(null),
    kanji: useRef<HTMLDivElement>(null),
    born: useRef<HTMLDivElement>(null),
    flag: useRef<HTMLDivElement>(null),
    scroll: useRef<HTMLDivElement>(null),
    bg: useRef<HTMLDivElement>(null),
    smoke: useRef<HTMLDivElement>(null),
    particles: useRef<HTMLDivElement>(null),
  };

  useEffect(() => {
    const container = refs.particles.current;
    if (container) {
      for (let i = 0; i < 40; i++) {
        const p = document.createElement("div");
        p.className = "absolute rounded-full pointer-events-none";
        const size = 1 + Math.random() * 3;
        p.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;top:${Math.random()*100}%;background:${i%5===0?"rgba(212,160,23,0.3)":i%7===0?"rgba(127,191,63,0.2)":"rgba(255,255,255,0.15)"};box-shadow:${i%5===0?"0 0 4px rgba(212,160,23,0.3)":i%7===0?"0 0 4px rgba(127,191,63,0.2)":"0 0 2px rgba(255,255,255,0.1)"};animation:float-particle ${5+Math.random()*8}s ease-in-out infinite;animation-delay:${Math.random()*5}s`;
        container.appendChild(p);
      }
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(refs.bg.current, { opacity: 0 }, { opacity: 0.6, duration: 2 })
        .fromTo(refs.smoke.current, { opacity: 0 }, { opacity: 0.3, duration: 2 }, "-=1.5")
        .fromTo(refs.lightRays.current, { opacity: 0 }, { opacity: 0.5, duration: 2 }, "-=1.5")
        .fromTo(refs.christ.current, { opacity: 0, y: -30 }, { opacity: 0.8, y: 0, duration: 1.2 }, "-=1")
        .fromTo(refs.leftChar.current, { opacity: 0, x: -120 }, { opacity: 0.9, x: 0, duration: 1 }, "-=0.8")
        .fromTo(refs.rightChar.current, { opacity: 0, x: 120 }, { opacity: 0.9, x: 0, duration: 1 }, "-=0.7")
        .fromTo(refs.tagline.current, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
        .fromTo(refs.logo.current, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 1.2, ease: "back.out(1.4)" }, "-=0.3")
        .fromTo(refs.kanji.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
        .fromTo(refs.born.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.3")
        .fromTo(refs.flag.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.2")
        .fromTo(refs.scroll.current, { opacity: 0 }, { opacity: 1, duration: 0.8 }, "-=0.2");

      gsap.to(refs.logo.current, { y: -25, scrollTrigger: { trigger: refs.container.current, start: "top top", end: "bottom top", scrub: 1 } });
      gsap.to(refs.bg.current, { y: 60, scrollTrigger: { trigger: refs.container.current, start: "top top", end: "bottom top", scrub: 1.5 } });
      gsap.to(refs.christ.current, { y: -15, scrollTrigger: { trigger: refs.container.current, start: "top top", end: "bottom top", scrub: 0.8 } });
      gsap.to(refs.lightRays.current, { opacity: 0.2, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }, refs.container);

    return () => ctx.revert();
  }, []);

  const { bg, smoke, lightRays, christ, leftChar, rightChar, tagline, logo, kanji, born, flag, scroll, particles, container } = refs;

  return (
    <section ref={container} className="relative w-full h-screen overflow-hidden bg-[#000000]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#000000] via-[#050505] to-[#0A0A0A] pointer-events-none" />

      {/* Favela cityscape */}
      <div ref={bg} className="absolute bottom-0 left-0 right-0 h-[75%] opacity-0">
        <div className="absolute bottom-0 left-0 right-0 h-full bg-gradient-to-t from-[#0A0A0A] via-[#080808] to-transparent" />
        {Array.from({ length: 30 }).map((_, i) => (
          <div key={`f${i}`} className="absolute bottom-0" style={{ left: `${i * 3.3}%`, width: `${2 + Math.random() * 4}%`, height: `${40 + Math.random() * 50}%`, background: `linear-gradient(to top, #151515, #0A0A0A)`, opacity: 0.3 + Math.random() * 0.3 }} />
        ))}
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={`m${i}`} className="absolute bottom-0" style={{ left: `${i * 2.5}%`, width: `${1.5 + Math.random() * 3}%`, height: `${20 + Math.random() * 60}%`, background: `linear-gradient(to top, #1A1A1A, #0D0D0D)`, opacity: 0.5 + Math.random() * 0.4, transform: `skewX(${-3 + Math.random() * 6}deg)` }} />
        ))}
        {Array.from({ length: 50 }).map((_, i) => (
          <div key={`g${i}`} className="absolute bottom-0" style={{ left: `${i * 2}%`, width: `${1 + Math.random() * 2.5}%`, height: `${10 + Math.random() * 40}%`, background: `linear-gradient(to top, #222, #111)`, opacity: 0.6 + Math.random() * 0.4 }} />
        ))}
        {Array.from({ length: 60 }).map((_, i) => (
          <div key={`wl${i}`} className="absolute" style={{ left: `${2 + Math.random() * 96}%`, bottom: `${5 + Math.random() * 55}%`, width: `${1 + Math.random() * 2}px`, height: `${2 + Math.random() * 4}px`, background: i % 3 === 0 ? "#D4A017" : i % 3 === 1 ? "#FFE082" : "#FFF8E1", opacity: 0.1 + Math.random() * 0.5, boxShadow: `0 0 ${2 + Math.random() * 6}px ${i % 3 === 0 ? '#D4A017' : '#FFE082'}`, animation: Math.random() > 0.7 ? `flicker ${1 + Math.random() * 2}s ease-in-out infinite alternate` : 'none' }} />
        ))}
        <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-[rgba(212,160,23,0.03)] via-[rgba(127,191,63,0.02)] to-transparent pointer-events-none" />
      </div>

      {/* Divine light rays */}
      <div ref={lightRays} className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[60%] z-[5] opacity-0 pointer-events-none" style={{ perspective: "800px" }}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200%] h-full" style={{ background: "conic-gradient(from 0deg at 50% 0%, transparent 0deg, rgba(255,255,255,0.04) 30deg, transparent 60deg, rgba(255,215,0,0.03) 90deg, transparent 120deg, rgba(255,255,255,0.05) 150deg, transparent 180deg, rgba(255,215,0,0.03) 210deg, transparent 240deg, rgba(255,255,255,0.04) 270deg, transparent 300deg, rgba(255,215,0,0.02) 330deg, transparent 360deg)", transform: "rotateX(65deg) scaleY(2)", transformOrigin: "50% 0%" }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[30%] h-full bg-gradient-to-b from-[rgba(255,255,255,0.08)] via-[rgba(255,215,0,0.03)] to-transparent" style={{ clipPath: "polygon(35% 0%, 65% 0%, 80% 100%, 20% 100%)", transform: "rotateX(70deg)", transformOrigin: "50% 0%" }} />
      </div>

      {/* Christ the Redeemer */}
      <div ref={christ} className="absolute top-[6%] left-1/2 -translate-x-1/2 z-10 opacity-0">
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-40 h-40 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(255,255,255,0.12)_0%,transparent_70%)]" />
        <svg viewBox="0 0 60 90" className="w-20 h-28 md:w-24 md:h-36" fill="none">
          <defs><linearGradient id="cg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="rgba(255,255,255,0.5)"/><stop offset="50%" stopColor="rgba(200,200,200,0.3)"/><stop offset="100%" stopColor="rgba(150,150,150,0.15)"/></linearGradient></defs>
          <path d="M30 2 L33 12 L33 25 L39 25 L39 30 L33 30 L33 38 L37 43 L37 47 L33 45 L30 50 L27 45 L23 47 L23 43 L27 38 L27 30 L21 30 L21 25 L27 25 L27 12 L30 2Z" fill="url(#cg)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
          <line x1="30" y1="50" x2="30" y2="70" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
          <line x1="14" y1="60" x2="46" y2="60" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
          <rect x="26" y="70" width="8" height="16" fill="rgba(200,200,200,0.1)" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Left warrior */}
      <div ref={leftChar} className="absolute left-[2%] top-[55%] -translate-y-1/2 w-60 h-96 md:w-80 md:h-[520px] opacity-0 z-10">
        <div className="w-full h-full relative">
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
          <div className="absolute top-[17%] left-[55%] z-20">
            <div className="w-1.5 h-20 bg-gradient-to-b from-transparent via-red-500/50 to-transparent absolute -top-16 left-1/2 -translate-x-1/2" />
            <div className="w-5 h-5 bg-red-500/80 rounded-full absolute -top-2 -left-2.5" style={{ boxShadow: "0 0 30px rgba(255,0,0,0.8), 0 0 60px rgba(255,0,0,0.4), 0 0 100px rgba(255,0,0,0.2)" }} />
            <div className="w-12 h-12 bg-red-500/10 rounded-full absolute -top-5.5 -left-5.5" style={{ boxShadow: "0 0 80px rgba(255,0,0,0.3)" }} />
          </div>
          <svg viewBox="0 0 140 260" className="w-full h-full opacity-60" fill="none">
            <path d="M60 15 L58 0 L64 8 L68 -2 L72 8 L78 0 L76 12 L82 5 L80 18 L86 12 L82 22 L80 28 L76 32 L72 36 L68 38 L62 36 L56 32 L50 28 L46 22 L42 16 L46 12 L50 6 L54 10 L56 4 L60 12Z" fill="rgba(10,10,10,0.9)" />
            <path d="M38 20 L30 10 L35 22 M45 12 L40 0 L46 14 M75 12 L78 -2 L74 14 M85 18 L92 6 L84 22" stroke="rgba(30,30,30,0.8)" strokeWidth="2" />
            <ellipse cx="62" cy="38" rx="18" ry="20" fill="rgba(15,15,15,0.7)" />
            <rect x="56" y="52" width="12" height="10" fill="rgba(15,15,15,0.5)" />
            <path d="M48 60 L36 80 L32 100 L28 130 L34 150 L40 170 L44 190 L80 190 L84 170 L90 150 L96 130 L92 100 L88 80 L76 60Z" fill="rgba(10,10,10,0.6)" stroke="rgba(40,40,40,0.3)" strokeWidth="0.5" />
            <path d="M52 70 L62 66 L72 70 L70 85 L62 88 L54 85Z" fill="rgba(20,20,20,0.4)" stroke="rgba(50,50,50,0.2)" strokeWidth="0.3" />
            <path d="M36 80 L22 95 L12 110 L8 125 L14 128 L18 115 L28 100 L40 88Z" fill="rgba(10,10,10,0.6)" stroke="rgba(40,40,40,0.3)" strokeWidth="0.5" />
            <path d="M88 80 L100 90 L112 85 L118 75 L114 72 L108 80 L98 84Z" fill="rgba(10,10,10,0.6)" stroke="rgba(40,40,40,0.3)" strokeWidth="0.5" />
            <path d="M118 75 L126 45 L130 20 L128 18 L124 40 L116 72Z" fill="rgba(30,30,30,0.3)" stroke="rgba(60,60,60,0.2)" strokeWidth="0.3" />
            <path d="M48 190 L42 220 L38 240 L34 260 M50 190 L50 220 L52 240 L54 260" stroke="rgba(30,30,30,0.5)" strokeWidth="3" />
            <path d="M76 190 L72 220 L68 240 L66 260 M68 190 L62 220 L60 240 L58 260" stroke="rgba(30,30,30,0.5)" strokeWidth="3" />
            <path d="M30 258 L44 260 L38 260Z M52 258 L60 260 L56 260Z" fill="rgba(15,15,15,0.4)" />
            {[98,102,106,110].map((y) => (<line key={y} x1="90" y1={y} x2="114" y2={y-2} stroke="rgba(60,60,60,0.2)" strokeWidth="1" />))}
          </svg>
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-black/40 to-transparent" />
        </div>
      </div>

      {/* Right warrior */}
      <div ref={rightChar} className="absolute right-[2%] top-[55%] -translate-y-1/2 w-60 h-96 md:w-80 md:h-[520px] opacity-0 z-10 scale-x-[-1]">
        <div className="w-full h-full relative">
          <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-transparent to-transparent" />
          <div className="absolute top-[17%] left-[55%] z-20">
            <div className="w-1.5 h-20 bg-gradient-to-b from-transparent via-red-500/50 to-transparent absolute -top-16 left-1/2 -translate-x-1/2" />
            <div className="w-5 h-5 bg-red-500/80 rounded-full absolute -top-2 -left-2.5" style={{ boxShadow: "0 0 30px rgba(255,0,0,0.8), 0 0 60px rgba(255,0,0,0.4), 0 0 100px rgba(255,0,0,0.2)" }} />
            <div className="w-12 h-12 bg-red-500/10 rounded-full absolute -top-5.5 -left-5.5" style={{ boxShadow: "0 0 80px rgba(255,0,0,0.3)" }} />
          </div>
          <svg viewBox="0 0 140 260" className="w-full h-full opacity-60" fill="none">
            <path d="M58 12 L54 0 L60 6 L62 -4 L66 6 L72 -2 L70 10 L78 2 L76 16 L84 10 L80 22 L78 28 L72 34 L66 38 L60 36 L54 32 L48 26 L44 18 L40 12 L44 6 L48 10 L52 4 L56 8Z" fill="rgba(10,10,10,0.9)" />
            <path d="M36 16 L28 6 L34 18 M42 10 L36 -2 L44 12 M74 8 L76 -6 L72 10 M88 14 L94 2 L86 18" stroke="rgba(30,30,30,0.8)" strokeWidth="2" />
            <path d="M38 20 L86 20 L88 24 L36 24Z" fill="rgba(20,20,20,0.5)" stroke="rgba(60,60,60,0.3)" strokeWidth="0.5" />
            <rect x="58" y="18" width="6" height="8" fill="rgba(30,30,30,0.4)" rx="1" />
            <ellipse cx="62" cy="36" rx="18" ry="18" fill="rgba(15,15,15,0.7)" />
            <rect x="56" y="50" width="12" height="10" fill="rgba(15,15,15,0.5)" />
            <path d="M44 58 L34 78 L30 100 L28 130 L36 152 L42 172 L46 190 L78 190 L80 172 L84 152 L90 130 L88 100 L84 78 L74 58Z" fill="rgba(10,10,10,0.6)" stroke="rgba(40,40,40,0.3)" strokeWidth="0.5" />
            <path d="M50 66 L62 62 L74 66 L72 82 L62 85 L52 82Z" fill="rgba(20,20,20,0.4)" stroke="rgba(50,50,50,0.2)" strokeWidth="0.3" />
            <path d="M34 78 L20 90 L8 108 L4 125 L10 128 L14 114 L26 96 L38 84Z" fill="rgba(10,10,10,0.6)" stroke="rgba(40,40,40,0.3)" strokeWidth="0.5" />
            <path d="M90 78 L104 88 L116 82 L122 72 L118 68 L112 76 L100 80Z" fill="rgba(10,10,10,0.6)" stroke="rgba(40,40,40,0.3)" strokeWidth="0.5" />
            <path d="M8 108 L2 80 L0 55 L4 54 L6 78 L12 106Z" fill="rgba(30,30,30,0.3)" stroke="rgba(60,60,60,0.2)" strokeWidth="0.3" />
            <path d="M46 190 L40 220 L36 240 L32 260 M48 190 L46 220 L44 240 L42 260" stroke="rgba(30,30,30,0.5)" strokeWidth="3" />
            <path d="M74 190 L72 220 L70 240 L68 260 M76 190 L80 220 L82 240 L84 260" stroke="rgba(30,30,30,0.5)" strokeWidth="3" />
            <path d="M28 258 L40 260 L34 260Z M66 258 L74 260 L70 260Z" fill="rgba(15,15,15,0.4)" />
            <path d="M36 150 L28 158 L32 160 L38 154 M80 150 L88 158 L84 160 L78 154" stroke="rgba(40,40,40,0.3)" strokeWidth="1" />
          </svg>
          <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-black/40 to-transparent" />
        </div>
      </div>

      {/* Social icons */}
      <div className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 flex-col items-center gap-4 z-20">
        {["IG","TT","EM"].map((s, i) => (
          <a key={s} href="#" className="text-[#666] hover:text-white transition-colors group">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:drop-shadow-[0_0_6px_rgba(255,255,255,0.3)] transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {i===0&&<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>}
              {i===1&&<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"/>}
              {i===2&&<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/>}
            </svg>
          </a>
        ))}
        <div className="w-[1px] h-20 bg-gradient-to-b from-[#333] via-[#555] to-[#333]" />
      </div>



      {/* Floating particles */}
      <div ref={particles} className="absolute inset-0 z-[6] pointer-events-none overflow-hidden" />

      {/* Smoke / fog */}
      <div ref={smoke} className="absolute bottom-0 left-0 right-0 h-[60%] z-[6] pointer-events-none opacity-0">
        <div className="absolute bottom-[10%] left-[5%] w-[400px] h-[300px] bg-[radial-gradient(ellipse_at_center,rgba(100,100,100,0.06)_0%,transparent_70%)]" />
        <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(100,100,100,0.05)_0%,transparent_70%)]" />
        <div className="absolute bottom-[5%] left-[40%] w-[600px] h-[200px] bg-[radial-gradient(ellipse_at_center,rgba(80,80,80,0.04)_0%,transparent_70%)]" />
        {[0,1,2].map((i) => (
          <div key={`s${i}`} className="absolute bottom-[5%] rounded-full pointer-events-none" style={{ left: `${15 + i * 35}%`, width: `${200 + Math.random() * 300}px`, height: `${100 + Math.random() * 200}px`, background: `radial-gradient(ellipse at center, rgba(150,150,150,0.04) 0%, transparent 70%)`, animation: `smoke-drift ${10 + i * 5}s ease-in-out infinite`, animationDelay: `${i * 3}s` }} />
        ))}
      </div>

      {/* Center composition */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-20 px-4">
        <div ref={tagline} className="text-center mb-4 opacity-0">
          <p className="text-[10px] md:text-[12px] tracking-[0.35em] text-[#888] font-condensed font-medium drop-shadow-[0_0_8px_rgba(255,255,255,0.05)]">STREETWEAR IS NOT JUST STYLE.</p>
          <p className="text-[10px] md:text-[12px] tracking-[0.35em] text-[#888] font-condensed font-medium drop-shadow-[0_0_8px_rgba(255,255,255,0.05)]">IT&apos;S A STATEMENT</p>
        </div>

        <div className="absolute inset-0 flex items-center justify-center z-[5] opacity-20 pointer-events-none">
          <img src="/logo-hero.png" alt="" className="w-full h-full object-cover" />
        </div>

        <h1 ref={logo} className="opacity-0">
          <img src="/logo-nav.png" alt="KAIZO" className="max-w-[60vw] md:max-w-[40vw] lg:max-w-[30vw] h-auto object-contain drop-shadow-[0_0_50px_rgba(255,255,255,0.25)]" />
        </h1>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[35%] bg-[radial-gradient(ellipse_50%_40%_at_50%_50%,rgba(255,255,255,0.06)_0%,rgba(212,160,23,0.02)_30%,transparent_70%)] pointer-events-none" />

        <div ref={kanji} className="mt-2 opacity-0">
          <p className="text-4xl md:text-5xl text-[#CCC] font-jp" style={{ textShadow: "0 0 30px rgba(255,255,255,0.2), 0 0 60px rgba(255,255,255,0.1)" }}>改善</p>
        </div>

        <div ref={born} className="mt-4 text-center opacity-0">
          <p className="text-xs md:text-sm tracking-[0.4em] text-[#888] font-condensed font-medium">BORN IN BRAZIL.</p>
          <p className="text-xs md:text-sm tracking-[0.4em] text-[#888] font-condensed font-medium">INSPIRED BY CHAOS.</p>
        </div>

        <div ref={flag} className="mt-4 opacity-0">
          <span className="text-2xl drop-shadow-[0_0_8px_rgba(0,150,50,0.3)]">🇧🇷</span>
        </div>

        <div ref={scroll} className="mt-6 flex flex-col items-center opacity-0">
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#555] via-[#333] to-transparent" />
          <p className="mt-3 text-[10px] md:text-[11px] tracking-[0.5em] text-[#666] font-condensed drop-shadow-[0_0_4px_rgba(0,0,0,0.5)]">SCROLL TO ENTER</p>
          <div className="mt-3 w-[22px] h-[36px] rounded-full border border-[#444] flex items-start justify-center p-1.5" style={{ boxShadow: "0 0 10px rgba(255,255,255,0.03)" }}>
            <div className="w-1.5 h-1.5 rounded-full bg-[#888]" style={{ animation: "scroll-indicator 2s ease-in-out infinite" }} />
          </div>
        </div>
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/90 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,transparent_40%,rgba(212,160,23,0.015)_60%,rgba(127,191,63,0.01)_80%,transparent_100%)] pointer-events-none" />
    </section>
  );
}
