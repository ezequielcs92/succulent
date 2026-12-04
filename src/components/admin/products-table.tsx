"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { bulkUpdateProducts, type ProductBulkAction } from "@/lib/admin/product-actions";
import type { AdminProduct, BrandOption } from "./product-form";
import { control } from "./theme";

const acciones: { valor: ProductBulkAction; texto: string }[] = [
  { valor: "mostrar", texto: "Show on the site" },
  { valor: "ocultar", texto: "Hide from the site" },
  { valor: "eliminar", texto: "Delete" },
];

export function ProductsTable({ products, brands, brandFilter }: { products: AdminProduct[]; brands: BrandOption[]; brandFilter?: string }) {
  const router = useRouter();
  const [busqueda, setBusqueda] = useState("");
  const [seleccion, setSeleccion] = useState<Set<string>>(new Set());
  const [accion, setAccion] = useState<ProductBulkAction | "">("");
  const [mensaje, setMensaje] = useState<{ tipo: "ok" | "error"; texto: string } | null>(null);
  const [aplicando, startTransition] = useTransition();
  const brandName = useMemo(() => new Map(brands.map((b) => [b.id, b.name])), [brands]);

  const visibles = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    return products.filter((p) => !termino || p.name.toLowerCase().includes(termino));
  }, [products, busqueda]);
  const todosMarcados = visibles.length > 0 && visibles.every((p) => seleccion.has(p.id));

  function alternar(id: string) {
    setSeleccion((actual) => {
      const nueva = new Set(actual);
      if (nueva.has(id)) nueva.delete(id);
      else nueva.add(id);
      return nueva;
    });
  }

  function aplicar() {
    if (!accion) return;
    if (
      accion === "eliminar" &&
      !window.confirm(`Delete ${seleccion.size} product${seleccion.size === 1 ? "" : "s"}? Their photos are deleted too and this cannot be undone.`)
    ) {
      return;
    }
    setMensaje(null);
    startTransition(async () => {
      const resultado = await bulkUpdateProducts([...seleccion], accion);
      if (resultado.error) {
        setMensaje({ tipo: "error", texto: resultado.error });
        return;
      }
      const n = resultado.count ?? 0;
      setMensaje({ tipo: "ok", texto: `Done: ${n} product${n === 1 ? "" : "s"} ${accion === "eliminar" ? "deleted" : "updated"}.` });
      setSeleccion(new Set());
      setAccion("");
      router.refresh();
    });
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <input
          type="search"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Search by name…"
          className={`${control} min-w-[14rem] flex-1`}
        />
        <select
          value={brandFilter ?? ""}
          onChange={(e) => router.push(e.target.value ? `/admin/products?brand=${e.target.value}` : "/admin/products")}
          className={control}
        >
          <option value="">All brands</option>
          {brands.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1C1C1B]/10 bg-white px-4 py-3">
        <p className="text-sm font-semibold text-[#6E6A61]">
          {seleccion.size ? <span className="text-[#DE6439]">{seleccion.size} selected</span> : <>{visibles.length} products</>}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={accion}
            onChange={(e) => setAccion(e.target.value as ProductBulkAction | "")}
            disabled={!seleccion.size || aplicando}
            className={`${control} py-2 disabled:opacity-50`}
          >
            <option value="">Bulk actions</option>
            {acciones.map((a) => (
              <option key={a.valor} value={a.valor}>
                {a.texto}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={aplicar}
            disabled={!seleccion.size || !accion || aplicando}
            className="rounded-xl bg-[#1C1C1B] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#3a3a38] disabled:cursor-not-allowed disabled:bg-[#E6E1D6] disabled:text-[#9D978B]"
          >
            {aplicando ? "Applying…" : "Apply"}
          </button>
        </div>
      </div>

      {mensaje ? (
        <p className={`mt-3 rounded-xl px-4 py-2.5 text-sm font-semibold ${mensaje.tipo === "ok" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
          {mensaje.texto}
        </p>
      ) : null}

      <div className="mt-4 overflow-x-auto rounded-2xl border border-[#1C1C1B]/8 bg-white shadow-[0_10px_30px_rgba(28,28,27,0.05)]">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead className="border-b border-[#1C1C1B]/10 bg-[#FAF8F3] text-xs font-bold uppercase tracking-[0.08em] text-[#6E6A61]">
            <tr>
              <th className="w-12 px-4 py-3">
                <input
                  type="checkbox"
                  checked={todosMarcados}
                  onChange={() => setSeleccion(todosMarcados ? new Set() : new Set(visibles.map((p) => p.id)))}
                  aria-label="Select all"
                  className="accent-[#F1774E]"
                />
              </th>
              <th className="w-16 px-2 py-3">Photo</th>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Brand</th>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1C1C1B]/8">
            {visibles.map((p) => (
              <tr key={p.id} className={seleccion.has(p.id) ? "bg-[#FDF0EA]" : "hover:bg-[#FCFBF8]"}>
                <td className="px-4 py-3">
                  <input type="checkbox" checked={seleccion.has(p.id)} onChange={() => alternar(p.id)} aria-label={`Select ${p.name}`} className="accent-[#F1774E]" />
                </td>
                <td className="px-2 py-3">
                  <div className="relative h-14 w-10 overflow-hidden rounded-lg bg-[#F1EBDD]">
                    {p.image ? <Image src={p.image} alt="" fill sizes="40px" className="object-cover" unoptimized /> : null}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <Link href={`/admin/products/${p.id}`} className="font-bold text-[#1C1C1B] hover:text-[#DE6439]">
                    {p.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-[#6E6A61]">{brandName.get(p.brand_id) ?? "—"}</td>
                <td className="px-4 py-3 tabular-nums text-[#6E6A61]">{p.position}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${p.active ? "bg-emerald-50 text-emerald-700" : "bg-[#F1EBDD] text-[#6E6A61]"}`}>
                    {p.active ? "Visible" : "Hidden"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/products/${p.id}`} className="font-bold text-[#DE6439] hover:underline">
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
            {!visibles.length ? (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-[#8F8A80]">
                  {products.length ? "No products match this search." : "No products yet. Create the first one with “Add product”."}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
