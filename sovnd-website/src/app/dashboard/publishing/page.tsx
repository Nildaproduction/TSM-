"use client";

export default function PublishingPage() {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-7">
        <div>
          <h1 className="font-syne font-black text-2xl md:text-[26px] tracking-tight">Publishing</h1>
          <p className="text-sm text-white/42 mt-1">Manage compositions and collect publishing royalties</p>
        </div>
        <button className="px-5 py-2.5 bg-[#ff3d00] rounded-xl text-sm font-semibold text-white cursor-pointer hover:bg-[#ff6b35] transition-colors border-none">
          + Register Composition
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Registered Works", value: "28", color: "#ff8c55" },
          { label: "Publishing Royalties", value: "$1,240.80", color: "#1affa0" },
          { label: "Territories", value: "22", color: "#3d8bff" },
        ].map((s) => (
          <div key={s.label} className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-5">
            <p className="text-[10px] font-bold tracking-widest uppercase text-white/42 mb-2">{s.label}</p>
            <p className="font-syne font-black text-2xl" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr>{["Composition", "ISRC", "Writers", "Publisher", "Royalties", "Status"].map((h) => (
              <th key={h} className="text-left text-[10px] font-bold tracking-widest uppercase text-white/42 px-4 py-3 border-b border-white/[0.07] bg-white/[0.02] whitespace-nowrap">{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {[
              { title: "Midnight Echo", isrc: "NG-Z11-26-00001", writers: "Tiki Ziki (100%)", pub: "SOVND Publishing", royalties: "$420.40", status: "active" },
              { title: "Neon Drift", isrc: "NG-Z11-26-00002", writers: "Tiki Ziki (70%), J. Doe (30%)", pub: "SOVND Publishing", royalties: "$580.20", status: "active" },
              { title: "Solar Drift", isrc: "Pending", writers: "Tiki Ziki (100%)", pub: "SOVND Publishing", royalties: "—", status: "pending" },
            ].map((c) => (
              <tr key={c.title} className="hover:bg-white/[0.02]">
                <td className="px-4 py-3 border-b border-white/[0.07]">
                  <p className="text-sm font-semibold">{c.title}</p>
                </td>
                <td className="px-4 py-3 border-b border-white/[0.07] font-mono text-xs text-white/40">{c.isrc}</td>
                <td className="px-4 py-3 border-b border-white/[0.07] text-xs text-white/60">{c.writers}</td>
                <td className="px-4 py-3 border-b border-white/[0.07] text-xs text-white/60">{c.pub}</td>
                <td className="px-4 py-3 border-b border-white/[0.07] text-sm text-[#1affa0] font-semibold">{c.royalties}</td>
                <td className="px-4 py-3 border-b border-white/[0.07]">
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${c.status === "active" ? "bg-[#1affa0]/10 text-[#1affa0] border border-[#1affa0]/20" : "bg-yellow-400/10 text-yellow-400 border border-yellow-400/20"}`}>
                    {c.status.toUpperCase()}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
