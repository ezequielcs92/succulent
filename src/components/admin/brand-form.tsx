"use client";

import Link from "next/link";
import { useActionState, useCallback, useState } from "react";
import { saveBrand, type BrandFormState } from "@/lib/admin/brand-actions";
import { categoryLabel } from "@/lib/admin/format";
import { REGIONS } from "@/lib/admin/regions";
import { slugify } from "@/lib/admin/slug";
import { ImageField } from "./image-field";
import { card, field, hint, label, primaryButton, sectionTitle } from "./theme";

export type AdminBrand = {
  id: string;
  slug: string;
  name: string;
  category: string | null;
  category_id: string | null;
  image: string | null;
  position: number;
  active: boolean;
  page_published: boolean;
  tag: string | null;
  intro: string;
  intro_image: string | null;
  regions: string[];
  regions_text: string;
  range_text: string;
  why_a: string;
  why_b: string;
  website: string | null;
  gallery: string[];
  updated_at?: string;
};

export type CategoryOption = { id: string; name: string };

const GALLERY_SLOTS = 4;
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

export function BrandForm({ brand, categories }: { brand?: AdminBrand; categories: CategoryOption[] }) {
  const [state, formAction, guardando] = useActionState<BrandFormState, FormData>(saveBrand, {});

  const [name, setName] = useState(brand?.name ?? "");
  const [slug, setSlug] = useState(brand?.slug ?? "");
  const [slugManual, setSlugManual] = useState(Boolean(brand));
  const [subiendo, setSubiendo] = useState<Set<string>>(new Set());

  const slugFinal = slugManual ? slug : slugify(name);
  const carpeta = `brands/${slugFinal || "new"}`;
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
      {brand ? <input type="hidden" name="id" value={brand.id} /> : null}

      {state.error ? (
        <p className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{state.error}</p>
      ) : null}

      <div className="grid items-start gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          <section className={card}>
            <h2 className={sectionTitle}>Brand</h2>
            <div className="mt-5 space-y-5">
              <div>
                <label htmlFor="name" className={label}>
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  value={name}
                  onChange={(evento) => setName(evento.target.value)}
                  placeholder="e.g. Mal Bien"
                  className={field}
                />
                <p className={hint}>Shown under the bottle on the grids and as the title of the brand page.</p>
              </div>

              <div>
                <label htmlFor="slug" className={label}>
                  Brand page URL
                </label>
                <div className="flex items-center overflow-hidden rounded-xl border border-[#1C1C1B]/15 bg-[#FAF8F3] focus-within:border-[#F1774E] focus-within:ring-2 focus-within:ring-[#F1774E]/25">
                  <span className="whitespace-nowrap pl-4 text-sm text-[#8F8A80]">/brands/</span>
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
                <p className={hint}>Filled in from the name. Changing it on a published page breaks the links already shared.</p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="category_id" className={label}>
                    Category
                  </label>
                  <select id="category_id" name="category_id" defaultValue={brand?.category_id ?? ""} className={field}>
                    <option value="">None</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <p className={hint}>The category page whose grid shows this brand.</p>
                </div>
                <div>
                  <label htmlFor="tag" className={label}>
                    Tag
                  </label>
                  <input id="tag" name="tag" defaultValue={brand?.tag ?? ""} placeholder="e.g. Mezcal & Destilados de Agave" className={field} />
                  <p className={hint}>Orange label above the name on the brand page.</p>
                </div>
              </div>
            </div>
          </section>

          <section className={card}>
            <h2 className={sectionTitle}>Brand page</h2>
            <p className="mt-1 text-sm text-[#6E6A61]">Each block keeps the position and alignment of the design. Anything left empty is not shown.</p>

            <div className="mt-6 space-y-8">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#B29A76]">Introduction · text on the left, photo on the right</p>
                <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
                  <Texto name="intro" titulo="Text" filas={8} valor={brand?.intro} ayuda={PARAGRAPHS} />
                  <div>
                    <p className={label}>Photo</p>
                    <ImageField name="intro_image" initial={brand?.intro_image ?? null} folder={carpeta} aspect="aspect-square" onUploadingChange={alSubir} />
                  </div>
                </div>
              </div>

              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#B29A76]">Map · regions marked on the left, text on the right</p>
                <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
                  <fieldset>
                    <legend className={label}>Regions</legend>
                    <div className="flex flex-wrap gap-2">
                      {REGIONS.map(([slug, nombre]) => (
                        <label
                          key={slug}
                          className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#1C1C1B]/15 px-3 py-1.5 text-sm has-[:checked]:border-[#F1774E] has-[:checked]:bg-[#FDF0EA] has-[:checked]:font-bold has-[:checked]:text-[#DE6439]"
                        >
                          <input type="checkbox" name="regions" value={slug} defaultChecked={brand?.regions.includes(slug)} className="accent-[#F1774E]" />
                          {nombre}
                        </label>
                      ))}
                    </div>
                    <p className={hint}>Each marked state gets the agave icon and its name on the map.</p>
                  </fieldset>
                  <Texto name="regions_text" titulo="Text" filas={8} valor={brand?.regions_text} ayuda={PARAGRAPHS} />
                </div>
              </div>

              <Texto name="range_text" titulo="Text below the map · left" filas={4} valor={brand?.range_text} ayuda={PARAGRAPHS} />

              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#B29A76]">Why we love it · two blocks</p>
                <div className="grid gap-5 md:grid-cols-2">
                  <Texto name="why_a" titulo="Text · left" filas={7} valor={brand?.why_a} ayuda={PARAGRAPHS} />
                  <Texto name="why_b" titulo="Text · right" filas={7} valor={brand?.why_b} ayuda={PARAGRAPHS} />
                </div>
                <div className="mt-5">
                  <label htmlFor="website" className={label}>
                    Brand website
                  </label>
                  <input id="website" name="website" type="url" defaultValue={brand?.website ?? ""} placeholder="https://www.mezcalmalbien.com" className={field} />
                  <p className={hint}>Shown as the button under “Why we love it”.</p>
                </div>
              </div>

              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#B29A76]">Gallery · four photos in two columns</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {Array.from({ length: GALLERY_SLOTS }, (_, i) => (
                    <ImageField
                      key={i}
                      name={`gallery_${i}`}
                      initial={brand?.gallery[i] ?? null}
                      folder={carpeta}
                      aspect={i === 1 || i === 2 ? "aspect-[4/5]" : "aspect-[4/3]"}
                      onUploadingChange={alSubir}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-6 xl:sticky xl:top-8">
          <section className={card}>
            <h2 className={sectionTitle}>Publishing</h2>
            <label className="mt-4 flex cursor-pointer items-center justify-between gap-4 rounded-xl bg-[#FAF8F3] px-4 py-3">
              <span>
                <span className="block text-sm font-bold">Bottle on the site</span>
                <span className="text-xs text-[#6E6A61]">Shows on the Home “Pour In” grid and on its category page.</span>
              </span>
              <input name="active" type="checkbox" defaultChecked={brand?.active ?? true} className="size-5 accent-[#F1774E]" />
            </label>
            <label className="mt-3 flex cursor-pointer items-center justify-between gap-4 rounded-xl bg-[#FAF8F3] px-4 py-3">
              <span>
                <span className="block text-sm font-bold">Brand page published</span>
                <span className="text-xs text-[#6E6A61]">The bottle links to the brand page once it is published.</span>
              </span>
              <input name="page_published" type="checkbox" defaultChecked={brand?.page_published ?? false} className="size-5 accent-[#F1774E]" />
            </label>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="category" className={label}>
                  Pour In tab
                </label>
                <select id="category" name="category" defaultValue={brand ? brand.category ?? "" : "mezcal"} className={field}>
                  <option value="">Not on the Home</option>
                  {Object.entries(categoryLabel).map(([valor, texto]) => (
                    <option key={valor} value={valor}>
                      {texto}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="position" className={label}>
                  Order
                </label>
                <input id="position" name="position" type="number" min="0" step="1" defaultValue={brand?.position ?? ""} placeholder="Empty = last" className={field} />
              </div>
            </div>
          </section>

          <section className={card}>
            <h2 className={sectionTitle}>Bottle photo</h2>
            <div className="mt-4">
              <ImageField
                name="image"
                initial={brand?.image ?? null}
                folder={carpeta}
                aspect="aspect-[256/434]"
                help="Portrait, with the bottle centred: the grids crop it tall."
                onUploadingChange={alSubir}
              />
            </div>
          </section>
        </div>
      </div>

      <div className="sticky bottom-0 mt-8 flex items-center justify-end gap-3 border-t border-[#1C1C1B]/10 bg-[#F3EFE6]/95 py-4 backdrop-blur">
        {subiendo.size ? <span className="mr-auto text-sm font-semibold text-[#DE6439]">Waiting for the photos to finish uploading…</span> : null}
        <Link
          href="/admin/brands"
          className="rounded-xl border border-[#1C1C1B]/15 bg-white px-5 py-3 text-sm font-bold text-[#6E6A61] transition hover:text-[#1C1C1B]"
        >
          Cancel
        </Link>
        <button disabled={guardando || subiendo.size > 0} className={primaryButton}>
          {guardando ? "Saving…" : brand ? "Save changes" : "Create brand"}
        </button>
      </div>
    </form>
  );
}
