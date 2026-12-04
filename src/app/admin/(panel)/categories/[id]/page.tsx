import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryForm, type AdminCategory } from "@/components/admin/category-form";
import { pageTitle } from "@/components/admin/theme";
import { requireStaff } from "@/lib/admin/auth";
import { CATEGORY_ADMIN_COLUMNS } from "@/lib/admin/columns";

export default async function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("categories").select(CATEGORY_ADMIN_COLUMNS).eq("id", id).maybeSingle();
  if (!data) notFound();
  const category = data as AdminCategory;

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link href="/admin/categories" className="text-sm font-bold text-[#8F8A80] hover:text-[#DE6439]">
            ← Categories
          </Link>
          <h1 className={`${pageTitle} mt-2 text-4xl`}>{category.name}</h1>
        </div>
        {category.published ? (
          <Link href={`/the-good-stuff/${category.slug}`} target="_blank" className="text-sm font-bold text-[#DE6439] hover:underline">
            View on site →
          </Link>
        ) : null}
      </header>
      <CategoryForm category={category} />
    </div>
  );
}
