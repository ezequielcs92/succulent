import Link from "next/link";
import { notFound } from "next/navigation";
import { PostForm, type AdminPost } from "@/components/admin/post-form";
import { pageTitle } from "@/components/admin/theme";
import { requireStaff } from "@/lib/admin/auth";
import { POST_ADMIN_COLUMNS } from "@/lib/admin/columns";

export default async function EditarArticuloPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("posts").select(POST_ADMIN_COLUMNS).eq("id", id).maybeSingle();
  if (!data) notFound();
  const post = data as AdminPost;

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link href="/admin/articulos" className="text-sm font-bold text-[#8F8A80] hover:text-[#DE6439]">
            ← What’s Pouring
          </Link>
          <h1 className={`${pageTitle} mt-2 text-4xl`}>{post.title}</h1>
        </div>
        {post.published ? (
          <Link href={`/whats-pouring/${post.slug}`} target="_blank" className="text-sm font-bold text-[#DE6439] hover:underline">
            Ver en el sitio →
          </Link>
        ) : null}
      </header>
      <PostForm post={post} />
    </div>
  );
}
