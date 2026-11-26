import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type Staff = { id: string; email: string; name: string; role: string };

/**
 * The proxy already keeps /admin to staff, but server actions can be called directly:
 * every page and action checks again here (and RLS checks a third time in the database).
 */
export async function requireStaff() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: profile } = await supabase.from("profiles").select("full_name, role").eq("id", user.id).maybeSingle();
  if (!profile) redirect("/admin/login?error=sin-acceso");

  const staff: Staff = {
    id: user.id,
    email: user.email ?? "",
    name: profile.full_name || user.email || "Usuario",
    role: profile.role,
  };
  return { staff, supabase };
}
