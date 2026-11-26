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

  if (!name) return { error: "El producto necesita un nombre." };
  if (!slug) return { error: "El identificador quedó vacío: revisá el nombre." };
  if (!isCategory(category)) return { error: "Elegí la categoría del producto." };
  if (active && !image) return { error: "Para mostrarlo en el sitio, el producto necesita una foto." };

  let position = Number(posicionTexto);
  if (posicionTexto && (!Number.isInteger(position) || position < 0)) return { error: "El orden tiene que ser un número entero positivo." };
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
    if (!data) return { error: "Este producto ya no existe. Volvé al listado." };
    fotoAnterior = data.image;
  }

  const { error } = id ? await supabase.from("products").update(datos).eq("id", id) : await supabase.from("products").insert(datos);
  if (error) {
    if (error.code === "23505") return { error: `Ya existe un producto con el identificador “${slug}”. Cambiá el nombre o el identificador.` };
    return { error: "No se pudo guardar el producto. Probá de nuevo." };
  }

  const quitadas = removedUploads([fotoAnterior], [image]);
  if (quitadas.length) await supabase.storage.from(MEDIA_BUCKET).remove(quitadas);

  revalidateCatalogue();
  redirect(`/admin/productos?guardado=${encodeURIComponent(name)}`);
}

export type ProductBulkAction = "mostrar" | "ocultar" | "categoria" | "eliminar";

/** Acciones masivas del listado, sobre los productos seleccionados. */
export async function bulkUpdateProducts(
  ids: string[],
  action: ProductBulkAction,
  value?: string,
): Promise<{ error?: string; count?: number }> {
  if (!ids.length) return { error: "No hay productos seleccionados." };
  const { supabase } = await requireStaff();

  if (action === "eliminar") {
    const { data: filas } = await supabase.from("products").select("image").in("id", ids);
    const { error, count } = await supabase.from("products").delete({ count: "exact" }).in("id", ids);
    if (error) return { error: "No se pudieron eliminar los productos." };
    const fotos = removedUploads((filas ?? []).map((f) => f.image), []);
    if (fotos.length) await supabase.storage.from(MEDIA_BUCKET).remove(fotos);
    revalidateCatalogue();
    return { count: count ?? ids.length };
  }

  let cambios: Record<string, unknown>;
  switch (action) {
    case "mostrar": {
      const { count: sinFoto } = await supabase.from("products").select("id", { count: "exact", head: true }).in("id", ids).is("image", null);
      if (sinFoto) return { error: `${sinFoto} de los seleccionados no tiene foto: cargala antes de mostrarlo.` };
      cambios = { active: true };
      break;
    }
    case "ocultar":
      cambios = { active: false };
      break;
    case "categoria":
      if (!value || !isCategory(value)) return { error: "Elegí la categoría nueva." };
      cambios = { category: value };
      break;
    default:
      return { error: "Acción desconocida." };
  }

  const { error, count } = await supabase.from("products").update(cambios, { count: "exact" }).in("id", ids);
  if (error) return { error: "No se pudieron actualizar los productos." };

  revalidateCatalogue();
  return { count: count ?? ids.length };
}
