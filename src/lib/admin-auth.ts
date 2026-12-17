import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function requireAdmin() {
  const supabase = await createSupabaseServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user || user.app_metadata?.role !== "admin") return null;
  return user;
}
