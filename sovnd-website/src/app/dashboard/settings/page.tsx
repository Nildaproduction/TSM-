"use client";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SettingsPage() {
  const supabase = createClient();
  const [profile, setProfile] = useState({ full_name: "", email: "", country: "Nigeria", role: "artist" });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [toggles, setToggles] = useState({ release_live: true, milestone: true, payout: true, playlist: true, marketing: false, twofa: true });

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) return;
      supabase.from("profiles").select("*").eq("id", user.id).single().then(({ data }) => {
        if (data) setProfile({ full_name: data.full_name || "", email: data.email || user.email || "", country: data.country || "Nigeria", role: data.role || "artist" });
      });
    });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (user) await supabase.from("profiles").update({ full_name: profile.full_name, country: profile.country }).eq("id", user.id);
    setSaving(false); setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const Toggle = ({ k }: { k: keyof typeof toggles }) => (
    <button onClick={() => setToggles((t) => ({ ...t, [k]: !t[k] }))}
      className={`w-10 h-[22px] rounded-full border flex-shrink-0 relative transition-all duration-200 cursor-pointer ${toggles[k] ? "bg-[#ff3d00] border-[#ff3d00]" : "bg-white/[0.06] border-white/20"}`}>
      <span className={`absolute top-0.5 w-[15px] h-[15px] rounded-full transition-all duration-200 ${toggles[k] ? "left-[19px] bg-white" : "left-0.5 bg-white/50"}`} />
    </button>
  );

  return (
    <div className="max-w-3xl">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-7">
        <div>
          <h1 className="font-syne font-black text-2xl md:text-[26px] tracking-tight">Settings</h1>
          <p className="text-sm text-white/42 mt-1">Manage your account and preferences</p>
        </div>
        <button onClick={handleSave} disabled={saving}
          className="px-5 py-2.5 bg-[#ff3d00] rounded-xl text-sm font-semibold text-white cursor-pointer hover:bg-[#ff6b35] disabled:opacity-50 transition-colors border-none">
          {saved ? "✓ Saved!" : saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-5">
          {/* Profile */}
          <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-white/[0.07] bg-white/[0.02]">
              <h2 className="font-syne font-bold text-sm">👤 Profile</h2>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center font-syne font-black text-xl flex-shrink-0" style={{ background: "linear-gradient(135deg,#ff3d00,#3d8bff)" }}>
                  {profile.full_name?.[0]?.toUpperCase() || "U"}
                </div>
                <div>
                  <p className="text-sm font-bold">{profile.full_name || "Your Name"}</p>
                  <p className="text-xs text-white/40 capitalize">{profile.role} · Label Plan</p>
                  <button className="text-xs text-[#ff8c55] bg-transparent border-none cursor-pointer hover:underline mt-1 p-0">Change Photo</button>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { label: "Display Name", key: "full_name", type: "text" },
                  { label: "Email", key: "email", type: "email" },
                  { label: "Country", key: "country", type: "select", opts: ["Nigeria", "Ghana", "South Africa", "United States", "United Kingdom", "France", "Other"] },
                  { label: "Account Type", key: "role", type: "select", opts: ["artist", "label", "manager", "publisher"] },
                ].map((f) => (
                  <div key={f.key} className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold tracking-widest uppercase text-white/42">{f.label}</label>
                    {f.type === "select" ? (
                      <select value={(profile as any)[f.key]} onChange={(e) => setProfile({ ...profile, [f.key]: e.target.value })}
                        className="bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5 text-[#f5f5f0] text-sm outline-none appearance-none cursor-pointer capitalize">
                        {f.opts!.map((o) => <option key={o} value={o} className="bg-[#0b0e16] capitalize">{o}</option>)}
                      </select>
                    ) : (
                      <input type={f.type} value={(profile as any)[f.key]} onChange={(e) => setProfile({ ...profile, [f.key]: e.target.value })}
                        className="bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5 text-[#f5f5f0] text-sm outline-none focus:border-[#ff3d00]/40 transition-colors" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Payout */}
          <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-white/[0.07] bg-white/[0.02]">
              <h2 className="font-syne font-bold text-sm">💳 Payout Methods</h2>
            </div>
            <div className="divide-y divide-white/[0.07]">
              <div className="flex items-center justify-between px-5 py-4">
                <div>
                  <p className="text-sm font-medium">Payoneer</p>
                  <p className="text-xs text-white/40 mt-0.5">****4821 · Connected</p>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#1affa0]/10 text-[#1affa0] border border-[#1affa0]/20">DEFAULT</span>
              </div>
              <div className="flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-white/[0.02] transition-colors">
                <div>
                  <p className="text-sm font-medium">Add Payout Method</p>
                  <p className="text-xs text-white/40 mt-0.5">Bank transfer, PayPal, Wise</p>
                </div>
                <span className="text-[#ff8c55] text-xl">+</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          {/* Notifications */}
          <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-white/[0.07] bg-white/[0.02]">
              <h2 className="font-syne font-bold text-sm">🔔 Notifications</h2>
            </div>
            <div className="divide-y divide-white/[0.07]">
              {[
                { k: "release_live", label: "Release goes live" },
                { k: "milestone", label: "New stream milestone" },
                { k: "payout", label: "Payout processed" },
                { k: "playlist", label: "Playlist pitch accepted" },
                { k: "marketing", label: "Marketing tips & news" },
              ].map((row) => (
                <div key={row.k} className="flex items-center justify-between px-5 py-3.5">
                  <p className="text-sm">{row.label}</p>
                  <Toggle k={row.k as keyof typeof toggles} />
                </div>
              ))}
            </div>
          </div>

          {/* Security */}
          <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-white/[0.07] bg-white/[0.02]">
              <h2 className="font-syne font-bold text-sm">🔐 Security</h2>
            </div>
            <div className="divide-y divide-white/[0.07]">
              <div className="flex items-center justify-between px-5 py-3.5">
                <div>
                  <p className="text-sm">Two-Factor Auth</p>
                  <p className="text-xs text-white/40 mt-0.5">Authenticator App</p>
                </div>
                <Toggle k="twofa" />
              </div>
              <div className="flex items-center justify-between px-5 py-3.5 cursor-pointer hover:bg-white/[0.02]">
                <p className="text-sm">Change Password</p>
                <span className="text-white/40">→</span>
              </div>
              <div className="flex items-center justify-between px-5 py-3.5 cursor-pointer hover:bg-white/[0.02]">
                <div>
                  <p className="text-sm">Active Sessions</p>
                  <p className="text-xs text-white/40 mt-0.5">2 devices logged in</p>
                </div>
                <span className="text-white/40">→</span>
              </div>
            </div>
          </div>

          {/* Plan */}
          <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-white/[0.07] bg-white/[0.02]">
              <h2 className="font-syne font-bold text-sm">📦 Subscription</h2>
            </div>
            <div className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="text-sm font-medium">Label Plan — $29/mo</p>
                <p className="text-xs text-white/40 mt-0.5">Renews June 1, 2026</p>
              </div>
              <button className="px-3.5 py-1.5 bg-white/[0.04] border border-white/13 rounded-lg text-xs font-semibold text-white cursor-pointer hover:bg-white/[0.07] transition-colors"
                style={{ border: "1px solid rgba(255,255,255,0.13)" }}>Upgrade</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
