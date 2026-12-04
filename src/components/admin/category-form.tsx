"use client";

import Link from "next/link";
import { useActionState, useCallback, useState } from "react";
import { saveCategory, type CategoryFormState } from "@/lib/admin/category-actions";
import { slugify } from "@/lib/admin/slug";
import { ImageField } from "./image-field";
import { card, field, hint, label, primaryButton, sectionTitle } from "./theme";

export type AdminCategory = {
  id: string;
  slug: string;
  name: string;
  position: number;
  published: boolean;
  intro: string;
  intro_image: string | null;
  origin: string;
  origin_image: string | null;
  species_title: string;
  species: { name: string; description: string }[];
  species_text: string;
  craft_text: string;
  craft_image: string | null;
  portfolio_text: string;
  updated_at?: string;
};

const PARAGRAPHS = "Separate paragraphs with a blank line.";

function Texto({ name, titulo, filas, valor, ayuda }: { name: string; titulo: string; filas: number; valor?: string; ayuda?: string }) {
  return (
    <div>
      <label htmlFor={name} className={label}>
        {titulo}
      </label>
      <textarea id={name} name={name} rows={filas} defaultValue={valor ?? ""} className={`${field} resize-y leading-6`} />
      {ayuda ? <p className={hint}>{ayuda}</p> : null}
    </div>
  );
}

function SpeciesEditor({ initial }: { initial: AdminCategory["species"] }) {
  const [items, setItems] = useState(initial.length ? initial : [{ name: "", description: "" }]);
  const set = (i: number, patch: Partial<{ name: string; description: string }>) => setItems((all) => all.map((s, k) => (k === i ? { ...s, ...patch } : s)));
  const move = (i: number, d: number) =>
    setItems((all) => {
      const j = i + d;
      if (j < 0 || j >= all.length) return all;
      const copy = [...all];
      [copy[i], copy[j]] = [copy[j], copy[i]];
      return copy;
    });

  return (
    <div>
      <input type="hidden" name="species" value={JSON.stringify(items.filter((s) => s.name.trim()))} />
      <div className="space-y-3">
        {items.map((s, i) => (
          <div key={i} className="rounded-xl border border-[#1C1C1B]/10 bg-[#FAF8F3] p-4">
            <div className="flex items-center gap-2">
              <span className="w-6 text-xs font-bold text-[#8F8A80]">{i + 1}</span>
              <input value={s.name} onChange={(e) => set(i, { name: e.target.value })} placeholder="e.g. Agave Angustifolia" className={`${field} uppercase`} />
              <button type="button" onClick={() => move(i, -1)} disabled={i === 0} className="rounded-lg px-2 py-1 text-sm font-bold text-[#6E6A61] hover:bg-white disabled:opacity-30" aria-label="Move up">
                ↑
              </button>
              <button type="button" onClick={() => move(i, 1)} disabled={i === items.length - 1} className="rounded-lg px-2 py-1 text-sm font-bold text-[#6E6A61] hover:bg-white disabled:opacity-30" aria-label="Move down">
                ↓
              </button>
              <button type="button" onClick={() => setItems((all) => all.filter((_, k) => k !== i))} className="rounded-lg px-2 py-1 text-sm font-bold text-red-600 hover:bg-white" aria-label="Remove species">
                ×
              </button>
            </div>
            <textarea
              value={s.description}
              onChange={(e) => set(i, { description: e.target.value })}
              rows={2}
              placeholder="Short description, shown right-aligned under the name."
              className={`${field} mt-2 resize-y leading-6`}
            />
          </div>
        ))}
      </div>
      <button type="button" onClick={() => setItems((all) => [...all, { name: "", description: "" }])} className="mt-3 rounded-xl border border-dashed border-[#1C1C1B]/25 px-4 py-2 text-sm font-bold text-[#DE6439] hover:bg-[#FDF0EA]">
        + Add species
      </button>
      <p className={hint}>Shown in pairs that zigzag left and right, as in the design.</p>
    </div>
  );
}

export function CategoryForm({ category }: { category?: AdminCategory }) {
  const [state, formAction, guardando] = useActionState<CategoryFormState, FormData>(saveCategory, {});
  const [name, setName] = useState(category?.name ?? "");
  const [slug, setSlug] = useState(category?.slug ?? "");
  const [slugManual, setSlugManual] = useState(Boolean(category));
  const [subiendo, setSubiendo] = useState<Set<string>>(new Set());
  const slugFinal = slugManual ? slug : slugify(name);
  const carpeta = `categories/${slugFinal || "new"}`;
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
      {category ? <input type="hidden" name="id" value={category.id} /> : null}
      {state.error ? <p className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{state.error}</p> : null}

      <div className="grid items-start gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          <section className={card}>
            <h2 className={sectionTitle}>Category</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={label}>
                  Name
                </label>
                <input id="name" name="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Mezcal" className={field} />
                <p className={hint}>The large title of the page and the orange tag on its bottles.</p>
              </div>
              <div>
                <label htmlFor="slug" className={label}>
                  Page URL
                </label>
                <div className="flex items-center overflow-hidden rounded-xl border border-[#1C1C1B]/15 bg-[#FAF8F3] focus-within:border-[#F1774E] focus-within:ring-2 focus-within:ring-[#F1774E]/25">
                  <span className="whitespace-nowrap pl-4 text-sm text-[#8F8A80]">/the-good-stuff/</span>
                  <input
                    id="slug"
                    name="slug"
                    value={slugFinal}
                    onChange={(e) => {
                      setSlugManual(true);
                      setSlug(slugify(e.target.value));
                    }}
                    className="w-full bg-transparent px-1 py-3 text-sm font-semibold outline-none"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className={card}>
            <h2 className={sectionTitle}>Category page</h2>
            <p className="mt-1 text-sm text-[#6E6A61]">Each block keeps the position and alignment of the design. Anything left empty is not shown.</p>
            <div className="mt-6 space-y-8">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#B29A76]">Block 1 · text on the left, photo on the right</p>
                <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
                  <Texto name="intro" titulo="Text" filas={9} valor={category?.intro} ayuda={PARAGRAPHS} />
                  <div>
                    <p className={label}>Photo</p>
                    <ImageField name="intro_image" initial={category?.intro_image ?? null} folder={carpeta} aspect="aspect-[618/443]" onUploadingChange={alSubir} />
                  </div>
                </div>
              </div>
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#B29A76]">Block 2 · photo on the left, text on the right</p>
                <div className="grid gap-5 md:grid-cols-[1fr_1.4fr]">
                  <div>
                    <p className={label}>Photo</p>
                    <ImageField name="origin_image" initial={category?.origin_image ?? null} folder={carpeta} aspect="aspect-[618/439]" onUploadingChange={alSubir} />
                  </div>
                  <Texto name="origin" titulo="Text" filas={9} valor={category?.origin} ayuda={PARAGRAPHS} />
                </div>
              </div>
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#B29A76]">Species</p>
                <Texto name="species_title" titulo="Title" filas={2} valor={category?.species_title} ayuda="Large title. Press Enter where the line should break." />
                <div className="mt-5">
                  <SpeciesEditor initial={category?.species ?? []} />
                </div>
                <div className="mt-5">
                  <Texto name="species_text" titulo="Text after the species · left, next to “See all”" filas={5} valor={category?.species_text} ayuda={PARAGRAPHS} />
                </div>
              </div>
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#B29A76]">Craft · photo on the left, text on the right</p>
                <div className="grid gap-5 md:grid-cols-[1fr_1.4fr]">
                  <div>
                    <p className={label}>Photo</p>
                    <ImageField name="craft_image" initial={category?.craft_image ?? null} folder={carpeta} aspect="aspect-[618/635]" onUploadingChange={alSubir} />
                  </div>
                  <Texto name="craft_text" titulo="Text" filas={10} valor={category?.craft_text} ayuda={PARAGRAPHS} />
                </div>
              </div>
              <Texto name="portfolio_text" titulo="The Good Stuff · text on the right, above the bottles" filas={5} valor={category?.portfolio_text} ayuda={PARAGRAPHS} />
            </div>
          </section>
        </div>

        <div className="space-y-6 xl:sticky xl:top-8">
          <section className={card}>
            <h2 className={sectionTitle}>Publishing</h2>
            <label className="mt-4 flex cursor-pointer items-center justify-between gap-4 rounded-xl bg-[#FAF8F3] px-4 py-3">
              <span>
                <span className="block text-sm font-bold">Page published</span>
                <span className="text-xs text-[#6E6A61]">Also adds it to “More good stuff” on the other categories.</span>
              </span>
              <input name="published" type="checkbox" defaultChecked={category?.published ?? false} className="size-5 accent-[#F1774E]" />
            </label>
            <label htmlFor="position" className={`${label} mt-5`}>
              Order
            </label>
            <input id="position" name="position" type="number" min="0" step="1" defaultValue={category?.position ?? 0} className={field} />
            <p className={hint}>Order of the stickers in “More good stuff”, lowest first.</p>
            <p className="mt-5 rounded-xl bg-[#FAF8F3] px-4 py-3 text-xs text-[#6E6A61]">
              The bottles of this page are the brands whose category is this one (Catalogue → Brands).
            </p>
          </section>
        </div>
      </div>

      <div className="sticky bottom-0 mt-8 flex items-center justify-end gap-3 border-t border-[#1C1C1B]/10 bg-[#F3EFE6]/95 py-4 backdrop-blur">
        {subiendo.size ? <span className="mr-auto text-sm font-semibold text-[#DE6439]">Waiting for the photos to finish uploading…</span> : null}
        <Link href="/admin/categories" className="rounded-xl border border-[#1C1C1B]/15 bg-white px-5 py-3 text-sm font-bold text-[#6E6A61] transition hover:text-[#1C1C1B]">
          Cancel
        </Link>
        <button disabled={guardando || subiendo.size > 0} className={primaryButton}>
          {guardando ? "Saving…" : category ? "Save changes" : "Create category"}
        </button>
      </div>
    </form>
  );
}
