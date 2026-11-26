import Link from "next/link";
import { IconPlus } from "@/components/admin/icons";
import type { AdminProduct } from "@/components/admin/product-form";
import { ProductsTable } from "@/components/admin/products-table";
import { overline, pageTitle, primaryButton } from "@/components/admin/theme";
import { requireStaff } from "@/lib/admin/auth";
import { PRODUCT_ADMIN_COLUMNS } from "@/lib/admin/columns";

const ORDEN_CATEGORIA: Record<string, number> = { mezcal: 0, tequila: 1, other: 2 };

export default async function ProductosPage({ searchParams }: { searchParams: Promise<{ estado?: string; guardado?: string }> }) {
  const { estado, guardado } = await searchParams;
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("products").select(PRODUCT_ADMIN_COLUMNS).order("position").order("name");

  // mismo orden que en el sitio: por pestaña y, dentro de cada una, por el orden elegido
  const products = ((data ?? []) as AdminProduct[]).sort(
    (a, b) => (ORDEN_CATEGORIA[a.category] ?? 9) - (ORDEN_CATEGORIA[b.category] ?? 9) || a.position - b.position,
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className={overline}>Catálogo</p>
          <h1 className={pageTitle}>Productos</h1>
        </div>
        <Link href="/admin/productos/nuevo" className={primaryButton}>
          <IconPlus className="size-4" /> Agregar producto
        </Link>
      </header>

      {guardado ? <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">“{guardado}” quedó guardado.</p> : null}

      <ProductsTable products={products} estadoInicial={estado} />
    </div>
  );
}
