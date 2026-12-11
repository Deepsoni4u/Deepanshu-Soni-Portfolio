import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";
export async function POST(request: Request) {
  try { const body = await request.json(); const path = String(body.path ?? "/").slice(0,300); const referrer = String(body.referrer ?? "").slice(0,500); const ua = request.headers.get("user-agent") ?? "";
    if (ua.length > 1000) return NextResponse.json({ ok: true });
    const db = createSupabaseAdminClient(); const { error } = await db.from("analytics_events").insert({ event_name: "page_view", path, referrer: referrer || null, user_agent: ua.slice(0,500) });
    if (error) console.error("Analytics insert failed:", error.message); return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ ok: true }); }
}
