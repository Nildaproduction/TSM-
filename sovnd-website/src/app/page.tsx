"use client";
import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Modal from "@/components/ui/Modal";
import Hero from "@/components/sections/Hero";
import { STATS, SERVICES, NEWS_ITEMS, ARTISTS, PLATFORMS, PRICING_TIERS } from "@/lib/data";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [inviteForm, setInviteForm] = useState({ name: "", email: "", role: "" });
  const [ctaMsg, setCtaMsg] = useState<string | null>(null);

  const handleCTASubmit = async () => {
    if (!inviteForm.name || !inviteForm.email) return;
    const res = await fetch("/api/invite", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ full_name: inviteForm.name, email: inviteForm.email, role: inviteForm.role || "Independent Artist" }),
    });
    const data = await res.json();
    setCtaMsg(data.message || data.error);
    if (res.ok) setInviteForm({ name: "", email: "", role: "" });
  };

  return (
    <>
      <Navbar onRequestAccess={() => setModalOpen(true)} />
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} />

      <main>
        {/* HERO */}
        <Hero onRequestAccess={() => setModalOpen(true)} />

        {/* MARQUEE */}
        <div className="py-5 border-t border-b border-white/10 overflow-hidden" style={{ background: "rgba(255,61,0,0.03)" }}>
          <div className="flex animate-marquee whitespace-nowrap">
            {[...PLATFORMS, ...PLATFORMS].map((p, i) => (
              <span key={i} className="inline-flex items-center gap-8 px-8 text-xs font-semibold tracking-[0.15em] uppercase text-white/40">
                {p}
                {i < PLATFORMS.length * 2 - 1 && <span className="w-1.5 h-1.5 rounded-full bg-[#ff3d00] flex-shrink-0" />}
              </span>
            ))}
          </div>
        </div>

        {/* STATS */}
        <section id="about" className="px-5 md:px-12 py-24 md:py-32 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-center">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.25em] uppercase text-[#ff6b35] mb-7">
              <span className="block w-6 h-px bg-[#ff6b35]" /> By the numbers
            </div>
            <h2 className="font-syne font-black leading-[1.05] tracking-tight mb-6" style={{ fontSize: "clamp(32px,4vw,56px)", letterSpacing: "-1.5px" }}>
              Trusted by artists<br />who make moves.
            </h2>
            <p className="text-[15px] text-white/45 leading-relaxed font-light mb-10 max-w-md">
              From independent artists dropping their first single to established labels managing rosters of 50+ artists — SOVND handles distribution at every scale.
            </p>
            <button onClick={() => setModalOpen(true)}
              className="px-8 py-4 bg-[#ff3d00] text-white font-syne font-bold text-sm tracking-wide uppercase rounded-full border-none cursor-pointer hover:bg-[#ff6b35] hover:-translate-y-0.5 transition-all shadow-[0_0_30px_rgba(255,61,0,0.35)]">
              Join SOVND
            </button>
          </div>
          <div className="grid grid-cols-2 gap-px border border-white/10" style={{ background: "rgba(255,255,255,0.1)" }}>
            {STATS.map((s) => (
              <div key={s.label} className="bg-[#050505] p-8 md:p-10 hover:bg-[rgba(255,61,0,0.04)] transition-colors">
                <div className="font-syne font-black leading-none mb-2" style={{ fontSize: "clamp(36px,4vw,52px)", letterSpacing: "-2px" }}>
                  {s.value}<span className="text-[#ff3d00]">{s.suffix}</span>
                </div>
                <p className="text-[13px] text-white/45 leading-relaxed">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* NEWS */}
        <section id="news" className="px-5 md:px-12 pb-24 md:pb-32">
          <div className="flex items-end justify-between mb-12 pb-6 border-b border-white/10">
            <h2 className="font-syne font-black tracking-tight" style={{ fontSize: "clamp(28px,4vw,52px)", letterSpacing: "-1.5px" }}>Latest from SOVND</h2>
            <a href="#" className="text-xs font-semibold tracking-[0.15em] uppercase text-white/45 flex items-center gap-2 no-underline hover:text-white transition-colors">View all →</a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: "rgba(255,255,255,0.07)" }}>
            {NEWS_ITEMS.map((item, i) => (
              <div key={item.title} className={`relative overflow-hidden cursor-pointer group ${i === 0 ? "md:row-span-2" : ""}`}
                style={{ background: item.gradient, minHeight: i === 0 ? 480 : 220 }}>
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.2) 60%, transparent 100%)" }} />
                <div className="absolute inset-0 flex items-center justify-center text-[80px] opacity-10 group-hover:opacity-15 transition-opacity">{item.icon}</div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#ff6b35] mb-2">{item.tag}</p>
                  <p className={`font-syne font-bold leading-tight ${i === 0 ? "text-xl" : "text-sm"}`}>{item.title}</p>
                  <p className="text-[11px] text-white/40 mt-2">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="px-5 md:px-12 py-24 md:py-32 border-t border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16 md:mb-20">
            <h2 className="font-syne font-black leading-tight tracking-tight" style={{ fontSize: "clamp(32px,4vw,56px)", letterSpacing: "-1.5px" }}>
              Everything your<br />music career demands.
            </h2>
            <p className="text-[15px] text-white/45 leading-relaxed font-light pt-3">
              We built the tools that major labels use and made them accessible to every artist on SOVND — from upload to payout, all under one roof.
            </p>
          </div>
          <div className="flex flex-col">
            {SERVICES.map((s, i) => (
              <div key={s.num} className="grid grid-cols-[64px_1fr_auto] md:grid-cols-[80px_1fr_auto] items-center gap-4 md:gap-8 py-6 md:py-8 border-b border-white/10 group cursor-pointer relative overflow-hidden hover:bg-[rgba(255,61,0,0.03)] transition-colors px-2">
                <span className="font-syne font-bold text-[13px] text-[#ff3d00] tracking-wide">{s.num}</span>
                <div>
                  <p className="font-syne font-bold text-lg md:text-[22px] mb-1.5 group-hover:text-[#ff8c55] transition-colors">{s.name}</p>
                  <p className="text-sm text-white/45 leading-relaxed max-w-xl">{s.description}</p>
                </div>
                <span className="text-xl md:text-2xl text-white/30 group-hover:text-[#ff3d00] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all">↗</span>
              </div>
            ))}
          </div>
        </section>

        {/* ARTISTS */}
        <section className="px-5 md:px-12 py-24 border-t border-white/10 overflow-hidden">
          <h2 className="font-syne font-black leading-tight tracking-tight mb-16" style={{ fontSize: "clamp(32px,5vw,68px)", letterSpacing: "-2px" }}>
            Built for the artists<br />making history today.
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none" style={{ scrollbarWidth: "none" }}>
            {ARTISTS.map((a) => (
              <div key={a.name} className="flex-shrink-0 w-[200px] md:w-[240px] group cursor-pointer">
                <div className="rounded h-[250px] md:h-[300px] mb-4 overflow-hidden" style={{ background: a.gradient }}>
                  <div className="w-full h-full group-hover:scale-105 transition-transform duration-500" style={{ background: a.gradient }} />
                </div>
                <p className="font-syne font-bold text-base">{a.name}</p>
                <p className="text-xs text-white/45 mt-0.5">{a.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PRICING */}
        <section className="px-5 md:px-12 py-24 border-t border-white/10">
          <div className="text-center mb-16">
            <h2 className="font-syne font-black tracking-tight mb-4" style={{ fontSize: "clamp(28px,4vw,52px)", letterSpacing: "-1.5px" }}>Simple, transparent pricing.</h2>
            <p className="text-[15px] text-white/45 font-light">No hidden fees. No surprise deductions.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {PRICING_TIERS.map((tier) => (
              <div key={tier.name} className={`rounded-2xl p-8 relative border transition-all hover:-translate-y-1 ${tier.featured ? "border-[#ff3d00]/30 shadow-[0_0_60px_rgba(255,61,0,0.1)]" : "border-white/10"}`}
                style={{ background: tier.featured ? "rgba(255,61,0,0.06)" : "rgba(255,255,255,0.03)" }}>
                {tier.featured && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#ff3d00] text-white text-[10px] font-bold px-4 py-1 rounded-full tracking-widest uppercase">Most Popular</div>}
                <p className="font-syne font-bold text-xs tracking-widest uppercase text-white/45 mb-3">{tier.name}</p>
                <div className="font-syne font-black text-4xl mb-1">{tier.price}<span className="text-base font-normal text-white/40">{tier.period}</span></div>
                <p className="text-sm text-white/40 mb-7">{tier.description}</p>
                <ul className="space-y-2.5 mb-8">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-white/60">
                      <span className="text-[#1affa0] font-bold text-xs">✓</span>{f}
                    </li>
                  ))}
                </ul>
                <button onClick={() => setModalOpen(true)}
                  className={`w-full py-3.5 rounded-xl font-syne font-bold text-sm tracking-wide uppercase cursor-pointer transition-colors border-none ${tier.featured ? "bg-[#ff3d00] hover:bg-[#ff6b35] text-white" : "bg-white/[0.06] hover:bg-white/10 text-white border border-white/13"}`}
                  style={!tier.featured ? { border: "1px solid rgba(255,255,255,0.13)" } : {}}>
                  {tier.cta}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div id="contact" className="mx-5 md:mx-12 mb-24 rounded-2xl p-10 md:p-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative overflow-hidden"
          style={{ background: "#f5f5f0", color: "#050505" }}>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 font-syne font-black text-[160px] pointer-events-none select-none opacity-[0.04]" style={{ letterSpacing: "-5px" }}>APPLY</div>
          <h2 className="font-syne font-black leading-tight tracking-tight relative" style={{ fontSize: "clamp(28px,4vw,52px)", color: "#050505", letterSpacing: "-1.5px" }}>
            Ready to distribute<br />like a <em className="not-italic text-[#ff3d00]">major?</em>
          </h2>
          <div className="relative">
            <p className="text-[15px] leading-relaxed font-light mb-8" style={{ color: "rgba(5,5,5,0.55)" }}>
              SOVND is invite-only. Every application is reviewed personally. Tell us about yourself and we'll get back to you within 48 hours.
            </p>
            <div className="flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <input type="text" placeholder="Your name" value={inviteForm.name} onChange={(e) => setInviteForm({ ...inviteForm, name: e.target.value })}
                  className="flex-1 px-5 py-3.5 border rounded-full text-[#050505] text-sm outline-none transition-colors"
                  style={{ border: "1px solid rgba(5,5,5,0.15)", background: "rgba(5,5,5,0.04)" }} />
                <input type="email" placeholder="Email address" value={inviteForm.email} onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })}
                  className="flex-1 px-5 py-3.5 border rounded-full text-[#050505] text-sm outline-none transition-colors"
                  style={{ border: "1px solid rgba(5,5,5,0.15)", background: "rgba(5,5,5,0.04)" }} />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <select value={inviteForm.role} onChange={(e) => setInviteForm({ ...inviteForm, role: e.target.value })}
                  className="flex-1 px-5 py-3.5 border rounded-full text-sm outline-none appearance-none cursor-pointer"
                  style={{ border: "1px solid rgba(5,5,5,0.15)", background: "rgba(5,5,5,0.04)", color: "#050505" }}>
                  <option value="">I am a...</option>
                  <option>Independent Artist</option>
                  <option>Label Owner</option>
                  <option>Music Manager</option>
                  <option>Publisher</option>
                </select>
                <button onClick={handleCTASubmit}
                  className="px-8 py-3.5 bg-[#050505] text-white font-syne font-bold text-sm tracking-wide uppercase rounded-full border-none cursor-pointer hover:bg-[#ff3d00] transition-colors whitespace-nowrap">
                  Apply Now →
                </button>
              </div>
              {ctaMsg && <p className={`text-sm font-medium text-center p-3 rounded-xl ${ctaMsg.includes("received") ? "text-green-700 bg-green-100" : "text-red-600 bg-red-50"}`}>{ctaMsg}</p>}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
