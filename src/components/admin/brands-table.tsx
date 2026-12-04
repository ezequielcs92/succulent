"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { categoryLabel } from "@/lib/admin/format";
import { bulkUpdateBrands, type BrandBulkAction } from "@/lib/admin/brand-actions";
import type { AdminBrand } from "./brand-form";
import { control } from "./theme";

const POR_PAGINA = 20;

const acciones: { valor: BrandBulkAction; texto: string }[] = [
  { valor: "mostrar", texto: "Show on the site" },
  { valor: "ocultar", texto: "Hide from the site" },
  { valor: "categoria", texto: "Change Pour In tab" },
  { valor: "eliminar", texto: "Delete" },
];

export function BrandsTable({ brands, estadoInicial }: { brands: AdminBrand[]; estadoInicial?: string }) {
  const router = useRouter();
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("");
  const [estado, setEstado] = useState(estadoInicial ?? "");
  const [pagina, setPagina] = useState(1);
  const [seleccion, setSeleccion] = useState<Set<string>>(new Set());
  const [accion, setAccion] = useState<BrandBulkAction | "">("");
  const [valor, setValor] = useState("");
  const [mensaje, setMensaje] = useState<{ tipo: "ok" | "error"; texto: string } | null>(null);
  const [aplicando, startTransition] = useTransition();

  const filtrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    return brands.filter((brand) => {
      if (termino && !brand.name.toLowerCase().includes(termino) && !brand.slug.includes(termino)) return false;
      if (categoria && brand.category !== categoria) return false;
      if (estado === "visible" && !brand.active) return false;
      if (estado === "hidden" && brand.active) return false;
      if (estado === "no-photo" && brand.image) return false;
      return true;
    });
  }, [brands, busqueda, categoria, estado]);

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
  const paginaActual = Math.min(pagina, totalPaginas);
  const visibles = filtrados.slice((paginaActual - 1) * POR_PAGINA, paginaActual * POR_PAGINA);
  const todosMarcados = visibles.length > 0 && visibles.every((brand) => seleccion.has(brand.id));

  function filtrar(cambio: () => void) {
    cambio();
    setPagina(1);
    setSeleccion(new Set());
  }

  function alternar(id: string) {
    setSeleccion((actual) => {
      const nueva = new Set(actual);
      if (nueva.has(id)) nueva.delete(id);
      else nueva.add(id);
      return nueva;
    });
  }

  function alternarPagina() {
    setSeleccion((actual) => {
      const nueva = new Set(actual);
      visibles.forEach((brand) => (todosMarcados ? nueva.delete(brand.id) : nueva.add(brand.id)));
      return nueva;
    });
  }

  function aplicar() {
    if (!accion) return;
    if (
      accion === "eliminar" &&
      !window.confirm(`Delete ${seleccion.size} brand${seleccion.size === 1 ? "" : "s"}? Their photos are deleted too and this cannot be undone.`)
    ) {
      return;
    }
    setMensaje(null);
    startTransition(async () => {
      const resultado = await bulkUpdateBrands([...seleccion], accion, valor || undefined);
      if (resultado.error) {
        setMensaje({ tipo: "error", texto: resultado.error });
        return;
      }
      const n = resultado.count ?? 0;
      const verbo = accion === "eliminar" ? "deleted" : "updated";
      setMensaje({ tipo: "ok", texto: `Done: ${n} brand${n === 1 ? "" : "s"} ${verbo}.` });
      setSeleccion(new Set());
      setAccion("");
      setValor("");
      router.refresh();
    });
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <input
          type="search"
          value={busqueda}
          onChange={(evento) => filtrar(() => setBusqueda(evento.target.value))}
          placeholder="Search by name…"
          className={`${control} min-w-[14rem] flex-1`}
        />
        <select value={categoria} onChange={(evento) => filtrar(() => setCategoria(evento.target.value))} className={control}>
          <option value="">All tabs</option>
          {Object.entries(categoryLabel).map(([valor, texto]) => (
            <option key={valor} value={valor}>
              {texto}
            </option>
          ))}
        </select>
        <select value={estado} onChange={(evento) => filtrar(() => setEstado(evento.target.value))} className={control}>
          <option value="">All statuses</option>
          <option value="visible">Visible</option>
          <option value="hidden">Hidden</option>
          <option value="no-photo">No photo</option>
        </select>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1C1C1B]/10 bg-white px-4 py-3">
        <p className="text-sm font-semibold text-[#6E6A61]">
          {seleccion.size ? (
            <span className="text-[#DE6439]">
              {seleccion.size} selected
            </span>
          ) : (
            <>
              Showing {filtrados.length ? (paginaActual - 1) * POR_PAGINA + 1 : 0}–{Math.min(paginaActual * POR_PAGINA, filtrados.length)} of{" "}
              {filtrados.length}
            </>
          )}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={accion}
            onChange={(evento) => {
              setAccion(evento.target.value as BrandBulkAction | "");
              setValor("");
            }}
            disabled={!seleccion.size || aplicando}
            className={`${control} py-2 disabled:opacity-50`}
          >
            <option value="">Bulk actions</option>
            {acciones.map((item) => (
              <option key={item.valor} value={item.valor}>
                {item.texto}
              </option>
            ))}
          </select>
          {accion === "categoria" ? (
            <select value={valor} onChange={(evento) => setValor(evento.target.value)} className={`${control} py-2`}>
              <option value="">Choose…</option>
              {Object.entries(categoryLabel).map(([clave, texto]) => (
                <option key={clave} value={clave}>
                  {texto}
                </option>
              ))}
            </select>
          ) : null}
          <button
            type="button"
            onClick={aplicar}
            disabled={!seleccion.size || !accion || (accion === "categoria" && !valor) || aplicando}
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
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead className="border-b border-[#1C1C1B]/10 bg-[#FAF8F3] text-xs font-bold uppercase tracking-[0.08em] text-[#6E6A61]">
            <tr>
              <th className="w-12 px-4 py-3">
                <input type="checkbox" checked={todosMarcados} onChange={alternarPagina} aria-label="Select page" className="accent-[#F1774E]" />
              </th>
              <th className="w-16 px-2 py-3">Photo</th>
              <th className="px-4 py-3">Brand</th>
              <th className="px-4 py-3">Pour In tab</th>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1C1C1B]/8">
            {visibles.map((brand) => {
              const marcado = seleccion.has(brand.id);
              return (
                <tr key={brand.id} className={marcado ? "bg-[#FDF0EA]" : "hover:bg-[#FCFBF8]"}>
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={marcado}
                      onChange={() => alternar(brand.id)}
                      aria-label={`Select ${brand.name}`}
                      className="accent-[#F1774E]"
                    />
                  </td>
                  <td className="px-2 py-3">
                    <div className="relative h-14 w-10 overflow-hidden rounded-lg bg-[#F1EBDD]">
                      {brand.image ? <Image src={brand.image} alt="" fill sizes="40px" className="object-cover" unoptimized /> : null}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/admin/brands/${brand.id}`} className="font-bold text-[#1C1C1B] hover:text-[#DE6439]">
                      {brand.name}
                    </Link>
                    <p className="text-xs text-[#8F8A80]">{brand.slug}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-md bg-[#F1EBDD] px-2 py-0.5 text-xs font-bold text-[#6E6A61]">
                      {brand.category ? categoryLabel[brand.category] ?? brand.category : "Not on the Home"}
                    </span>
                  </td>
                  <td className="px-4 py-3 tabular-nums text-[#6E6A61]">{brand.position}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                        brand.active ? "bg-emerald-50 text-emerald-700" : "bg-[#F1EBDD] text-[#6E6A61]"
                      }`}
                    >
                      {brand.active ? "Visible" : "Hidden"}
                    </span>
                    {brand.page_published ? (
                      <span className="ml-1.5 rounded-full bg-[#FDF0EA] px-2.5 py-1 text-xs font-bold text-[#DE6439]">Page live</span>
                    ) : null}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/admin/brands/${brand.id}`} className="font-bold text-[#DE6439] hover:underline">
                      Edit
                    </Link>
                  </td>
                </tr>
              );
            })}
            {!visibles.length ? (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-[#8F8A80]">
                  {brands.length ? "No brands match these filters." : "No brands yet. Create the first one with “Add brand”."}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      {totalPaginas > 1 ? (
        <div className="mt-4 flex items-center justify-center gap-2">
          {Array.from({ length: totalPaginas }, (_, indice) => indice + 1).map((numero) => (
            <button
              key={numero}
              type="button"
              onClick={() => setPagina(numero)}
              className={`size-9 rounded-lg text-sm font-bold transition ${
                numero === paginaActual ? "bg-[#F1774E] text-white" : "bg-white text-[#6E6A61] hover:bg-[#F1EBDD]"
              }`}
            >
              {numero}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
