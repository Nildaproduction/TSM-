import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(req: NextRequest) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  // Available balance
  const { data: available } = await supabase
    .from("earnings")
    .select("amount_usd")
    .eq("owner_id", user.id)
    .eq("status", "available");

  const balance = (available || []).reduce((sum, r) => sum + Number(r.amount_usd), 0);

  // Total earnings
  const { data: allEarnings } = await supabase
    .from("earnings")
    .select("amount_usd, platform, period_start, status")
    .eq("owner_id", user.id)
    .order("period_start", { ascending: false });

  // Payouts history
  const { data: payouts } = await supabase
    .from("payouts")
    .select("*")
    .eq("owner_id", user.id)
    .order("created_at", { ascending: false })
    .limit(20);

  const totalAllTime = (allEarnings || []).reduce((s, r) => s + Number(r.amount_usd), 0);

  // By platform breakdown
  const platformMap: Record<string, number> = {};
  (allEarnings || []).forEach((r) => {
    if (r.platform) platformMap[r.platform] = (platformMap[r.platform] || 0) + Number(r.amount_usd);
  });

  return NextResponse.json({
    balance: Math.round(balance * 100) / 100,
    totalAllTime: Math.round(totalAllTime * 100) / 100,
    byPlatform: Object.entries(platformMap).map(([platform, amount]) => ({ platform, amount })),
    payouts: payouts || [],
    recentEarnings: (allEarnings || []).slice(0, 50),
  });
}
