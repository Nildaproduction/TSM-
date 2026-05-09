import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { full_name, email, role, spotify_url } = body;

    if (!full_name || !email || !role) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const supabase = createAdminClient();

    // Check if already requested
    const { data: existing } = await supabase
      .from("invite_requests")
      .select("id, status")
      .eq("email", email)
      .single();

    if (existing) {
      if (existing.status === "approved") {
        return NextResponse.json({ error: "This email already has access. Please log in." }, { status: 409 });
      }
      return NextResponse.json({ error: "You already submitted a request. We'll be in touch!" }, { status: 409 });
    }

    const { error } = await supabase.from("invite_requests").insert({
      full_name,
      email: email.toLowerCase().trim(),
      role,
      spotify_url: spotify_url || null,
    });

    if (error) throw error;

    // TODO: send confirmation email via Resend
    // await sendInviteConfirmationEmail(email, full_name);

    return NextResponse.json({ success: true, message: "Application received! We'll be in touch within 48 hours." });
  } catch (err: any) {
    console.error("Invite request error:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
