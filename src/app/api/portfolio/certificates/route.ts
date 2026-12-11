
import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";

export async function GET() {
  try {
    const db = createSupabaseAdminClient();

    const { data, error } = await db
      .from("portfolio_content")
      .select("id, title, payload, created_at")
      .eq("kind", "certificate")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ data: data ?? [] });
  } catch {
    return NextResponse.json(
      { error: "Unable to load certificates." },
      { status: 500 }
    );
  }
}
