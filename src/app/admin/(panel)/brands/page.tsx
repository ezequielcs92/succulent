import Link from "next/link";
import { IconPlus } from "@/components/admin/icons";
import type { AdminBrand } from "@/components/admin/brand-form";
import { BrandsTable } from "@/components/admin/brands-table";
import { overline, pageTitle, primaryButton } from "@/components/admin/theme";
import { requireStaff } from "@/lib/admin/auth";
import { BRAND_ADMIN_COLUMNS } from "@/lib/admin/columns";

const ORDEN_CATEGORIA: Record<string, number> = { mezcal: 0, tequila: 1, other: 2 };

export default async function BrandsPage({ searchParams }: { searchParams: Promise<{ status?: string; saved?: string }> }) {
  const { status: estado, saved: guardado } = await searchParams;
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("brands").select(BRAND_ADMIN_COLUMNS).order("position").order("name");

  // mismo orden que en el sitio: por pestaña y, dentro de cada una, por el orden elegido
  const brands = ((data ?? []) as AdminBrand[]).sort(
    (a, b) => (ORDEN_CATEGORIA[a.category ?? ""] ?? 9) - (ORDEN_CATEGORIA[b.category ?? ""] ?? 9) || a.position - b.position,
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className={overline}>Catalogue</p>
          <h1 className={pageTitle}>Brands</h1>
        </div>
        <Link href="/admin/brands/new" className={primaryButton}>
          <IconPlus className="size-4" /> Add brand
        </Link>
      </header>

      {guardado ? <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">“{guardado}” was saved.</p> : null}

      <BrandsTable brands={brands} estadoInicial={estado} />
    </div>
  );
}
