"use client";
import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

// ── useUser ──────────────────────────────
export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  return { user, loading };
}

// ── useProfile ───────────────────────────
export function useProfile(userId?: string) {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    if (!userId) return;
    supabase.from("profiles").select("*").eq("id", userId).single()
      .then(({ data }) => { setProfile(data); setLoading(false); });
  }, [userId]);

  return { profile, loading };
}

// ── useReleases ───────────────────────────
export function useReleases() {
  const [releases, setReleases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReleases = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/releases");
    if (res.ok) {
      const data = await res.json();
      setReleases(data.releases || []);
    } else {
      setError("Failed to load releases");
    }
    setLoading(false);
  }, []);

  useEffect(() => { fetchReleases(); }, [fetchReleases]);

  return { releases, loading, error, refetch: fetchReleases };
}

// ── useAnalytics ──────────────────────────
export function useAnalytics(days = 30) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/analytics?days=${days}`)
      .then((r) => r.json())
      .then((d) => { setData(d); setLoading(false); });
  }, [days]);

  return { data, loading };
}

// ── useEarnings ───────────────────────────
export function useEarnings() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/earnings")
      .then((r) => r.json())
      .then((d) => { setData(d); setLoading(false); });
  }, []);

  return { data, loading };
}

// ── useUpload ─────────────────────────────
export function useUpload() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const upload = async (
    file: File,
    type: "audio" | "artwork",
    releaseId: string,
    trackId?: string
  ) => {
    setUploading(true);
    setProgress(0);

    const form = new FormData();
    form.append("file", file);
    form.append("type", type);
    form.append("releaseId", releaseId);
    if (trackId) form.append("trackId", trackId);

    // Simulate progress (real XHR progress would need fetch alternative)
    const progressInterval = setInterval(() => {
      setProgress((p) => Math.min(p + 10, 90));
    }, 200);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: form });
      clearInterval(progressInterval);
      setProgress(100);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      return data;
    } catch (err) {
      clearInterval(progressInterval);
      throw err;
    } finally {
      setUploading(false);
      setTimeout(() => setProgress(0), 1000);
    }
  };

  return { upload, uploading, progress };
}
