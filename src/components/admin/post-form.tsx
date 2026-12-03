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

const PARRAFOS = "Separate paragraphs with a blank line.";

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
  const carpeta = `posts/${slugFinal || "new"}`;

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
            <h2 className={sectionTitle}>Header</h2>
            <div className="mt-5 space-y-5">
              <div>
                <label htmlFor="title" className={label}>
                  Title
                </label>
                <input
                  id="title"
                  name="title"
                  required
                  value={title}
                  onChange={(evento) => setTitle(evento.target.value)}
                  placeholder="e.g. A Liquid Journey from Oaxaca to Jalisco"
                  className={field}
                />
              </div>

              <div>
                <label htmlFor="slug" className={label}>
                  Article URL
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
                <p className={hint}>Filled in from the title. Changing it on a published article breaks the links already shared.</p>
              </div>

              <Texto name="subtitle" titulo="Subtitle" filas={2} valor={post?.subtitle} ayuda="Shown under the title, on the article and on the featured post of the listing." />
              <Texto name="excerpt" titulo="Card summary" filas={3} valor={post?.excerpt} ayuda="Short text on the listing card. Leave it empty to use the subtitle." />
            </div>
          </section>

          <section className={card}>
            <h2 className={sectionTitle}>Article body</h2>
            <p className="mt-1 text-sm text-[#6E6A61]">
              Follows the design template: introduction, text with photo, quote, photo with text and closing. Anything left empty is not shown.
            </p>

            <div className="mt-6 space-y-8">
              <Texto name="intro" titulo="Introduction" filas={8} valor={post?.intro} ayuda={PARRAFOS} />

              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#B29A76]">Block 1 · text on the left, photo on the right</p>
                <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
                  <Texto name="side_a" titulo="Text" filas={9} valor={post?.side_a} ayuda={PARRAFOS} />
                  <div>
                    <p className={label}>Photo</p>
                    <ImageField name="side_a_image" initial={post?.side_a_image ?? null} folder={carpeta} aspect="aspect-[3/4]" onUploadingChange={alSubir} />
                  </div>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
                <Texto name="quote" titulo="Pull quote" filas={3} valor={post?.quote} placeholder="No quotation marks: they are added automatically." />
                <div>
                  <label htmlFor="quote_by" className={label}>
                    Quote author
                  </label>
                  <input id="quote_by" name="quote_by" defaultValue={post?.quote_by ?? ""} className={field} />
                </div>
              </div>

              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#B29A76]">Block 2 · photo on the left, text on the right</p>
                <div className="grid gap-5 md:grid-cols-[1fr_1.4fr]">
                  <div>
                    <p className={label}>Photo</p>
                    <ImageField name="side_b_image" initial={post?.side_b_image ?? null} folder={carpeta} aspect="aspect-[3/4]" onUploadingChange={alSubir} />
                  </div>
                  <Texto name="side_b" titulo="Text" filas={9} valor={post?.side_b} ayuda={PARRAFOS} />
                </div>
              </div>

              <Texto name="closing" titulo="Closing" filas={6} valor={post?.closing} ayuda={PARRAFOS} />
            </div>
          </section>
        </div>

        <div className="space-y-6 xl:sticky xl:top-8">
          <section className={card}>
            <h2 className={sectionTitle}>Publishing</h2>

            <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-[#F3EFE6] p-1">
              {[
                { valor: true, texto: "Published" },
                { valor: false, texto: "Draft" },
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
            <p className={hint}>{publicado ? "Shows on What’s Pouring as soon as you save." : "Saved, but not shown on the site."}</p>

            <label htmlFor="published_on" className={`${label} mt-5`}>
              Article date
            </label>
            <input id="published_on" name="published_on" type="date" required defaultValue={post?.published_on ?? hoy()} className={field} />
            <p className={hint}>Sorts the listing: newest first.</p>

            <label className="mt-5 flex cursor-pointer items-center justify-between gap-4 rounded-xl bg-[#FAF8F3] px-4 py-3">
              <span>
                <span className="block text-sm font-bold">Featured</span>
                <span className="text-xs text-[#6E6A61]">Leads the listing in large format. Only one at a time.</span>
              </span>
              <input name="featured" type="checkbox" defaultChecked={post?.featured ?? false} className="size-5 accent-[#F1774E]" />
            </label>
          </section>

          <section className={card}>
            <h2 className={sectionTitle}>Cover photo</h2>
            <div className="mt-4">
              <ImageField
                name="cover_image"
                initial={post?.cover_image ?? null}
                folder={carpeta}
                aspect="aspect-[805/492]"
                help="Used on the card, the featured post and the top of the article. Landscape, ideally 2000 px wide."
                onUploadingChange={alSubir}
              />
            </div>
          </section>
        </div>
      </div>

      <div className="sticky bottom-0 mt-8 flex items-center justify-end gap-3 border-t border-[#1C1C1B]/10 bg-[#F3EFE6]/95 py-4 backdrop-blur">
        {subiendo.size ? <span className="mr-auto text-sm font-semibold text-[#DE6439]">Waiting for the photos to finish uploading…</span> : null}
        <Link
          href="/admin/posts"
          className="rounded-xl border border-[#1C1C1B]/15 bg-white px-5 py-3 text-sm font-bold text-[#6E6A61] transition hover:text-[#1C1C1B]"
        >
          Cancel
        </Link>
        <button disabled={guardando || subiendo.size > 0} className={primaryButton}>
          {guardando ? "Saving…" : post ? "Save changes" : "Create article"}
        </button>
      </div>
    </form>
  );
}
