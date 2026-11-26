"use client";

import Link from "next/link";
import { useActionState, useCallback, useState } from "react";
import { savePost, type PostFormState } from "@/lib/admin/post-actions";
import { slugify } from "@/lib/admin/slug";
import { ImageField } from "./image-field";
import { card, field, hint, label, primaryButton, sectionTitle } from "./theme";

export type AdminPost = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  published_on: string;
  cover_image: string | null;
  featured: boolean;
  published: boolean;
  intro: string;
  side_a: string;
  side_a_image: string | null;
  quote: string;
  quote_by: string;
  side_b: string;
  side_b_image: string | null;
  closing: string;
  updated_at?: string;
};

const PARRAFOS = "Separá los párrafos con una línea en blanco.";

function hoy() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function Texto({ name, titulo, filas, valor, ayuda, placeholder }: { name: string; titulo: string; filas: number; valor?: string; ayuda?: string; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className={label}>
        {titulo}
      </label>
      <textarea id={name} name={name} rows={filas} defaultValue={valor ?? ""} placeholder={placeholder} className={`${field} resize-y leading-6`} />
      {ayuda ? <p className={hint}>{ayuda}</p> : null}
    </div>
  );
}

export function PostForm({ post }: { post?: AdminPost }) {
  const [state, formAction, guardando] = useActionState<PostFormState, FormData>(savePost, {});

  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  // Mientras no se toque a mano, la URL se arma sola a partir del título.
  const [slugManual, setSlugManual] = useState(Boolean(post));
  const [publicado, setPublicado] = useState(post?.published ?? false);
  const [subiendo, setSubiendo] = useState<Set<string>>(new Set());

  const slugFinal = slugManual ? slug : slugify(title);
  const carpeta = `posts/${slugFinal || "nuevo"}`;

  const alSubir = useCallback((nombre: string, activo: boolean) => {
    setSubiendo((actual) => {
      const nuevo = new Set(actual);
      if (activo) nuevo.add(nombre);
      else nuevo.delete(nombre);
      return nuevo;
    });
  }, []);

  return (
    <form action={formAction}>
      {post ? <input type="hidden" name="id" value={post.id} /> : null}

      {state.error ? (
        <p className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{state.error}</p>
      ) : null}

      <div className="grid items-start gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          <section className={card}>
            <h2 className={sectionTitle}>Encabezado</h2>
            <div className="mt-5 space-y-5">
              <div>
                <label htmlFor="title" className={label}>
                  Título
                </label>
                <input
                  id="title"
                  name="title"
                  required
                  value={title}
                  onChange={(evento) => setTitle(evento.target.value)}
                  placeholder="Ej: A Liquid Journey from Oaxaca to Jalisco"
                  className={field}
                />
              </div>

              <div>
                <label htmlFor="slug" className={label}>
                  URL del artículo
                </label>
                <div className="flex items-center overflow-hidden rounded-xl border border-[#1C1C1B]/15 bg-[#FAF8F3] focus-within:border-[#F1774E] focus-within:ring-2 focus-within:ring-[#F1774E]/25">
                  <span className="whitespace-nowrap pl-4 text-sm text-[#8F8A80]">/whats-pouring/</span>
                  <input
                    id="slug"
                    name="slug"
                    value={slugFinal}
                    onChange={(evento) => {
                      setSlugManual(true);
                      setSlug(slugify(evento.target.value));
                    }}
                    className="w-full bg-transparent px-1 py-3 text-sm font-semibold outline-none"
                  />
                </div>
                <p className={hint}>Se completa sola con el título. Si la cambiás en un artículo publicado, los links viejos dejan de funcionar.</p>
              </div>

              <Texto name="subtitle" titulo="Subtítulo" filas={2} valor={post?.subtitle} ayuda="Va debajo del título, en el artículo y en el destacado del listado." />
              <Texto name="excerpt" titulo="Resumen para la tarjeta" filas={3} valor={post?.excerpt} ayuda="Es el texto corto de la tarjeta en el listado. Si lo dejás vacío, se usa el subtítulo." />
            </div>
          </section>

          <section className={card}>
            <h2 className={sectionTitle}>Cuerpo del artículo</h2>
            <p className="mt-1 text-sm text-[#6E6A61]">
              Sigue la plantilla del diseño: introducción, texto con foto, cita, foto con texto y cierre. Lo que dejes vacío no se muestra.
            </p>

            <div className="mt-6 space-y-8">
              <Texto name="intro" titulo="Introducción" filas={8} valor={post?.intro} ayuda={PARRAFOS} />

              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#B29A76]">Bloque 1 · texto a la izquierda, foto a la derecha</p>
                <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
                  <Texto name="side_a" titulo="Texto" filas={9} valor={post?.side_a} ayuda={PARRAFOS} />
                  <div>
                    <p className={label}>Foto</p>
                    <ImageField name="side_a_image" initial={post?.side_a_image ?? null} folder={carpeta} aspect="aspect-[3/4]" onUploadingChange={alSubir} />
                  </div>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
                <Texto name="quote" titulo="Cita destacada" filas={3} valor={post?.quote} placeholder="Sin comillas: se agregan solas." />
                <div>
                  <label htmlFor="quote_by" className={label}>
                    Autor de la cita
                  </label>
                  <input id="quote_by" name="quote_by" defaultValue={post?.quote_by ?? ""} className={field} />
                </div>
              </div>

              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#B29A76]">Bloque 2 · foto a la izquierda, texto a la derecha</p>
                <div className="grid gap-5 md:grid-cols-[1fr_1.4fr]">
                  <div>
                    <p className={label}>Foto</p>
                    <ImageField name="side_b_image" initial={post?.side_b_image ?? null} folder={carpeta} aspect="aspect-[3/4]" onUploadingChange={alSubir} />
                  </div>
                  <Texto name="side_b" titulo="Texto" filas={9} valor={post?.side_b} ayuda={PARRAFOS} />
                </div>
              </div>

              <Texto name="closing" titulo="Cierre" filas={6} valor={post?.closing} ayuda={PARRAFOS} />
            </div>
          </section>
        </div>

        <div className="space-y-6 xl:sticky xl:top-8">
          <section className={card}>
            <h2 className={sectionTitle}>Publicación</h2>

            <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-[#F3EFE6] p-1">
              {[
                { valor: true, texto: "Publicado" },
                { valor: false, texto: "Borrador" },
              ].map((opcion) => (
                <label
                  key={opcion.texto}
                  className={`cursor-pointer rounded-lg px-4 py-2.5 text-center text-sm font-bold transition ${
                    publicado === opcion.valor ? "bg-white text-[#DE6439] shadow-sm" : "text-[#6E6A61]"
                  }`}
                >
                  <input
                    type="radio"
                    name="status"
                    value={opcion.valor ? "published" : "draft"}
                    checked={publicado === opcion.valor}
                    onChange={() => setPublicado(opcion.valor)}
                    className="sr-only"
                  />
                  {opcion.texto}
                </label>
              ))}
            </div>
            <p className={hint}>{publicado ? "Se ve en What’s Pouring apenas guardes." : "Queda guardado pero no aparece en el sitio."}</p>

            <label htmlFor="published_on" className={`${label} mt-5`}>
              Fecha del artículo
            </label>
            <input id="published_on" name="published_on" type="date" required defaultValue={post?.published_on ?? hoy()} className={field} />
            <p className={hint}>Ordena el listado: los más nuevos primero.</p>

            <label className="mt-5 flex cursor-pointer items-center justify-between gap-4 rounded-xl bg-[#FAF8F3] px-4 py-3">
              <span>
                <span className="block text-sm font-bold">Destacado</span>
                <span className="text-xs text-[#6E6A61]">Encabeza el listado en grande. Solo puede haber uno.</span>
              </span>
              <input name="featured" type="checkbox" defaultChecked={post?.featured ?? false} className="size-5 accent-[#F1774E]" />
            </label>
          </section>

          <section className={card}>
            <h2 className={sectionTitle}>Foto de portada</h2>
            <div className="mt-4">
              <ImageField
                name="cover_image"
                initial={post?.cover_image ?? null}
                folder={carpeta}
                aspect="aspect-[805/492]"
                help="Se usa en la tarjeta, en el destacado y arriba del artículo. Horizontal, idealmente 2000 px de ancho."
                onUploadingChange={alSubir}
              />
            </div>
          </section>
        </div>
      </div>

      <div className="sticky bottom-0 mt-8 flex items-center justify-end gap-3 border-t border-[#1C1C1B]/10 bg-[#F3EFE6]/95 py-4 backdrop-blur">
        {subiendo.size ? <span className="mr-auto text-sm font-semibold text-[#DE6439]">Esperando que terminen de subir las fotos…</span> : null}
        <Link
          href="/admin/articulos"
          className="rounded-xl border border-[#1C1C1B]/15 bg-white px-5 py-3 text-sm font-bold text-[#6E6A61] transition hover:text-[#1C1C1B]"
        >
          Cancelar
        </Link>
        <button disabled={guardando || subiendo.size > 0} className={primaryButton}>
          {guardando ? "Guardando…" : post ? "Guardar cambios" : "Crear artículo"}
        </button>
      </div>
    </form>
  );
}
