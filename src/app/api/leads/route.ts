import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const projectType = String(body.projectType ?? "").slice(0,120);
    const budget = String(body.budget ?? "").slice(0,80);
    const timeline = String(body.timeline ?? "").slice(0,80);
    const brief = String(body.brief ?? "").slice(0,5000);
    if (!projectType || !budget || !timeline || !brief) return NextResponse.json({ error: "Project details are incomplete." }, { status: 400 });
    const supabase = createSupabaseAdminClient();
    const { error } = await supabase.from("project_finder_leads").insert({ project_type: projectType, budget, timeline, brief, details: body.details ?? {} });
    if (error) { console.error("Lead insert failed:", error.message); return NextResponse.json({ error: "Could not save your project brief." }, { status: 500 }); }
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
}
