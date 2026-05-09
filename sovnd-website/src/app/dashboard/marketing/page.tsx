"use client";
import { useState } from "react";
import { useReleases } from "@/hooks";

export default function MarketingPage() {
  const { releases } = useReleases();
  const [pitching, setPitching] = useState(false);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-7">
        <div>
          <h1 className="font-syne font-black text-2xl md:text-[26px] tracking-tight">Marketing</h1>
          <p className="text-sm text-white/42 mt-1">Promote your music and grow your audience</p>
        </div>
        <button className="px-5 py-2.5 bg-[#ff3d00] rounded-xl text-sm font-semibold text-white cursor-pointer hover:bg-[#ff6b35] transition-colors border-none">
          + New Campaign
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Active Campaigns", value: "3", color: "#ff8c55" },
          { label: "Playlist Pitches", value: "12", color: "#3d8bff" },
          { label: "Smart Links", value: "8", color: "#1affa0" },
        ].map((s) => (
          <div key={s.label} className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-5">
            <p className="text-[10px] font-bold tracking-widest uppercase text-white/42 mb-2">{s.label}</p>
            <p className="font-syne font-black text-2xl" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
        {/* Campaigns */}
        <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-5">
          <h2 className="font-syne font-bold text-sm mb-4">🎯 Amplifier Campaigns</h2>
          {[
            { name: "Midnight Echo — Promo", budget: "$50", reach: "12,440", ctr: "3.4%", pct: 68, color: "#ff3d00" },
            { name: "Neon Drift — Social Ads", budget: "$120", reach: "48,200", ctr: "5.1%", pct: 42, color: "#3d8bff" },
          ].map((c) => (
            <div key={c.name} className="bg-white/[0.04] border border-white/[0.07] rounded-xl p-4 mb-3">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold">{c.name}</span>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#1affa0]/10 text-[#1affa0] border border-[#1affa0]/20">ACTIVE</span>
              </div>
              <p className="text-xs text-white/40 mb-3">Budget: {c.budget} · Reach: {c.reach} · CTR: {c.ctr}</p>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all" style={{ width: `${c.pct}%`, background: c.color }} />
              </div>
              <p className="text-[10px] text-white/40 mt-1.5">{c.pct}% of budget used</p>
            </div>
          ))}
          <button className="w-full py-2.5 bg-white/[0.04] border border-white/13 rounded-xl text-sm font-semibold text-white/60 cursor-pointer hover:bg-white/[0.07] transition-colors mt-1"
            style={{ border: "1px solid rgba(255,255,255,0.13)" }}>
            + Create Campaign
          </button>
        </div>

        {/* Playlist pitching */}
        <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-5">
          <h2 className="font-syne font-bold text-sm mb-4">📋 Playlist Pitching</h2>
          {[
            { name: "Afrobeats Hits 2026", platform: "Spotify", followers: "2.1M", status: "accepted" },
            { name: "New Music Friday", platform: "Spotify", followers: "8.4M", status: "pending" },
            { name: "R&B Vibes", platform: "Apple Music", followers: "900K", status: "pending" },
            { name: "African Giants", platform: "Boomplay", followers: "500K", status: "rejected" },
          ].map((p) => (
            <div key={p.name} className="flex items-center justify-between gap-3 bg-white/[0.04] border border-white/[0.07] rounded-xl px-4 py-3 mb-2">
              <div>
                <p className="text-xs font-semibold">{p.name}</p>
                <p className="text-[11px] text-white/40">{p.platform} · {p.followers} followers</p>
              </div>
              <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap ${
                p.status === "accepted" ? "bg-[#1affa0]/10 text-[#1affa0] border border-[#1affa0]/20" :
                p.status === "rejected" ? "bg-red-400/10 text-red-400 border border-red-400/20" :
                "bg-yellow-400/10 text-yellow-400 border border-yellow-400/20"
              }`}>
                {p.status.toUpperCase()}
              </span>
            </div>
          ))}
          <button onClick={() => setPitching(true)}
            className="w-full py-2.5 bg-white/[0.04] border border-white/13 rounded-xl text-sm font-semibold text-white/60 cursor-pointer hover:bg-white/[0.07] transition-colors mt-2"
            style={{ border: "1px solid rgba(255,255,255,0.13)" }}>
            + Pitch to New Playlist
          </button>
        </div>
      </div>

      {/* Smart links */}
      <h2 className="font-syne font-bold text-sm mb-3.5">🔗 Smart Links</h2>
      <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr>{["Release", "Link", "Clicks", "Conversions", ""].map((h) => (
              <th key={h} className="text-left text-[10px] font-bold tracking-widest uppercase text-white/42 px-4 py-3 border-b border-white/[0.07] bg-white/[0.02]">{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {[
              { name: "Midnight Echo", slug: "midnight-echo", clicks: 4820, conv: 1240 },
              { name: "Neon Drift EP", slug: "neon-drift-ep", clicks: 12440, conv: 4880 },
            ].map((l) => (
              <tr key={l.slug} className="hover:bg-white/[0.02]">
                <td className="px-4 py-3 border-b border-white/[0.07] text-sm font-semibold">{l.name}</td>
                <td className="px-4 py-3 border-b border-white/[0.07] text-xs text-[#3d8bff] font-mono">sovnd.io/{l.slug}</td>
                <td className="px-4 py-3 border-b border-white/[0.07] text-sm">{l.clicks.toLocaleString()}</td>
                <td className="px-4 py-3 border-b border-white/[0.07] text-sm">{l.conv.toLocaleString()}</td>
                <td className="px-4 py-3 border-b border-white/[0.07]">
                  <button onClick={() => navigator.clipboard.writeText(`https://sovnd.io/${l.slug}`)}
                    className="px-3 py-1.5 bg-white/[0.04] border border-white/13 rounded-lg text-xs font-semibold text-white cursor-pointer hover:bg-white/[0.07] transition-colors"
                    style={{ border: "1px solid rgba(255,255,255,0.13)" }}>Copy</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
