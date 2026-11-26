import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductForm, type AdminProduct } from "@/components/admin/product-form";
import { pageTitle } from "@/components/admin/theme";
import { requireStaff } from "@/lib/admin/auth";
import { PRODUCT_ADMIN_COLUMNS } from "@/lib/admin/columns";

export default async function EditarProductoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("products").select(PRODUCT_ADMIN_COLUMNS).eq("id", id).maybeSingle();
  if (!data) notFound();
  const product = data as AdminProduct;

  return (
    <div className="space-y-6">
      <header>
        <Link href="/admin/productos" className="text-sm font-bold text-[#8F8A80] hover:text-[#DE6439]">
          ← Productos
        </Link>
        <h1 className={`${pageTitle} mt-2 text-4xl`}>{product.name}</h1>
      </header>
      <ProductForm product={product} />
    </div>
  );
}
