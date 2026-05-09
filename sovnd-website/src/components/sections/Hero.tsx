"use client";
import { useEffect, useRef } from "react";

interface HeroProps {
  onRequestAccess: () => void;
}

export default function Hero({ onRequestAccess }: HeroProps) {
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      if (orb1Ref.current) orb1Ref.current.style.transform = `translate(${x}px, ${y}px)`;
      if (orb2Ref.current) orb2Ref.current.style.transform = `translate(${-x * 0.6}px, ${-y * 0.6}px)`;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative h-[100svh] flex flex-col justify-end px-5 md:px-12 pb-12 md:pb-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0" style={{ background: "linear-gradient(to bottom, rgba(5,5,5,0.2) 0%, rgba(5,5,5,0.85) 100%), linear-gradient(135deg, #0a0a0a 0%, #1a0505 40%, #050505 100%)" }}>
        {/* Orbs */}
        <div ref={orb1Ref} className="absolute animate-drift-1 rounded-full" style={{ width: 600, height: 600, top: -150, right: -100, filter: "blur(100px)", background: "radial-gradient(circle, rgba(255,61,0,0.18) 0%, transparent 70%)", transition: "transform 0.1s ease" }} />
        <div ref={orb2Ref} className="absolute animate-drift-2 rounded-full" style={{ width: 400, height: 400, bottom: 100, left: 200, filter: "blur(100px)", background: "radial-gradient(circle, rgba(255,107,53,0.12) 0%, transparent 70%)", transition: "transform 0.15s ease" }} />
        <div className="absolute animate-drift-3 rounded-full" style={{ width: 300, height: 300, top: "40%", left: "50%", filter: "blur(100px)", background: "radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)" }} />
      </div>

      {/* Big ghost number */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-syne font-black pointer-events-none z-0 select-none whitespace-nowrap"
        style={{ fontSize: "clamp(100px, 25vw, 380px)", color: "transparent", WebkitTextStroke: "1px rgba(245,245,240,0.06)", letterSpacing: "-15px" }}>
        150+
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.25em] uppercase text-[#ff6b35] mb-5 md:mb-6">
          <span className="block w-7 h-px bg-[#ff6b35]" />
          Invite Only · Premium Distribution
        </div>

        <h1 className="font-syne font-black leading-[0.92] tracking-[-2px] md:tracking-[-3px] mb-7 md:mb-10"
          style={{ fontSize: "clamp(40px, 9vw, 120px)" }}>
          Where Music<br />
          Meets <em className="not-italic text-[#ff3d00]">Power.</em>
        </h1>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <p className="text-sm md:text-[15px] text-white/45 max-w-sm md:max-w-[360px] leading-relaxed font-light">
            SOVND is the distribution platform for artists, labels, and managers who refuse to settle. Premium reach. Real royalties. Zero compromise.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:flex-shrink-0">
            <button
              onClick={onRequestAccess}
              className="px-7 py-4 bg-[#ff3d00] text-white font-syne font-bold text-sm tracking-wide uppercase rounded-full border-none cursor-pointer transition-all duration-250 hover:-translate-y-0.5 hover:bg-[#ff6b35] shadow-[0_0_40px_rgba(255,61,0,0.35)] hover:shadow-[0_8px_40px_rgba(255,61,0,0.55)]"
            >
              Apply for Access
            </button>
            <button
              onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
              className="px-7 py-4 bg-transparent text-white text-sm font-medium rounded-full border border-white/25 cursor-pointer transition-all duration-250 hover:border-white/60 hover:bg-white/5"
            >
              Explore ↓
            </button>
          </div>
        </div>
      </div>

      {/* Scroll hint — desktop only */}
      <div className="absolute bottom-16 right-12 hidden md:flex flex-col items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-white/45 z-10">
        <div className="w-px h-12 bg-gradient-to-b from-white/45 to-transparent animate-scroll-line" />
        Scroll
      </div>
    </section>
  );
}
