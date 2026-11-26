"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { fechaCorta } from "@/lib/admin/format";
import { bulkUpdatePosts, type PostBulkAction } from "@/lib/admin/post-actions";
import type { AdminPost } from "./post-form";
import { control } from "./theme";

const POR_PAGINA = 20;

const acciones: { valor: PostBulkAction; texto: string }[] = [
  { valor: "publicar", texto: "Publicar" },
  { valor: "borrador", texto: "Pasar a borrador" },
  { valor: "eliminar", texto: "Eliminar" },
];

export function PostsTable({ posts, estadoInicial }: { posts: AdminPost[]; estadoInicial?: string }) {
  const router = useRouter();
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState(estadoInicial ?? "");
  const [pagina, setPagina] = useState(1);
  const [seleccion, setSeleccion] = useState<Set<string>>(new Set());
  const [accion, setAccion] = useState<PostBulkAction | "">("");
  const [mensaje, setMensaje] = useState<{ tipo: "ok" | "error"; texto: string } | null>(null);
  const [aplicando, startTransition] = useTransition();

  const filtrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    return posts.filter((post) => {
      if (termino && !post.title.toLowerCase().includes(termino) && !post.slug.includes(termino)) return false;
      if (estado === "publicados" && !post.published) return false;
      if (estado === "borradores" && post.published) return false;
      if (estado === "sin-portada" && post.cover_image) return false;
      return true;
    });
  }, [posts, busqueda, estado]);

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
  const paginaActual = Math.min(pagina, totalPaginas);
  const visibles = filtrados.slice((paginaActual - 1) * POR_PAGINA, paginaActual * POR_PAGINA);
  const todosMarcados = visibles.length > 0 && visibles.every((post) => seleccion.has(post.id));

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
      visibles.forEach((post) => (todosMarcados ? nueva.delete(post.id) : nueva.add(post.id)));
      return nueva;
    });
  }

  function aplicar() {
    if (!accion) return;
    if (
      accion === "eliminar" &&
      !window.confirm(`¿Eliminar ${seleccion.size} artículo${seleccion.size === 1 ? "" : "s"}? Se borran también sus fotos y no se puede deshacer.`)
    ) {
      return;
    }
    setMensaje(null);
    startTransition(async () => {
      const resultado = await bulkUpdatePosts([...seleccion], accion);
      if (resultado.error) {
        setMensaje({ tipo: "error", texto: resultado.error });
        return;
      }
      const n = resultado.count ?? 0;
      const verbo = accion === "eliminar" ? "eliminado" : "actualizado";
      setMensaje({ tipo: "ok", texto: `Listo: ${n} artículo${n === 1 ? "" : "s"} ${verbo}${n === 1 ? "" : "s"}.` });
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
          onChange={(evento) => filtrar(() => setBusqueda(evento.target.value))}
          placeholder="Buscar por título…"
          className={`${control} min-w-[14rem] flex-1`}
        />
        <select value={estado} onChange={(evento) => filtrar(() => setEstado(evento.target.value))} className={control}>
          <option value="">Todos los estados</option>
          <option value="publicados">Publicados</option>
          <option value="borradores">Borradores</option>
          <option value="sin-portada">Sin foto de portada</option>
        </select>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1C1C1B]/10 bg-white px-4 py-3">
        <p className="text-sm font-semibold text-[#6E6A61]">
          {seleccion.size ? (
            <span className="text-[#DE6439]">
              {seleccion.size} seleccionado{seleccion.size === 1 ? "" : "s"}
            </span>
          ) : (
            <>
              Mostrando {filtrados.length ? (paginaActual - 1) * POR_PAGINA + 1 : 0}–{Math.min(paginaActual * POR_PAGINA, filtrados.length)} de{" "}
              {filtrados.length}
            </>
          )}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={accion}
            onChange={(evento) => setAccion(evento.target.value as PostBulkAction | "")}
            disabled={!seleccion.size || aplicando}
            className={`${control} py-2 disabled:opacity-50`}
          >
            <option value="">Acciones masivas</option>
            {acciones.map((item) => (
              <option key={item.valor} value={item.valor}>
                {item.texto}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={aplicar}
            disabled={!seleccion.size || !accion || aplicando}
            className="rounded-xl bg-[#1C1C1B] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#3a3a38] disabled:cursor-not-allowed disabled:bg-[#E6E1D6] disabled:text-[#9D978B]"
          >
            {aplicando ? "Aplicando…" : "Aplicar"}
          </button>
        </div>
      </div>

      {mensaje ? (
        <p className={`mt-3 rounded-xl px-4 py-2.5 text-sm font-semibold ${mensaje.tipo === "ok" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
          {mensaje.texto}
        </p>
      ) : null}

      <div className="mt-4 overflow-x-auto rounded-2xl border border-[#1C1C1B]/8 bg-white shadow-[0_10px_30px_rgba(28,28,27,0.05)]">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="border-b border-[#1C1C1B]/10 bg-[#FAF8F3] text-xs font-bold uppercase tracking-[0.08em] text-[#6E6A61]">
            <tr>
              <th className="w-12 px-4 py-3">
                <input type="checkbox" checked={todosMarcados} onChange={alternarPagina} aria-label="Seleccionar página" className="accent-[#F1774E]" />
              </th>
              <th className="w-20 px-2 py-3">Portada</th>
              <th className="px-4 py-3">Artículo</th>
              <th className="px-4 py-3">Estado</th>
              <th className="px-4 py-3">Fecha</th>
              <th className="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1C1C1B]/8">
            {visibles.map((post) => {
              const marcado = seleccion.has(post.id);
              return (
                <tr key={post.id} className={marcado ? "bg-[#FDF0EA]" : "hover:bg-[#FCFBF8]"}>
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={marcado}
                      onChange={() => alternar(post.id)}
                      aria-label={`Seleccionar ${post.title}`}
                      className="accent-[#F1774E]"
                    />
                  </td>
                  <td className="px-2 py-3">
                    <div className="relative h-11 w-16 overflow-hidden rounded-lg bg-[#F1EBDD]">
                      {post.cover_image ? <Image src={post.cover_image} alt="" fill sizes="64px" className="object-cover" unoptimized /> : null}
                    </div>
                  </td>
                  <td className="max-w-md px-4 py-3">
                    <Link href={`/admin/articulos/${post.id}`} className="font-bold text-[#1C1C1B] hover:text-[#DE6439]">
                      {post.title}
                    </Link>
                    <p className="truncate text-xs text-[#8F8A80]">/{post.slug}</p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1.5">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                          post.published ? "bg-emerald-50 text-emerald-700" : "bg-[#F1EBDD] text-[#6E6A61]"
                        }`}
                      >
                        {post.published ? "Publicado" : "Borrador"}
                      </span>
                      {post.featured ? <span className="rounded-full bg-[#FDF0EA] px-2.5 py-1 text-xs font-bold text-[#DE6439]">★ Destacado</span> : null}
                    </div>
                  </td>
                  <td className="px-4 py-3 tabular-nums text-[#6E6A61]">{fechaCorta(post.published_on)}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <Link href={`/admin/articulos/${post.id}`} className="font-bold text-[#DE6439] hover:underline">
                      Editar
                    </Link>
                    {post.published ? (
                      <Link href={`/whats-pouring/${post.slug}`} target="_blank" className="ml-4 font-semibold text-[#8F8A80] hover:text-[#1C1C1B]">
                        Ver
                      </Link>
                    ) : null}
                  </td>
                </tr>
              );
            })}
            {!visibles.length ? (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-[#8F8A80]">
                  {posts.length ? "No hay artículos con esos filtros." : "Todavía no hay artículos. Creá el primero con “Nuevo artículo”."}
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
