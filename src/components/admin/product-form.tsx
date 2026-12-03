"use client";

import Link from "next/link";
import { useActionState, useCallback, useState } from "react";
import { categoryLabel } from "@/lib/admin/format";
import { saveProduct, type ProductFormState } from "@/lib/admin/product-actions";
import { slugify } from "@/lib/admin/slug";
import { ImageField } from "./image-field";
import { card, field, hint, label, primaryButton, sectionTitle } from "./theme";

export type AdminProduct = {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string | null;
  image: string | null;
  position: number;
  active: boolean;
  updated_at?: string;
};

export function ProductForm({ product }: { product?: AdminProduct }) {
  const [state, formAction, guardando] = useActionState<ProductFormState, FormData>(saveProduct, {});

  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [slugManual, setSlugManual] = useState(Boolean(product));
  const [subiendo, setSubiendo] = useState(false);

  const slugFinal = slugManual ? slug : slugify(name);
  const alSubir = useCallback((_: string, activo: boolean) => setSubiendo(activo), []);

  return (
    <form action={formAction}>
      {product ? <input type="hidden" name="id" value={product.id} /> : null}

      {state.error ? (
        <p className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{state.error}</p>
      ) : null}

      <div className="grid items-start gap-6 xl:grid-cols-[1.3fr_1fr]">
        <section className={card}>
          <h2 className={sectionTitle}>Product details</h2>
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
                placeholder="e.g. Cascahuín Blanco Tahona"
                className={field}
              />
              <p className={hint}>The text shown under the photo on the site.</p>
            </div>

            <div>
              <label htmlFor="slug" className={label}>
                Identifier
              </label>
              <input
                id="slug"
                name="slug"
                value={slugFinal}
                onChange={(evento) => {
                  setSlugManual(true);
                  setSlug(slugify(evento.target.value));
                }}
                className={`${field} bg-[#FAF8F3] font-semibold`}
              />
              <p className={hint}>Filled in from the name. It becomes the product URL once its page exists.</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="category" className={label}>
                  Category
                </label>
                <select id="category" name="category" defaultValue={product?.category ?? "mezcal"} className={field}>
                  {Object.entries(categoryLabel).map(([valor, texto]) => (
                    <option key={valor} value={valor}>
                      {texto}
                    </option>
                  ))}
                </select>
                <p className={hint}>The “Pour In” tab it appears in.</p>
              </div>
              <div>
                <label htmlFor="position" className={label}>
                  Order
                </label>
                <input
                  id="position"
                  name="position"
                  type="number"
                  min="0"
                  step="1"
                  defaultValue={product?.position ?? ""}
                  placeholder="Empty = last"
                  className={field}
                />
                <p className={hint}>Within its category, lowest first.</p>
              </div>
            </div>

            <div>
              <label htmlFor="description" className={label}>
                Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={5}
                defaultValue={product?.description ?? ""}
                placeholder="Producer, region, agave, tasting notes…"
                className={`${field} resize-y leading-6`}
              />
              <p className={hint}>Not shown yet: ready for the product page once its design is approved.</p>
            </div>
          </div>
        </section>

        <div className="space-y-6">
          <section className={card}>
            <h2 className={sectionTitle}>Publishing</h2>
            <label className="mt-4 flex cursor-pointer items-center justify-between gap-4 rounded-xl bg-[#FAF8F3] px-4 py-3">
              <span>
                <span className="block text-sm font-bold">Visible on the site</span>
                <span className="text-xs text-[#6E6A61]">Untick it to keep it saved but hidden.</span>
              </span>
              <input name="active" type="checkbox" defaultChecked={product?.active ?? true} className="size-5 accent-[#F1774E]" />
            </label>
          </section>

          <section className={card}>
            <h2 className={sectionTitle}>Photo</h2>
            <div className="mt-4">
              <ImageField
                name="image"
                initial={product?.image ?? null}
                folder={`products/${slugFinal || "new"}`}
                aspect="aspect-[256/434]"
                help="Portrait, with the bottle centred: the site crops it tall."
                onUploadingChange={alSubir}
              />
            </div>
          </section>
        </div>
      </div>

      <div className="sticky bottom-0 mt-8 flex items-center justify-end gap-3 border-t border-[#1C1C1B]/10 bg-[#F3EFE6]/95 py-4 backdrop-blur">
        {subiendo ? <span className="mr-auto text-sm font-semibold text-[#DE6439]">Waiting for the photo to finish uploading…</span> : null}
        <Link
          href="/admin/products"
          className="rounded-xl border border-[#1C1C1B]/15 bg-white px-5 py-3 text-sm font-bold text-[#6E6A61] transition hover:text-[#1C1C1B]"
        >
          Cancel
        </Link>
        <button disabled={guardando || subiendo} className={primaryButton}>
          {guardando ? "Saving…" : product ? "Save changes" : "Create product"}
        </button>
      </div>
    </form>
  );
}
