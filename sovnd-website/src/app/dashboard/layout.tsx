"use client";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const NAV = [
  { label: "Overview", href: "/dashboard", icon: "⊞", section: "Main" },
  { label: "My Releases", href: "/dashboard/releases", icon: "🎵", badge: null, section: "Main" },
  { label: "Upload Music", href: "/dashboard/upload", icon: "⬆", section: "Main" },
  { label: "Analytics", href: "/dashboard/analytics", icon: "📊", section: "Insights" },
  { label: "Earnings", href: "/dashboard/earnings", icon: "💰", section: "Insights" },
  { label: "Marketing", href: "/dashboard/marketing", icon: "🎯", isNew: true, section: "Tools" },
  { label: "Publishing", href: "/dashboard/publishing", icon: "📝", section: "Tools" },
  { label: "Settings", href: "/dashboard/settings", icon: "⚙️", section: "Tools" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  const sections = [...new Set(NAV.map((n) => n.section))];

  const SidebarContent = () => (
    <>
      <div className="font-syne font-black text-lg tracking-[0.2em] px-5 pb-5 border-b border-white/[0.07]" style={{ background: "linear-gradient(135deg,#fff,#ff8c55)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
        SOVND
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        {sections.map((section) => (
          <div key={section}>
            <p className="text-[9px] font-bold tracking-[0.2em] uppercase text-white/20 px-5 pt-4 pb-1.5">{section}</p>
            {NAV.filter((n) => n.section === section).map((item) => {
              const active = pathname === item.href;
              return (
                <button key={item.href}
                  onClick={() => { router.push(item.href); setMobileOpen(false); }}
                  className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-left transition-all duration-150 border-l-2 border-transparent cursor-pointer bg-transparent rounded-r-lg mr-2 ${active ? "text-[#ff8c55] bg-[#ff3d00]/08 border-l-[#ff3d00]" : "text-white/42 hover:text-white hover:bg-white/[0.04] hover:border-l-[#ff3d00]/40"}`}
                  style={active ? { borderLeftColor: "#ff3d00", background: "rgba(255,61,0,0.08)" } : {}}>
                  <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm flex-shrink-0 ${active ? "bg-[#ff3d00]/15" : "bg-white/[0.04]"}`}>{item.icon}</span>
                  <span className="flex-1">{item.label}</span>
                  {item.isNew && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#1affa0]/10 text-[#1affa0] border border-[#1affa0]/20">NEW</span>}
                </button>
              );
            })}
            <div className="h-px bg-white/[0.07] mx-5 mt-3" />
          </div>
        ))}
      </div>

      {/* User card */}
      <div className="p-3 border-t border-white/[0.07]">
        <div className="bg-white/[0.04] border border-white/[0.07] rounded-xl p-3 flex items-center gap-3 cursor-pointer hover:bg-white/[0.07] transition-colors">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center font-syne font-bold text-xs flex-shrink-0" style={{ background: "linear-gradient(135deg,#ff3d00,#3d8bff)" }}>TZ</div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold truncate">Tiki Ziki</p>
            <p className="text-[10px] text-white/40">Label Owner</p>
          </div>
          <button onClick={handleSignOut} className="text-white/30 hover:text-white text-xs transition-colors bg-transparent border-none cursor-pointer" title="Sign out">↩</button>
        </div>
      </div>
    </>
  );

  return (
    <div className="flex flex-col h-screen bg-[#07090e] overflow-hidden">
      {/* Mobile topbar */}
      <div className="md:hidden flex items-center justify-between px-4 h-14 border-b border-white/[0.07] bg-[#07090e]/95 backdrop-blur-xl flex-shrink-0 z-50">
        <span className="font-syne font-black text-base tracking-[0.2em]" style={{ background: "linear-gradient(135deg,#fff,#ff8c55)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>SOVND</span>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="flex flex-col gap-1 p-1 bg-transparent border-none cursor-pointer">
          <span className={`block w-5 h-0.5 bg-white rounded transition-all duration-250 ${mobileOpen ? "translate-y-1.5 rotate-45" : ""}`} />
          <span className={`block w-5 h-0.5 bg-white rounded transition-all duration-250 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-white rounded transition-all duration-250 ${mobileOpen ? "-translate-y-1.5 -rotate-45" : ""}`} />
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Desktop sidebar */}
        <aside className="hidden md:flex flex-col w-[220px] border-r border-white/[0.07] bg-[#07090e]/70 flex-shrink-0">
          <div className="pt-5 pb-0"><SidebarContent /></div>
        </aside>

        {/* Mobile sidebar drawer */}
        {mobileOpen && (
          <div className="md:hidden fixed inset-0 z-40 flex">
            <div className="flex flex-col w-[260px] bg-[#07090e] border-r border-white/[0.07] pt-4">
              <SidebarContent />
            </div>
            <div className="flex-1 bg-black/50" onClick={() => setMobileOpen(false)} />
          </div>
        )}

        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
