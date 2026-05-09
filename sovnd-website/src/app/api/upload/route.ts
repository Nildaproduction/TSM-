import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const MAX_AUDIO_MB = 500;
const MAX_ARTWORK_MB = 10;

export async function POST(req: NextRequest) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  const type = formData.get("type") as string; // "audio" or "artwork"
  const releaseId = formData.get("releaseId") as string;
  const trackId = formData.get("trackId") as string | null;

  if (!file || !type || !releaseId) {
    return NextResponse.json({ error: "Missing file, type, or releaseId" }, { status: 400 });
  }

  // Validate file type
  const isAudio = type === "audio";
  const isArtwork = type === "artwork";

  if (!isAudio && !isArtwork) {
    return NextResponse.json({ error: "Type must be 'audio' or 'artwork'" }, { status: 400 });
  }

  // Check file size
  const sizeMB = file.size / 1024 / 1024;
  if (isAudio && sizeMB > MAX_AUDIO_MB) {
    return NextResponse.json({ error: `Audio files must be under ${MAX_AUDIO_MB}MB` }, { status: 413 });
  }
  if (isArtwork && sizeMB > MAX_ARTWORK_MB) {
    return NextResponse.json({ error: `Artwork must be under ${MAX_ARTWORK_MB}MB` }, { status: 413 });
  }

  // Validate mime types
  const AUDIO_TYPES = ["audio/mpeg", "audio/wav", "audio/flac", "audio/x-wav", "audio/aiff"];
  const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

  if (isAudio && !AUDIO_TYPES.includes(file.type)) {
    return NextResponse.json({ error: "Audio must be WAV, FLAC, or MP3" }, { status: 400 });
  }
  if (isArtwork && !IMAGE_TYPES.includes(file.type)) {
    return NextResponse.json({ error: "Artwork must be JPG, PNG, or WebP" }, { status: 400 });
  }

  // Build storage path: userId/releaseId/filename
  const ext = file.name.split(".").pop();
  const timestamp = Date.now();
  const bucket = isAudio ? "audio" : "artwork";
  const path = `${user.id}/${releaseId}/${trackId || "cover"}_${timestamp}.${ext}`;

  // Convert File to ArrayBuffer for upload
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const { data: uploadData, error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(path, buffer, {
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) {
    console.error("Storage upload error:", uploadError);
    return NextResponse.json({ error: uploadError.message }, { status: 500 });
  }

  // Get public URL (artwork) or signed URL (audio)
  let url: string;
  if (isArtwork) {
    const { data: urlData } = supabase.storage.from("artwork").getPublicUrl(path);
    url = urlData.publicUrl;
  } else {
    const { data: urlData, error: urlError } = await supabase.storage
      .from("audio")
      .createSignedUrl(path, 60 * 60 * 24); // 24h signed URL
    if (urlError) return NextResponse.json({ error: urlError.message }, { status: 500 });
    url = urlData.signedUrl;
  }

  // Update DB record
  if (isArtwork) {
    await supabase.from("releases").update({ cover_url: url }).eq("id", releaseId).eq("owner_id", user.id);
  } else if (trackId) {
    await supabase.from("tracks").update({
      audio_url: `${user.id}/${releaseId}/${trackId}_${timestamp}.${ext}`, // store path not signed URL
      audio_size_mb: Math.round(sizeMB * 100) / 100,
      audio_format: ext?.toUpperCase(),
    }).eq("id", trackId).eq("owner_id", user.id);
  }

  return NextResponse.json({
    success: true,
    path: uploadData.path,
    url,
    size_mb: Math.round(sizeMB * 100) / 100,
  });
}
