import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductForm, type AdminProduct, type BrandOption } from "@/components/admin/product-form";
import { pageTitle } from "@/components/admin/theme";
import { requireStaff } from "@/lib/admin/auth";
import { PRODUCT_ADMIN_COLUMNS } from "@/lib/admin/columns";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireStaff();
  const [{ data }, { data: brands }] = await Promise.all([
    supabase.from("products").select(PRODUCT_ADMIN_COLUMNS).eq("id", id).maybeSingle(),
    supabase.from("brands").select("id, name, slug").order("name"),
  ]);
  if (!data) notFound();
  const product = data as AdminProduct;

  return (
    <div className="space-y-6">
      <header>
        <Link href={`/admin/products?brand=${product.brand_id}`} className="text-sm font-bold text-[#8F8A80] hover:text-[#DE6439]">
          ← Products
        </Link>
        <h1 className={`${pageTitle} mt-2 text-4xl`}>{product.name}</h1>
      </header>
      <ProductForm product={product} brands={(brands ?? []) as BrandOption[]} />
    </div>
  );
}
