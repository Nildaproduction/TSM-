"use client";
import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useUpload } from "@/hooks";

const GENRES = ["Afrobeats", "Afropop", "Hip-Hop", "R&B", "Pop", "Electronic", "Gospel", "Dancehall", "Reggae", "Jazz", "Classical", "Soul", "Other"];
const PLATFORMS = ["Spotify", "Apple Music", "YouTube Music", "TikTok", "Amazon Music", "Deezer", "Tidal", "Boomplay", "Audiomack", "Beatport"];

type Step = 1 | 2 | 3 | 4;

export default function UploadPage() {
  const router = useRouter();
  const { upload, uploading, progress } = useUpload();
  const audioRef = useRef<HTMLInputElement>(null);
  const artRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<Step>(1);
  const [releaseId, setReleaseId] = useState<string | null>(null);
  const [audioFiles, setAudioFiles] = useState<File[]>([]);
  const [artwork, setArtwork] = useState<File | null>(null);
  const [artPreview, setArtPreview] = useState<string | null>(null);
  const [uploadedAudio, setUploadedAudio] = useState<string[]>([]);
  const [form, setForm] = useState({ title: "", type: "single", genre: "Afrobeats", language: "English", description: "", release_date: "", label_name: "", platforms: PLATFORMS.map((p) => p.toLowerCase().replace(/ /g, "_")) });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onArtDrop = useCallback((file: File) => {
    setArtwork(file);
    setArtPreview(URL.createObjectURL(file));
  }, []);

  const onAudioDrop = useCallback((files: File[]) => {
    setAudioFiles((prev) => [...prev, ...files]);
  }, []);

  // Step 1: Create the release record
  const handleCreateRelease = async () => {
    if (!form.title) { setError("Please enter a release title."); return; }
    setSaving(true); setError(null);
    const res = await fetch("/api/releases", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) { setError(data.error); setSaving(false); return; }
    setReleaseId(data.release.id);
    setStep(2);
    setSaving(false);
  };

  // Step 2: Upload artwork
  const handleUploadArtwork = async () => {
    if (!artwork || !releaseId) { setStep(3); return; }
    setSaving(true); setError(null);
    try {
      await upload(artwork, "artwork", releaseId);
      setStep(3);
    } catch (e: any) { setError(e.message); }
    setSaving(false);
  };

  // Step 3: Upload audio files
  const handleUploadAudio = async () => {
    if (!audioFiles.length || !releaseId) { setStep(4); return; }
    setSaving(true); setError(null);
    try {
      for (const file of audioFiles) {
        const res = await fetch("/api/releases", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: file.name.replace(/\.[^/.]+$/, ""), release_id: releaseId, owner_id: "me" }) });
        // Create a track record first to get a trackId
        const trackRes = await fetch("/api/releases/" + releaseId, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: "processing" }) });
        await upload(file, "audio", releaseId, `track_${Date.now()}`);
        setUploadedAudio((p) => [...p, file.name]);
      }
      setStep(4);
    } catch (e: any) { setError(e.message); }
    setSaving(false);
  };

  // Step 4: Submit for review
  const handleSubmitForReview = async () => {
    if (!releaseId) return;
    setSaving(true);
    await fetch("/api/releases/" + releaseId, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: "review" }) });
    setSaving(false);
    router.push("/dashboard/releases");
  };

  const steps = [
    { n: 1, label: "Release Info" },
    { n: 2, label: "Artwork" },
    { n: 3, label: "Audio Files" },
    { n: 4, label: "Review & Submit" },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="font-syne font-black text-2xl md:text-[26px] tracking-tight mb-1">Upload Music</h1>
        <p className="text-sm text-white/42">Distribute to 150+ platforms worldwide</p>
      </div>

      {/* Step indicators */}
      <div className="flex items-center gap-0 mb-10">
        {steps.map((s, i) => (
          <div key={s.n} className="flex items-center flex-1">
            <div className="flex flex-col items-center gap-1.5">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 z-10 ${step > s.n ? "bg-[#1affa0] border-[#1affa0] text-black" : step === s.n ? "bg-[#ff3d00] border-[#ff3d00] text-white" : "bg-transparent border-white/20 text-white/30"}`}>
                {step > s.n ? "✓" : s.n}
              </div>
              <span className={`text-[9px] font-semibold uppercase tracking-wider whitespace-nowrap ${step >= s.n ? "text-white/70" : "text-white/25"}`}>{s.label}</span>
            </div>
            {i < steps.length - 1 && <div className={`flex-1 h-px mx-2 mb-4 ${step > s.n ? "bg-[#1affa0]/40" : "bg-white/10"}`} />}
          </div>
        ))}
      </div>

      {error && <div className="mb-5 p-3.5 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">{error}</div>}

      {/* STEP 1 — Release Info */}
      {step === 1 && (
        <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-6 md:p-8">
          <h2 className="font-syne font-bold text-base mb-6">Release Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label className="text-[10px] font-bold tracking-widest uppercase text-white/42">Release Title *</label>
              <input type="text" placeholder="e.g. Midnight Echo" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-[#f5f5f0] text-sm outline-none focus:border-[#ff3d00]/40 placeholder:text-white/25 transition-colors" />
            </div>
            {[
              { key: "type", label: "Type", type: "select", opts: ["single", "ep", "album"] },
              { key: "genre", label: "Genre", type: "select", opts: GENRES },
              { key: "language", label: "Language", type: "select", opts: ["English", "Portuguese", "Spanish", "French", "Yoruba", "Igbo", "Hausa", "Other"] },
              { key: "label_name", label: "Label Name", type: "text", placeholder: "Optional" },
              { key: "release_date", label: "Release Date", type: "date" },
              { key: "copyright_year", label: "Copyright Year", type: "number", placeholder: new Date().getFullYear().toString() },
            ].map((field) => (
              <div key={field.key} className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold tracking-widest uppercase text-white/42">{field.label}</label>
                {field.type === "select" ? (
                  <select value={(form as any)[field.key]} onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-[#f5f5f0] text-sm outline-none appearance-none focus:border-[#ff3d00]/40 cursor-pointer">
                    {field.opts!.map((o) => <option key={o} value={o} className="bg-[#0b0e16]">{o.charAt(0).toUpperCase() + o.slice(1)}</option>)}
                  </select>
                ) : (
                  <input type={field.type} placeholder={field.placeholder} value={(form as any)[field.key]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-[#f5f5f0] text-sm outline-none focus:border-[#ff3d00]/40 placeholder:text-white/25 transition-colors" />
                )}
              </div>
            ))}
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label className="text-[10px] font-bold tracking-widest uppercase text-white/42">Description</label>
              <textarea placeholder="Optional description..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3} className="bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-[#f5f5f0] text-sm outline-none focus:border-[#ff3d00]/40 placeholder:text-white/25 transition-colors resize-none" />
            </div>
          </div>
          <button onClick={handleCreateRelease} disabled={saving}
            className="w-full py-3.5 bg-[#ff3d00] hover:bg-[#ff6b35] disabled:opacity-50 text-white font-syne font-black text-sm tracking-widest uppercase rounded-xl border-none cursor-pointer transition-colors">
            {saving ? "Saving..." : "Save & Continue →"}
          </button>
        </div>
      )}

      {/* STEP 2 — Artwork */}
      {step === 2 && (
        <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-6 md:p-8">
          <h2 className="font-syne font-bold text-base mb-6">Cover Artwork</h2>
          <input ref={artRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => e.target.files?.[0] && onArtDrop(e.target.files[0])} />
          <div onClick={() => artRef.current?.click()}
            className="border-2 border-dashed border-white/15 rounded-xl p-10 text-center cursor-pointer hover:border-[#ff3d00]/40 hover:bg-[#ff3d00]/[0.03] transition-all duration-250 mb-6 relative overflow-hidden"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) onArtDrop(f); }}>
            {artPreview ? (
              <img src={artPreview} alt="Artwork preview" className="w-48 h-48 object-cover rounded-xl mx-auto" />
            ) : (
              <>
                <div className="text-4xl mb-3">🖼</div>
                <p className="font-syne font-bold text-base mb-1.5">Drop cover artwork here</p>
                <p className="text-sm text-white/40">3000×3000px · JPG, PNG or WebP · Max 10MB</p>
              </>
            )}
          </div>
          {uploading && (
            <div className="mb-4">
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden"><div className="h-full bg-[#ff3d00] rounded-full transition-all" style={{ width: `${progress}%` }} /></div>
              <p className="text-xs text-white/40 mt-1.5">Uploading... {progress}%</p>
            </div>
          )}
          <div className="flex gap-3">
            <button onClick={() => setStep(3)} className="flex-1 py-3 bg-white/[0.04] border border-white/13 rounded-xl text-sm font-semibold text-white/60 cursor-pointer hover:bg-white/[0.07] transition-colors" style={{ border: "1px solid rgba(255,255,255,0.13)" }}>Skip for now</button>
            <button onClick={handleUploadArtwork} disabled={saving || uploading}
              className="flex-1 py-3 bg-[#ff3d00] hover:bg-[#ff6b35] disabled:opacity-50 text-white font-syne font-black text-sm tracking-wider uppercase rounded-xl border-none cursor-pointer transition-colors">
              {saving ? "Uploading..." : "Upload & Continue →"}
            </button>
          </div>
        </div>
      )}

      {/* STEP 3 — Audio */}
      {step === 3 && (
        <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-6 md:p-8">
          <h2 className="font-syne font-bold text-base mb-2">Audio Files</h2>
          <p className="text-xs text-white/40 mb-6">WAV or FLAC preferred · 44.1kHz · 16-bit minimum · Max 500MB per file</p>
          <input ref={audioRef} type="file" accept="audio/mpeg,audio/wav,audio/flac,audio/x-wav" multiple className="hidden"
            onChange={(e) => e.target.files && onAudioDrop(Array.from(e.target.files))} />
          <div onClick={() => audioRef.current?.click()}
            className="border-2 border-dashed border-white/15 rounded-xl p-10 text-center cursor-pointer hover:border-[#ff3d00]/40 hover:bg-[#ff3d00]/[0.03] transition-all duration-250 mb-4"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); onAudioDrop(Array.from(e.dataTransfer.files)); }}>
            <div className="text-4xl mb-3">🎵</div>
            <p className="font-syne font-bold text-base mb-1.5">Drop audio files here</p>
            <p className="text-sm text-white/40">Supports WAV, FLAC, MP3 · Multiple files for EP/Album</p>
          </div>

          {audioFiles.length > 0 && (
            <div className="flex flex-col gap-2 mb-4">
              {audioFiles.map((f, i) => (
                <div key={i} className="flex items-center gap-3 bg-white/[0.04] border border-white/[0.07] rounded-xl px-4 py-3">
                  <span className="text-lg">🎵</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{f.name}</p>
                    <p className="text-xs text-white/40">{(f.size / 1024 / 1024).toFixed(1)} MB</p>
                  </div>
                  {uploadedAudio.includes(f.name) ? (
                    <span className="text-[#1affa0] text-xs font-bold">✓ Uploaded</span>
                  ) : (
                    <button onClick={() => setAudioFiles((p) => p.filter((_, j) => j !== i))} className="text-white/30 hover:text-red-400 bg-transparent border-none cursor-pointer text-sm">✕</button>
                  )}
                </div>
              ))}
            </div>
          )}

          {uploading && (
            <div className="mb-4">
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden"><div className="h-full bg-[#ff3d00] rounded-full transition-all" style={{ width: `${progress}%` }} /></div>
              <p className="text-xs text-white/40 mt-1.5">Uploading... {progress}%</p>
            </div>
          )}

          <div className="flex gap-3">
            <button onClick={() => setStep(2)} className="flex-1 py-3 bg-white/[0.04] border border-white/13 rounded-xl text-sm font-semibold text-white/60 cursor-pointer hover:bg-white/[0.07] transition-colors" style={{ border: "1px solid rgba(255,255,255,0.13)" }}>← Back</button>
            <button onClick={handleUploadAudio} disabled={saving || uploading || audioFiles.length === 0}
              className="flex-1 py-3 bg-[#ff3d00] hover:bg-[#ff6b35] disabled:opacity-50 text-white font-syne font-black text-sm tracking-wider uppercase rounded-xl border-none cursor-pointer transition-colors">
              {saving ? "Uploading..." : "Upload & Continue →"}
            </button>
          </div>
        </div>
      )}

      {/* STEP 4 — Review */}
      {step === 4 && (
        <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-6 md:p-8 text-center">
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="font-syne font-black text-xl mb-2">Ready to Submit!</h2>
          <p className="text-sm text-white/42 mb-6 max-w-sm mx-auto">
            Your release <strong className="text-white">"{form.title}"</strong> is ready. Submit it for review and our team will distribute it to all selected platforms within 48 hours.
          </p>
          <div className="bg-white/[0.03] border border-white/[0.07] rounded-xl p-4 mb-6 text-left">
            <div className="grid grid-cols-2 gap-y-2 text-sm">
              {[["Title", form.title], ["Type", form.type], ["Genre", form.genre], ["Language", form.language], ["Release Date", form.release_date || "TBD"], ["Audio Files", `${uploadedAudio.length} track${uploadedAudio.length !== 1 ? "s" : ""}`]].map(([k, v]) => (
                <div key={k}><span className="text-white/40 text-xs">{k}</span><p className="font-medium capitalize">{v}</p></div>
              ))}
            </div>
          </div>
          <button onClick={handleSubmitForReview} disabled={saving}
            className="w-full py-4 bg-[#ff3d00] hover:bg-[#ff6b35] disabled:opacity-50 text-white font-syne font-black text-sm tracking-widest uppercase rounded-xl border-none cursor-pointer transition-colors">
            {saving ? "Submitting..." : "🚀 Submit for Distribution"}
          </button>
          <p className="text-xs text-white/30 mt-3">You'll receive a confirmation once your release is approved.</p>
        </div>
      )}
    </div>
  );
}
