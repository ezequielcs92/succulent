import Link from "next/link";
import { IconPlus } from "@/components/admin/icons";
import type { AdminPost } from "@/components/admin/post-form";
import { PostsTable } from "@/components/admin/posts-table";
import { overline, pageTitle, primaryButton } from "@/components/admin/theme";
import { requireStaff } from "@/lib/admin/auth";
import { POST_ADMIN_COLUMNS } from "@/lib/admin/columns";

export default async function ArticulosPage({ searchParams }: { searchParams: Promise<{ estado?: string; guardado?: string }> }) {
  const { estado, guardado } = await searchParams;
  const { supabase } = await requireStaff();
  const { data } = await supabase
    .from("posts")
    .select(POST_ADMIN_COLUMNS)
    .order("published_on", { ascending: false })
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className={overline}>Blog</p>
          <h1 className={pageTitle}>What’s Pouring</h1>
        </div>
        <Link href="/admin/articulos/nuevo" className={primaryButton}>
          <IconPlus className="size-4" /> Nuevo artículo
        </Link>
      </header>

      {guardado ? <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">“{guardado}” quedó guardado.</p> : null}

      <PostsTable posts={(data ?? []) as AdminPost[]} estadoInicial={estado} />
    </div>
  );
}
