import Link from "next/link";
import { ProductForm, type BrandOption } from "@/components/admin/product-form";
import { pageTitle } from "@/components/admin/theme";
import { requireStaff } from "@/lib/admin/auth";

export default async function NewProductPage({ searchParams }: { searchParams: Promise<{ brand?: string }> }) {
  const { brand } = await searchParams;
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("brands").select("id, name, slug").order("name");

  return (
    <div className="space-y-6">
      <header>
        <Link href={brand ? `/admin/products?brand=${brand}` : "/admin/products"} className="text-sm font-bold text-[#8F8A80] hover:text-[#DE6439]">
          ← Products
        </Link>
        <h1 className={`${pageTitle} mt-2`}>New product</h1>
      </header>
      <ProductForm brands={(data ?? []) as BrandOption[]} brandId={brand} />
    </div>
  );
}
