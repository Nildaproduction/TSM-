import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(req: NextRequest) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const days = parseInt(searchParams.get("days") || "30");
  const releaseId = searchParams.get("releaseId");

  const since = new Date();
  since.setDate(since.getDate() - days);

  // Get releases owned by user
  const { data: releases } = await supabase
    .from("releases")
    .select("id")
    .eq("owner_id", user.id);

  const releaseIds = releases?.map((r) => r.id) || [];
  if (!releaseIds.length) return NextResponse.json({ totals: {}, byPlatform: [], byDate: [] });

  let query = supabase
    .from("analytics")
    .select("*")
    .in("release_id", releaseId ? [releaseId] : releaseIds)
    .gte("date", since.toISOString().split("T")[0])
    .order("date", { ascending: true });

  const { data: rows, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // Aggregate totals
  const totals = (rows || []).reduce(
    (acc, row) => ({
      streams: acc.streams + (row.streams || 0),
      listeners: acc.listeners + (row.listeners || 0),
      saves: acc.saves + (row.saves || 0),
      playlist_adds: acc.playlist_adds + (row.playlist_adds || 0),
    }),
    { streams: 0, listeners: 0, saves: 0, playlist_adds: 0 }
  );

  // Group by platform
  const platformMap: Record<string, number> = {};
  (rows || []).forEach((row) => {
    if (!row.platform) return;
    platformMap[row.platform] = (platformMap[row.platform] || 0) + (row.streams || 0);
  });
  const byPlatform = Object.entries(platformMap)
    .map(([platform, streams]) => ({ platform, streams }))
    .sort((a, b) => b.streams - a.streams);

  // Group by date
  const dateMap: Record<string, number> = {};
  (rows || []).forEach((row) => {
    if (!row.date) return;
    dateMap[row.date] = (dateMap[row.date] || 0) + (row.streams || 0);
  });
  const byDate = Object.entries(dateMap).map(([date, streams]) => ({ date, streams }));

  return NextResponse.json({ totals, byPlatform, byDate });
}
