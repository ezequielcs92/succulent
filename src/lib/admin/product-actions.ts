"use server";

import { redirect } from "next/navigation";
import { requireStaff } from "./auth";
import { MEDIA_BUCKET, removedUploads } from "./media";
import { revalidateCatalogue } from "./revalidate";
import { slugify } from "./slug";

export type ProductFormState = { error?: string };

const CATEGORIES = ["mezcal", "tequila", "other"] as const;
type Category = (typeof CATEGORIES)[number];
const isCategory = (value: string): value is Category => (CATEGORIES as readonly string[]).includes(value);

function texto(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

/** Alta y edición desde la página del producto. La foto ya llega subida al bucket. */
export async function saveProduct(_prev: ProductFormState, formData: FormData): Promise<ProductFormState> {
  const { supabase } = await requireStaff();

  const id = texto(formData, "id");
  const name = texto(formData, "name");
  const slug = slugify(texto(formData, "slug") || name);
  const category = texto(formData, "category");
  const image = texto(formData, "image") || null;
  const active = formData.get("active") === "on";
  const posicionTexto = texto(formData, "position");

  if (!name) return { error: "The product needs a name." };
  if (!slug) return { error: "The identifier came out empty: check the name." };
  if (!isCategory(category)) return { error: "Choose the product category." };
  if (active && !image) return { error: "The product needs a photo to be shown on the site." };

  let position = Number(posicionTexto);
  if (posicionTexto && (!Number.isInteger(position) || position < 0)) return { error: "Order must be a positive whole number." };
  if (!posicionTexto) {
    // Sin orden indicado, va al final de su categoría.
    const { data: ultimo } = await supabase
      .from("products")
      .select("position")
      .eq("category", category)
      .order("position", { ascending: false })
      .limit(1)
      .maybeSingle();
    position = (ultimo?.position ?? 0) + 10;
  }

  const datos = { name, slug, category, image, active, position, description: texto(formData, "description") || null };

  let fotoAnterior: string | null = null;
  if (id) {
    const { data } = await supabase.from("products").select("image").eq("id", id).maybeSingle();
    if (!data) return { error: "This product no longer exists. Go back to the list." };
    fotoAnterior = data.image;
  }

  const { error } = id ? await supabase.from("products").update(datos).eq("id", id) : await supabase.from("products").insert(datos);
  if (error) {
    if (error.code === "23505") return { error: `A product with the identifier “${slug}” already exists. Change the name or the identifier.` };
    return { error: "Could not save the product. Please try again." };
  }

  const quitadas = removedUploads([fotoAnterior], [image]);
  if (quitadas.length) await supabase.storage.from(MEDIA_BUCKET).remove(quitadas);

  revalidateCatalogue();
  redirect(`/admin/products?saved=${encodeURIComponent(name)}`);
}

export type ProductBulkAction = "mostrar" | "ocultar" | "categoria" | "eliminar";

/** Acciones masivas del listado, sobre los productos seleccionados. */
export async function bulkUpdateProducts(
  ids: string[],
  action: ProductBulkAction,
  value?: string,
): Promise<{ error?: string; count?: number }> {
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

  let cambios: Record<string, unknown>;
  switch (action) {
    case "mostrar": {
      const { count: sinFoto } = await supabase.from("products").select("id", { count: "exact", head: true }).in("id", ids).is("image", null);
      if (sinFoto) return { error: `${sinFoto} of the selected products have no photo: add one before showing them.` };
      cambios = { active: true };
      break;
    }
    case "ocultar":
      cambios = { active: false };
      break;
    case "categoria":
      if (!value || !isCategory(value)) return { error: "Choose the new category." };
      cambios = { category: value };
      break;
    default:
      return { error: "Unknown action." };
  }

  const { error, count } = await supabase.from("products").update(cambios, { count: "exact" }).in("id", ids);
  if (error) return { error: "Could not update the products." };

  revalidateCatalogue();
  return { count: count ?? ids.length };
}
