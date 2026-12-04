import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandForm, type AdminBrand, type CategoryOption } from "@/components/admin/brand-form";
import { pageTitle } from "@/components/admin/theme";
import { requireStaff } from "@/lib/admin/auth";
import { BRAND_ADMIN_COLUMNS } from "@/lib/admin/columns";

export default async function EditBrandPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireStaff();
  const [{ data }, { data: categories }, { count: products }] = await Promise.all([
    supabase.from("brands").select(BRAND_ADMIN_COLUMNS).eq("id", id).maybeSingle(),
    supabase.from("categories").select("id, name").order("position").order("name"),
    supabase.from("products").select("id", { count: "exact", head: true }).eq("brand_id", id),
  ]);
  if (!data) notFound();
  const brand = data as AdminBrand;

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link href="/admin/brands" className="text-sm font-bold text-[#8F8A80] hover:text-[#DE6439]">
            ← Brands
          </Link>
          <h1 className={`${pageTitle} mt-2 text-4xl`}>{brand.name}</h1>
        </div>
        <div className="flex gap-5 text-sm font-bold">
          <Link href={`/admin/products?brand=${brand.id}`} className="text-[#DE6439] hover:underline">
            {products ?? 0} product{products === 1 ? "" : "s"} →
          </Link>
          {brand.page_published ? (
            <Link href={`/brands/${brand.slug}`} target="_blank" className="text-[#DE6439] hover:underline">
              View on site →
            </Link>
          ) : null}
        </div>
      </header>
      <BrandForm brand={brand} categories={(categories ?? []) as CategoryOption[]} />
    </div>
  );
}
