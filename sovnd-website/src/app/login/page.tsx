"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);
  const supabase = createClient();
  const router = useRouter();

  const handleSubmit = async () => {
    if (!email || !password) return;
    setLoading(true);
    setMessage(null);

    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) { setMessage({ type: "error", text: error.message }); setLoading(false); return; }
      router.push("/dashboard");
    } else {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) { setMessage({ type: "error", text: error.message }); setLoading(false); return; }
      setMessage({ type: "success", text: "Check your email to confirm your account." });
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4" style={{ background: "linear-gradient(135deg,#050505 0%,#1a0505 50%,#050505 100%)" }}>
      {/* Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse,rgba(255,61,0,0.12) 0%,transparent 70%)", filter: "blur(60px)" }} />

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <a href="/" className="font-syne font-black text-2xl tracking-[0.25em] text-[#f5f5f0] no-underline">SOVND</a>
          <p className="text-white/45 text-sm mt-2">{mode === "login" ? "Welcome back." : "Create your account."}</p>
        </div>

        <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8">
          {/* Toggle */}
          <div className="flex gap-1 p-1 bg-white/[0.04] rounded-xl mb-6">
            {(["login", "signup"] as const).map((m) => (
              <button key={m} onClick={() => setMode(m)}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold capitalize transition-all duration-200 border-none cursor-pointer ${mode === m ? "bg-[#ff3d00] text-white" : "bg-transparent text-white/45 hover:text-white"}`}>
                {m === "login" ? "Sign In" : "Sign Up"}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold tracking-widest uppercase text-white/45">Email</label>
              <input type="email" placeholder="your@email.com" value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                className="bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-[#f5f5f0] text-sm outline-none focus:border-[#ff3d00]/50 placeholder:text-white/25 transition-colors" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold tracking-widest uppercase text-white/45">Password</label>
              <input type="password" placeholder="••••••••" value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                className="bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-[#f5f5f0] text-sm outline-none focus:border-[#ff3d00]/50 placeholder:text-white/25 transition-colors" />
            </div>

            {message && (
              <div className={`p-3 rounded-xl text-sm font-medium text-center ${message.type === "error" ? "bg-red-500/10 border border-red-500/20 text-red-400" : "bg-green-500/10 border border-green-500/20 text-green-400"}`}>
                {message.text}
              </div>
            )}

            <button onClick={handleSubmit} disabled={loading}
              className="w-full py-3.5 bg-[#ff3d00] hover:bg-[#ff6b35] disabled:opacity-50 text-white font-syne font-black text-sm tracking-widest uppercase rounded-xl border-none cursor-pointer transition-colors duration-200 mt-1">
              {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </div>

          <p className="text-center text-xs text-white/30 mt-5">
            Don&apos;t have access yet?{" "}
            <a href="/#contact" className="text-[#ff6b35] no-underline hover:underline">Request an invite →</a>
          </p>
        </div>
      </div>
    </div>
  );
}
