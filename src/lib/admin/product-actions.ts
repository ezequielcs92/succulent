"use server";

import { redirect } from "next/navigation";
import { requireStaff } from "./auth";
import { MEDIA_BUCKET, removedUploads } from "./media";
import { revalidateCatalogue } from "./revalidate";

export type ProductFormState = { error?: string };

function texto(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

/** Create and edit a product (an expression of a brand, shown on the brand page). */
export async function saveProduct(_prev: ProductFormState, formData: FormData): Promise<ProductFormState> {
  const { supabase } = await requireStaff();

  const id = texto(formData, "id");
  const name = texto(formData, "name");
  const brandId = texto(formData, "brand_id");
  const image = texto(formData, "image") || null;
  const active = formData.get("active") === "on";
  const posicionTexto = texto(formData, "position");

  if (!name) return { error: "The product needs a name." };
  if (!brandId) return { error: "Choose the brand of the product." };
  if (active && !image) return { error: "The product needs a photo to be shown on the site." };

  let position = Number(posicionTexto);
  if (posicionTexto && (!Number.isInteger(position) || position < 0)) return { error: "Order must be a positive whole number." };
  if (!posicionTexto) {
    const { data: ultimo } = await supabase
      .from("products")
      .select("position")
      .eq("brand_id", brandId)
      .order("position", { ascending: false })
      .limit(1)
      .maybeSingle();
    position = (ultimo?.position ?? 0) + 10;
  }

  const datos = { name, brand_id: brandId, image, active, position };

  let fotoAnterior: string | null = null;
  if (id) {
    const { data } = await supabase.from("products").select("image").eq("id", id).maybeSingle();
    if (!data) return { error: "This product no longer exists. Go back to the list." };
    fotoAnterior = data.image;
  }

  const { error } = id ? await supabase.from("products").update(datos).eq("id", id) : await supabase.from("products").insert(datos);
  if (error) return { error: "Could not save the product. Please try again." };

  const quitadas = removedUploads([fotoAnterior], [image]);
  if (quitadas.length) await supabase.storage.from(MEDIA_BUCKET).remove(quitadas);

  revalidateCatalogue();
  redirect(`/admin/products?brand=${brandId}&saved=${encodeURIComponent(name)}`);
}

export type ProductBulkAction = "mostrar" | "ocultar" | "eliminar";

export async function bulkUpdateProducts(ids: string[], action: ProductBulkAction): Promise<{ error?: string; count?: number }> {
  if (!ids.length) return { error: "No products selected." };
  const { supabase } = await requireStaff();

  if (action === "eliminar") {
    const { data: filas } = await supabase.from("products").select("image").in("id", ids);
    const { error, count } = await supabase.from("products").delete({ count: "exact" }).in("id", ids);
    if (error) return { error: "Could not delete the products." };
    const fotos = removedUploads((filas ?? []).map((f) => f.image), []);
    if (fotos.length) await supabase.storage.from(MEDIA_BUCKET).remove(fotos);
    revalidateCatalogue();
    return { count: count ?? ids.length };
  }

  if (action === "mostrar") {
    const { count: sinFoto } = await supabase.from("products").select("id", { count: "exact", head: true }).in("id", ids).is("image", null);
    if (sinFoto) return { error: `${sinFoto} of the selected products have no photo: add one before showing them.` };
  }

  const { error, count } = await supabase
    .from("products")
    .update({ active: action === "mostrar" }, { count: "exact" })
    .in("id", ids);
  if (error) return { error: "Could not update the products." };

  revalidateCatalogue();
  return { count: count ?? ids.length };
}
