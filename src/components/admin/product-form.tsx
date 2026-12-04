"use client";

import Link from "next/link";
import { useActionState, useCallback, useState } from "react";
import { saveProduct, type ProductFormState } from "@/lib/admin/product-actions";
import { slugify } from "@/lib/admin/slug";
import { ImageField } from "./image-field";
import { card, field, hint, label, primaryButton, sectionTitle } from "./theme";

export type AdminProduct = {
  id: string;
  brand_id: string;
  name: string;
  image: string | null;
  position: number;
  active: boolean;
  updated_at?: string;
};

export type BrandOption = { id: string; name: string; slug: string };

export function ProductForm({ product, brands, brandId }: { product?: AdminProduct; brands: BrandOption[]; brandId?: string }) {
  const [state, formAction, guardando] = useActionState<ProductFormState, FormData>(saveProduct, {});
  const [name, setName] = useState(product?.name ?? "");
  const [brand, setBrand] = useState(product?.brand_id ?? brandId ?? "");
  const [subiendo, setSubiendo] = useState(false);
  const alSubir = useCallback((_: string, activo: boolean) => setSubiendo(activo), []);
  const brandSlug = brands.find((b) => b.id === brand)?.slug ?? "brand";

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
              <label htmlFor="brand_id" className={label}>
                Brand
              </label>
              <select id="brand_id" name="brand_id" required value={brand} onChange={(e) => setBrand(e.target.value)} className={field}>
                <option value="" disabled>
                  Choose…
                </option>
                {brands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
              <p className={hint}>The product shows in the “The Good Stuff” grid of this brand’s page.</p>
            </div>
            <div>
              <label htmlFor="name" className={label}>
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Mal Bien Black Tape Papalote Joven (Barranca)"
                className={field}
              />
              <p className={hint}>Shown under the photo; long names wrap onto several lines, as in the design.</p>
            </div>
            <div>
              <label htmlFor="position" className={label}>
                Order
              </label>
              <input id="position" name="position" type="number" min="0" step="1" defaultValue={product?.position ?? ""} placeholder="Empty = last" className={field} />
              <p className={hint}>Within the brand, lowest first.</p>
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
                folder={`products/${brandSlug}/${slugify(name) || "new"}`}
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
          href={brand ? `/admin/products?brand=${brand}` : "/admin/products"}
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
