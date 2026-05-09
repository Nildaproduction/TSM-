import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

// GET /api/releases/[id]
export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data, error } = await supabase
    .from("releases")
    .select(`*, tracks(*), smart_links(*), playlist_pitches(*)`)
    .eq("id", params.id)
    .eq("owner_id", user.id)
    .single();

  if (error || !data) return NextResponse.json({ error: "Release not found" }, { status: 404 });
  return NextResponse.json({ release: data });
}

// PATCH /api/releases/[id]
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();

  const { data, error } = await supabase
    .from("releases")
    .update({ ...body, updated_at: new Date().toISOString() })
    .eq("id", params.id)
    .eq("owner_id", user.id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ release: data });
}

// DELETE /api/releases/[id]
export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  // Also delete audio files from storage
  const { data: tracks } = await supabase
    .from("tracks")
    .select("audio_url")
    .eq("release_id", params.id);

  if (tracks?.length) {
    const paths = tracks
      .filter((t) => t.audio_url)
      .map((t) => t.audio_url!.split("/audio/")[1]);
    if (paths.length) await supabase.storage.from("audio").remove(paths);
  }

  const { error } = await supabase
    .from("releases")
    .delete()
    .eq("id", params.id)
    .eq("owner_id", user.id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
