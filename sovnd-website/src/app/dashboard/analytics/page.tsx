"use client";
import { useState } from "react";
import { useAnalytics } from "@/hooks";

const PLATFORM_EMOJI: Record<string, string> = {
  spotify: "🎵", apple_music: "🍎", youtube_music: "▶", tiktok: "🎵",
  amazon_music: "📦", deezer: "🎶", tidal: "🌊", boomplay: "🥁", audiomack: "🎤",
};

export default function AnalyticsPage() {
  const [days, setDays] = useState(30);
  const { data, loading } = useAnalytics(days);

  const fmt = (n: number) => n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M` : n >= 1_000 ? `${(n / 1_000).toFixed(1)}K` : String(n || 0);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-7">
        <div>
          <h1 className="font-syne font-black text-2xl md:text-[26px] tracking-tight">Analytics</h1>
          <p className="text-sm text-white/42 mt-1">Real-time data across all platforms</p>
        </div>
        <div className="flex gap-2.5">
          <select value={days} onChange={(e) => setDays(Number(e.target.value))}
            className="bg-white/[0.04] border border-white/13 rounded-xl px-3 py-2 text-sm text-white outline-none appearance-none cursor-pointer"
            style={{ border: "1px solid rgba(255,255,255,0.13)" }}>
            <option value={7}>Last 7 days</option>
            <option value={30}>Last 30 days</option>
            <option value={90}>Last 90 days</option>
            <option value={365}>This year</option>
          </select>
          <button className="px-4 py-2 bg-white/[0.04] border border-white/13 rounded-xl text-sm font-semibold text-white cursor-pointer hover:bg-white/[0.07] transition-colors"
            style={{ border: "1px solid rgba(255,255,255,0.13)" }}>⬇ Export</button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Streams", value: fmt(data?.totals?.streams || 0), color: "#3d8bff", change: "+8.2%" },
          { label: "Unique Listeners", value: fmt(data?.totals?.listeners || 0), color: "#1affa0", change: "+14.1%" },
          { label: "Saves", value: fmt(data?.totals?.saves || 0), color: "#ff8c55", change: "+5.6%" },
          { label: "Playlist Adds", value: fmt(data?.totals?.playlist_adds || 0), color: "#a855f7", change: "+22.3%" },
        ].map((s) => (
          <div key={s.label} className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-5">
            <p className="text-[10px] font-bold tracking-widest uppercase text-white/42 mb-2">{s.label}</p>
            <p className="font-syne font-black text-2xl mb-1.5" style={{ color: s.color }}>
              {loading ? <span className="inline-block w-16 h-7 bg-white/10 rounded animate-pulse" /> : s.value}
            </p>
            <p className="text-[11px] text-[#1affa0]">{s.change}</p>
          </div>
        ))}
      </div>

      {/* Platform breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-5">
          <h2 className="font-syne font-bold text-sm mb-5">Top Platforms</h2>
          {loading ? (
            <div className="space-y-3">{[1,2,3,4].map((i) => <div key={i} className="h-8 bg-white/10 rounded animate-pulse" />)}</div>
          ) : data?.byPlatform?.length ? (
            <div>
              {data.byPlatform.slice(0, 6).map((p: any, i: number) => {
                const max = data.byPlatform[0]?.streams || 1;
                const pct = Math.round((p.streams / max) * 100);
                return (
                  <div key={p.platform} className="flex items-center gap-3 py-2.5 border-b border-white/[0.07] last:border-0">
                    <span className="text-lg w-7 text-center">{PLATFORM_EMOJI[p.platform] || "🎵"}</span>
                    <span className="text-sm font-medium flex-1 capitalize">{p.platform.replace(/_/g, " ")}</span>
                    <div className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-[#ff3d00] rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs text-white/50 w-10 text-right">{fmt(p.streams)}</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-white/30 text-sm text-center py-6">No data yet. Analytics populate once your music is live.</p>
          )}
        </div>

        <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-5">
          <h2 className="font-syne font-bold text-sm mb-5">Streams Over Time</h2>
          {loading ? (
            <div className="h-24 bg-white/10 rounded animate-pulse" />
          ) : data?.byDate?.length ? (
            <div className="flex items-end gap-1 h-24">
              {data.byDate.slice(-30).map((d: any, i: number) => {
                const maxStreams = Math.max(...data.byDate.map((x: any) => x.streams), 1);
                const h = Math.max((d.streams / maxStreams) * 100, 4);
                return (
                  <div key={i} className="flex-1 rounded-t transition-all duration-200 hover:opacity-80"
                    style={{ height: `${h}%`, background: i === data.byDate.slice(-30).length - 1 ? "#ff3d00" : "rgba(255,61,0,0.25)" }}
                    title={`${d.date}: ${fmt(d.streams)} streams`} />
                );
              })}
            </div>
          ) : (
            <p className="text-white/30 text-sm text-center py-6">No stream data yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
