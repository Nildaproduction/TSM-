"use client";
import { useState, useEffect } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
}

export default function Modal({ open, onClose }: ModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", role: "Independent Artist", profile: "" });

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const handleSubmit = () => {
    if (!form.name || !form.email) return;
    // TODO: connect to your backend / Supabase here
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); onClose(); setForm({ name: "", email: "", role: "Independent Artist", profile: "" }); }, 2500);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-[#050505]/90 backdrop-blur-xl z-[200] flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-[#0e0e0e] border border-white/10 rounded-2xl p-8 md:p-14 w-full max-w-[480px] relative max-h-[90svh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full border border-white/10 text-white/45 hover:text-white hover:border-white/40 flex items-center justify-center text-base transition-all duration-200 bg-transparent cursor-pointer"
        >
          ×
        </button>

        <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#ff6b35] mb-3">
          Invite Only
        </p>
        <h2 className="font-syne font-black text-3xl tracking-tight mb-2">Request Access.</h2>
        <p className="text-sm text-white/45 mb-8">
          We review every application personally. You'll hear from us within 48 hours.
        </p>

        {submitted ? (
          <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-semibold text-center">
            ✓ Application received! We'll be in touch shortly.
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold tracking-widest uppercase text-white/45">Full Name</label>
              <input
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-[#f5f5f0] text-sm outline-none focus:border-[#ff3d00]/40 placeholder:text-white/30 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold tracking-widest uppercase text-white/45">Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-[#f5f5f0] text-sm outline-none focus:border-[#ff3d00]/40 placeholder:text-white/30 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold tracking-widest uppercase text-white/45">I am a...</label>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-[#f5f5f0] text-sm outline-none focus:border-[#ff3d00]/40 appearance-none cursor-pointer transition-colors"
              >
                {["Independent Artist", "Label Owner", "Music Manager", "Publisher", "Other"].map((r) => (
                  <option key={r} value={r} className="bg-[#0e0e0e]">{r}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold tracking-widest uppercase text-white/45">
                Spotify / Apple Profile <span className="normal-case tracking-normal">(optional)</span>
              </label>
              <input
                type="text"
                placeholder="https://open.spotify.com/artist/..."
                value={form.profile}
                onChange={(e) => setForm({ ...form, profile: e.target.value })}
                className="bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-[#f5f5f0] text-sm outline-none focus:border-[#ff3d00]/40 placeholder:text-white/30 transition-colors"
              />
            </div>
            <button
              onClick={handleSubmit}
              className="w-full mt-2 py-4 bg-[#ff3d00] hover:bg-[#ff6b35] text-white font-syne font-black text-sm tracking-widest uppercase rounded-xl border-none cursor-pointer transition-colors duration-200"
            >
              Submit Application
            </button>
            <p className="text-center text-xs text-white/45">
              Already have access?{" "}
              <a href="/dashboard" className="text-[#ff6b35] no-underline hover:underline">
                Sign in →
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
