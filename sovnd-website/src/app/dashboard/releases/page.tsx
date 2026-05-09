"use client";
import { useReleases } from "@/hooks";
import { useRouter } from "next/navigation";

const STATUS_STYLE: Record<string, string> = {
  live: "bg-[#1affa0]/10 text-[#1affa0] border border-[#1affa0]/20",
  review: "bg-yellow-400/10 text-yellow-400 border border-yellow-400/20",
  draft: "bg-white/5 text-white/40 border border-white/10",
  processing: "bg-blue-400/10 text-blue-400 border border-blue-400/20",
  takedown: "bg-red-400/10 text-red-400 border border-red-400/20",
};

export default function ReleasesPage() {
  const { releases, loading, refetch } = useReleases();
  const router = useRouter();

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("Delete this release and all its audio files? This cannot be undone.")) return;
    await fetch(`/api/releases/${id}`, { method: "DELETE" });
    refetch();
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-7">
        <div>
          <h1 className="font-syne font-black text-2xl md:text-[26px] tracking-tight">My Releases</h1>
          <p className="text-sm text-white/42 mt-1">{releases.length} releases across all platforms</p>
        </div>
        <button onClick={() => router.push("/dashboard/upload")}
          className="px-5 py-2.5 bg-[#ff3d00] rounded-xl text-sm font-semibold text-white cursor-pointer hover:bg-[#ff6b35] transition-colors border-none">
          ⬆ Upload New
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Total", value: releases.length, color: "#ff8c55" },
          { label: "Live", value: releases.filter((r) => r.status === "live").length, color: "#1affa0" },
          { label: "In Review / Draft", value: releases.filter((r) => r.status !== "live").length, color: "#3d8bff" },
        ].map((s) => (
          <div key={s.label} className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-4 md:p-5">
            <p className="text-[10px] font-bold tracking-widest uppercase text-white/42 mb-2">{s.label}</p>
            <p className="font-syne font-black text-2xl" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-white/30 text-sm">Loading...</div>
        ) : releases.length === 0 ? (
          <div className="p-14 text-center">
            <p className="text-4xl mb-3">🎵</p>
            <p className="text-white/40 text-sm mb-5">No releases yet. Upload your first track to get started.</p>
            <button onClick={() => router.push("/dashboard/upload")}
              className="px-6 py-3 bg-[#ff3d00] text-white text-sm font-semibold rounded-xl border-none cursor-pointer hover:bg-[#ff6b35] transition-colors">
              Upload Music →
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {["Release", "Type", "Tracks", "Released", "Streams", "Revenue", "Status", ""].map((h) => (
                    <th key={h} className="text-left text-[10px] font-bold tracking-widest uppercase text-white/42 px-4 py-3 border-b border-white/[0.07] bg-white/[0.02] whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {releases.map((r) => (
                  <tr key={r.id} className="hover:bg-white/[0.02] cursor-pointer transition-colors">
                    <td className="px-4 py-3 border-b border-white/[0.07]">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg flex-shrink-0 overflow-hidden">
                          {r.cover_url
                            ? <img src={r.cover_url} alt={r.title} className="w-full h-full object-cover" />
                            : <div className="w-full h-full" style={{ background: "linear-gradient(135deg,#ff5c1a,#3d8bff)" }} />}
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{r.title}</p>
                          <p className="text-[11px] text-white/40">{r.label_name || "—"}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 border-b border-white/[0.07] text-sm capitalize">{r.type}</td>
                    <td className="px-4 py-3 border-b border-white/[0.07] text-sm text-white/60">{r.tracks?.[0]?.count ?? "—"}</td>
                    <td className="px-4 py-3 border-b border-white/[0.07] text-sm text-white/50 whitespace-nowrap">{r.release_date || "TBD"}</td>
                    <td className="px-4 py-3 border-b border-white/[0.07] text-sm text-white/50">—</td>
                    <td className="px-4 py-3 border-b border-white/[0.07] text-sm text-[#1affa0]">—</td>
                    <td className="px-4 py-3 border-b border-white/[0.07]">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap ${STATUS_STYLE[r.status] || STATUS_STYLE.draft}`}>
                        {r.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-4 py-3 border-b border-white/[0.07]">
                      <button onClick={(e) => handleDelete(r.id, e)}
                        className="text-white/20 hover:text-red-400 text-xs transition-colors bg-transparent border-none cursor-pointer px-2 py-1">
                        Delete
                      </button>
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
