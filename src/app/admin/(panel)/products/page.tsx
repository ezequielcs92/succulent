import Link from "next/link";
import { IconPlus } from "@/components/admin/icons";
import type { AdminProduct, BrandOption } from "@/components/admin/product-form";
import { ProductsTable } from "@/components/admin/products-table";
import { overline, pageTitle, primaryButton } from "@/components/admin/theme";
import { requireStaff } from "@/lib/admin/auth";
import { PRODUCT_ADMIN_COLUMNS } from "@/lib/admin/columns";

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ brand?: string; saved?: string }> }) {
  const { brand, saved } = await searchParams;
  const { supabase } = await requireStaff();
  let query = supabase.from("products").select(PRODUCT_ADMIN_COLUMNS).order("position").order("name");
  if (brand) query = query.eq("brand_id", brand);
  const [{ data }, { data: brands }] = await Promise.all([query, supabase.from("brands").select("id, name, slug").order("name")]);

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className={overline}>Catalogue</p>
          <h1 className={pageTitle}>Products</h1>
          <p className="mt-2 text-sm text-[#6E6A61]">The expressions of each brand, shown on its brand page.</p>
        </div>
        <Link href={brand ? `/admin/products/new?brand=${brand}` : "/admin/products/new"} className={primaryButton}>
          <IconPlus className="size-4" /> Add product
        </Link>
      </header>

      {saved ? <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">“{saved}” was saved.</p> : null}

      <ProductsTable products={(data ?? []) as AdminProduct[]} brands={(brands ?? []) as BrandOption[]} brandFilter={brand} />
    </div>
  );
}
