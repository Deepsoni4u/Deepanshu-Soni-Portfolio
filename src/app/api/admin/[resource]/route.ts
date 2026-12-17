import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";

const allowed = new Set(["portfolio_content", "contact_submissions", "project_finder_leads", "analytics_events"]);
export async function GET(_request: Request, context: { params: Promise<{ resource: string }> }) {
  if (!await requireAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { resource } = await context.params; if (!allowed.has(resource)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const db = createSupabaseAdminClient();
  let query = db.from(resource).select("*").order("created_at", { ascending: false }).limit(300);
  const { data, error } = await query; if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}
export async function POST(request: Request, context: { params: Promise<{ resource: string }> }) {
  if (!await requireAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { resource } = await context.params; if (resource !== "portfolio_content") return NextResponse.json({ error: "Unsupported" }, { status: 400 });
  const body = await request.json(); const kind = String(body.kind ?? "");
  if (!["project", "service", "pricing", "certificate"].includes(kind)) return NextResponse.json({ error: "Invalid content type" }, { status: 400 });
  const db = createSupabaseAdminClient(); const { data, error } = await db.from("portfolio_content").insert({ kind, title: String(body.title ?? "Untitled").slice(0,160), payload: body.payload ?? {}, is_published: body.is_published ?? true, sort_order: Number(body.sort_order ?? 0) }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 }); return NextResponse.json({ data });
}
export async function PATCH(request: Request, context: { params: Promise<{ resource: string }> }) {
  if (!await requireAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { resource } = await context.params; if (resource !== "portfolio_content") return NextResponse.json({ error: "Unsupported" }, { status: 400 });
  const body = await request.json(); if (!body.id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  const update: Record<string, unknown> = {}; for (const key of ["title", "payload", "is_published", "sort_order"]) if (key in body) update[key] = body[key];
  const db = createSupabaseAdminClient(); const { data, error } = await db.from("portfolio_content").update(update).eq("id", body.id).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 }); return NextResponse.json({ data });
}
export async function DELETE(request: Request, context: { params: Promise<{ resource: string }> }) {
  if (!await requireAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { resource } = await context.params; if (resource !== "portfolio_content") return NextResponse.json({ error: "Unsupported" }, { status: 400 });
  const { searchParams } = new URL(request.url); const id = searchParams.get("id"); if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  const db = createSupabaseAdminClient(); const { error } = await db.from("portfolio_content").delete().eq("id", id); if (error) return NextResponse.json({ error: error.message }, { status: 500 }); return NextResponse.json({ ok: true });
}
