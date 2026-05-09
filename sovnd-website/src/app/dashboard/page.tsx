"use client";
import { useAnalytics, useReleases, useEarnings } from "@/hooks";
import { useRouter } from "next/navigation";

const STATUS_STYLE: Record<string, string> = {
  live: "bg-[#1affa0]/10 text-[#1affa0] border border-[#1affa0]/20",
  review: "bg-yellow-400/10 text-yellow-400 border border-yellow-400/20",
  draft: "bg-white/5 text-white/40 border border-white/10",
  processing: "bg-blue-400/10 text-blue-400 border border-blue-400/20",
};

export default function DashboardPage() {
  const { data: analytics, loading: aLoading } = useAnalytics(30);
  const { releases, loading: rLoading } = useReleases();
  const { data: earnings, loading: eLoading } = useEarnings();
  const router = useRouter();

  const stats = [
    { label: "Available Balance", value: earnings ? `$${earnings.balance?.toFixed(2)}` : "—", color: "#1affa0", icon: "💰", change: "+12.4%" },
    { label: "Total Streams", value: analytics ? (analytics.totals?.streams >= 1000000 ? `${(analytics.totals.streams / 1000000).toFixed(1)}M` : analytics.totals?.streams?.toLocaleString() || "0") : "—", color: "#3d8bff", icon: "🎧", change: "+8.2%" },
    { label: "Active Releases", value: releases.filter((r) => r.status === "live").length || "—", color: "#ff8c55", icon: "🎵", change: `${releases.length} total` },
    { label: "Unique Listeners", value: analytics ? (analytics.totals?.listeners?.toLocaleString() || "0") : "—", color: "#a855f7", icon: "🌍", change: "+14.1%" },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-7">
        <div>
          <h1 className="font-syne font-black text-2xl md:text-[26px] tracking-tight">Good evening 👋</h1>
          <p className="text-sm text-white/42 mt-1">Here's what's happening with your music today.</p>
        </div>
        <div className="flex gap-2.5">
          <button onClick={() => router.push("/dashboard/upload")} className="px-4 py-2 bg-white/[0.04] border border-white/13 rounded-xl text-sm font-semibold text-white cursor-pointer hover:bg-white/[0.07] transition-colors border-none" style={{ border: "1px solid rgba(255,255,255,0.13)" }}>
            ⬆ Upload
          </button>
          <button onClick={() => router.push("/dashboard/analytics")} className="px-4 py-2 bg-[#ff3d00] rounded-xl text-sm font-semibold text-white cursor-pointer hover:bg-[#ff6b35] transition-colors border-none">
            📊 Analytics
          </button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-5 hover:bg-white/[0.07] hover:border-white/13 hover:-translate-y-0.5 transition-all duration-250 relative overflow-hidden">
            <div className="absolute top-3.5 right-3.5 text-xl opacity-10">{s.icon}</div>
            <p className="text-[10px] font-bold tracking-widest uppercase text-white/42 mb-2.5">{s.label}</p>
            <p className="font-syne font-black text-2xl md:text-[28px] leading-none mb-2" style={{ color: s.color }}>
              {aLoading || eLoading || rLoading ? <span className="inline-block w-16 h-7 bg-white/10 rounded animate-pulse" /> : s.value}
            </p>
            <p className="text-[11px] text-white/42">{s.change}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="flex flex-wrap gap-2.5 mb-6">
        {[
          { label: "⬆ Upload Release", action: () => router.push("/dashboard/upload") },
          { label: "🔗 Smart Link", action: () => {} },
          { label: "📋 Pitch Playlist", action: () => router.push("/dashboard/marketing") },
          { label: "💸 Withdraw", action: () => router.push("/dashboard/earnings") },
        ].map((btn) => (
          <button key={btn.label} onClick={btn.action}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold text-white cursor-pointer hover:bg-white/[0.07] hover:text-[#ff8c55] transition-all duration-200 bg-white/[0.04]"
            style={{ border: "1px solid rgba(255,255,255,0.13)" }}>
            {btn.label}
          </button>
        ))}
      </div>

      {/* Recent releases table */}
      <div className="flex items-center justify-between mb-3.5">
        <h2 className="font-syne font-bold text-sm">Recent Releases</h2>
        <button onClick={() => router.push("/dashboard/releases")} className="text-xs text-[#ff8c55] bg-transparent border-none cursor-pointer hover:underline">View all →</button>
      </div>

      <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl overflow-hidden">
        {rLoading ? (
          <div className="p-8 text-center text-white/30 text-sm">Loading releases...</div>
        ) : releases.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-white/30 text-sm mb-4">No releases yet.</p>
            <button onClick={() => router.push("/dashboard/upload")} className="px-5 py-2.5 bg-[#ff3d00] text-white text-sm font-semibold rounded-xl border-none cursor-pointer hover:bg-[#ff6b35] transition-colors">
              Upload your first track →
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {["Release", "Type", "Date", "Streams", "Revenue", "Status"].map((h) => (
                    <th key={h} className="text-left text-[10px] font-bold tracking-widest uppercase text-white/42 px-4 py-3 border-b border-white/[0.07] bg-white/[0.02] whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {releases.slice(0, 5).map((r) => (
                  <tr key={r.id} className="hover:bg-white/[0.02] cursor-pointer" onClick={() => router.push(`/dashboard/releases`)}>
                    <td className="px-4 py-3 border-b border-white/[0.07]">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg flex-shrink-0 overflow-hidden">
                          {r.cover_url ? <img src={r.cover_url} alt={r.title} className="w-full h-full object-cover" /> : <div className="w-full h-full" style={{ background: "linear-gradient(135deg,#ff5c1a,#3d8bff)" }} />}
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{r.title}</p>
                          <p className="text-[11px] text-white/40">{r.label_name || "Tiki Ziki"}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 border-b border-white/[0.07] text-sm capitalize">{r.type}</td>
                    <td className="px-4 py-3 border-b border-white/[0.07] text-sm text-white/50 whitespace-nowrap">{r.release_date || "TBD"}</td>
                    <td className="px-4 py-3 border-b border-white/[0.07] text-sm">—</td>
                    <td className="px-4 py-3 border-b border-white/[0.07] text-sm text-[#1affa0]">—</td>
                    <td className="px-4 py-3 border-b border-white/[0.07]">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${STATUS_STYLE[r.status] || STATUS_STYLE.draft}`}>
                        {r.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
