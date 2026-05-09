"use client";
import { useEarnings } from "@/hooks";

export default function EarningsPage() {
  const { data, loading } = useEarnings();

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-7">
        <div>
          <h1 className="font-syne font-black text-2xl md:text-[26px] tracking-tight">Earnings</h1>
          <p className="text-sm text-white/42 mt-1">Your royalties and payout history</p>
        </div>
        <button className="px-5 py-2.5 bg-[#ff3d00] rounded-xl text-sm font-semibold text-white cursor-pointer hover:bg-[#ff6b35] transition-colors border-none">
          💸 Withdraw Funds
        </button>
      </div>

      {/* Balance card */}
      <div className="rounded-2xl p-6 md:p-8 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6" style={{ background: "linear-gradient(135deg,rgba(255,61,0,0.1),rgba(61,139,255,0.06))", border: "1px solid rgba(255,61,0,0.22)" }}>
        <div>
          <p className="text-[10px] font-bold tracking-widest uppercase text-white/42 mb-1.5">Available to Withdraw</p>
          <p className="font-syne font-black text-4xl md:text-5xl text-[#1affa0]">
            {loading ? <span className="inline-block w-36 h-12 bg-white/10 rounded animate-pulse" /> : `$${data?.balance?.toFixed(2) ?? "0.00"}`}
          </p>
          <p className="text-xs text-white/40 mt-2">Next payout: June 1, 2026</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-bold tracking-widest uppercase text-white/42 mb-1.5">Payout Method</p>
          <p className="text-sm font-semibold">Payoneer · ****4821</p>
          <button className="text-xs text-[#ff8c55] bg-transparent border-none cursor-pointer hover:underline mt-1">Change method →</button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "This Month", value: "$1,240", color: "#1affa0" },
          { label: "Last Month", value: "$1,108", color: "#3d8bff" },
          { label: "This Year", value: data ? `$${data.totalAllTime?.toFixed(0)}` : "—", color: "#ff8c55" },
          { label: "All Time", value: data ? `$${data.totalAllTime?.toFixed(0)}` : "—", color: "#a855f7" },
        ].map((s) => (
          <div key={s.label} className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-5">
            <p className="text-[10px] font-bold tracking-widest uppercase text-white/42 mb-2">{s.label}</p>
            <p className="font-syne font-black text-2xl" style={{ color: s.color }}>{loading ? "—" : s.value}</p>
          </div>
        ))}
      </div>

      {/* Payout history */}
      <h2 className="font-syne font-bold text-sm mb-3.5">Payout History</h2>
      <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-white/30 text-sm">Loading...</div>
        ) : data?.payouts?.length === 0 ? (
          <div className="p-10 text-center text-white/30 text-sm">No payouts yet. Keep growing your streams!</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>{["Date", "Period", "Amount", "Method", "Status"].map((h) => (
                  <th key={h} className="text-left text-[10px] font-bold tracking-widest uppercase text-white/42 px-4 py-3 border-b border-white/[0.07] bg-white/[0.02]">{h}</th>
                ))}</tr>
              </thead>
              <tbody>
                {(data?.payouts || []).map((p: any) => (
                  <tr key={p.id} className="hover:bg-white/[0.02]">
                    <td className="px-4 py-3 border-b border-white/[0.07] text-sm">{new Date(p.created_at).toLocaleDateString()}</td>
                    <td className="px-4 py-3 border-b border-white/[0.07] text-sm text-white/50">{p.period || "—"}</td>
                    <td className="px-4 py-3 border-b border-white/[0.07] text-sm text-[#1affa0] font-semibold">${Number(p.amount_usd).toFixed(2)}</td>
                    <td className="px-4 py-3 border-b border-white/[0.07] text-sm text-white/60 capitalize">{p.method}</td>
                    <td className="px-4 py-3 border-b border-white/[0.07]">
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#1affa0]/10 text-[#1affa0] border border-[#1affa0]/20">
                        {p.status.toUpperCase()}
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
