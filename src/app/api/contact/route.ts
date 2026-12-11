import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";

interface ContactPayload { name?: string; email?: string; phone?: string; plan?: string; message?: string; }
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim().toLowerCase();
    const phone = (body.phone ?? "").trim();
    const plan = (body.plan ?? "").trim();
    const message = (body.message ?? "").trim();
    if (name.length < 2 || name.length > 100) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    if (!EMAIL_REGEX.test(email) || email.length > 254) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    if (message.length < 10 || message.length > 5000) return NextResponse.json({ error: "Please enter a message between 10 and 5000 characters." }, { status: 400 });
    const supabase = createSupabaseAdminClient();
    const { error } = await supabase.from("contact_submissions").insert({ name, email, phone: phone || null, plan: plan || "General Inquiry", message, source: "contact_form" });
    if (error) { console.error("Contact insert failed:", error.message); return NextResponse.json({ error: "Unable to save your enquiry right now. Please try again." }, { status: 500 }); }
    return NextResponse.json({ ok: true, message: `Thank you, ${name}! Your enquiry has been received. Deepanshu will reply shortly.` });
  } catch { return NextResponse.json({ error: "Invalid request payload. Please try again." }, { status: 400 }); }
}
