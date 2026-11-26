"use server";

import { redirect } from "next/navigation";
import { requireStaff } from "./auth";
import { MEDIA_BUCKET, removedUploads } from "./media";
import { revalidateBlog } from "./revalidate";
import { slugify } from "./slug";

export type PostFormState = { error?: string };

const IMAGE_FIELDS = ["cover_image", "side_a_image", "side_b_image"] as const;

function texto(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

/** Keeps the blank lines between paragraphs, drops trailing spaces and runs of empty lines. */
function parrafos(formData: FormData, key: string) {
  return texto(formData, key)
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .join("\n\n");
}

/**
 * Alta y edición de un artículo. Las fotos ya llegan subidas (el navegador las comprime y las
 * sube directo al bucket); acá solo se guardan sus URLs y se borran las que se reemplazaron.
 */
export async function savePost(_prev: PostFormState, formData: FormData): Promise<PostFormState> {
  const { supabase } = await requireStaff();

  const id = texto(formData, "id");
  const title = texto(formData, "title");
  const slug = slugify(texto(formData, "slug") || title);
  const subtitle = texto(formData, "subtitle");
  const published_on = texto(formData, "published_on");
  const published = texto(formData, "status") === "published";
  const featured = formData.get("featured") === "on";

  if (!title) return { error: "El artículo necesita un título." };
  if (!slug) return { error: "La URL del artículo quedó vacía: revisá el título." };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(published_on)) return { error: "Elegí la fecha del artículo." };

  const datos = {
    title,
    slug,
    subtitle,
    excerpt: texto(formData, "excerpt") || subtitle,
    published_on,
    featured,
    published,
    cover_image: texto(formData, "cover_image") || null,
    intro: parrafos(formData, "intro"),
    side_a: parrafos(formData, "side_a"),
    side_a_image: texto(formData, "side_a_image") || null,
    quote: texto(formData, "quote").replace(/^[“"]+|[”"]+$/g, ""),
    quote_by: texto(formData, "quote_by"),
    side_b: parrafos(formData, "side_b"),
    side_b_image: texto(formData, "side_b_image") || null,
    closing: parrafos(formData, "closing"),
  };

  if (published && !datos.cover_image) return { error: "Para publicar el artículo falta la foto de portada." };
  if (published && !datos.intro) return { error: "Para publicar el artículo falta el texto de introducción." };

  let anterior: { slug: string; cover_image: string | null; side_a_image: string | null; side_b_image: string | null } | null = null;
  if (id) {
    const { data } = await supabase.from("posts").select("slug, cover_image, side_a_image, side_b_image").eq("id", id).maybeSingle();
    if (!data) return { error: "Este artículo ya no existe. Volvé al listado." };
    anterior = data;
  }

  // Un solo artículo encabeza el listado: si este pasa a destacado, los demás dejan de serlo.
  if (featured) {
    const quitar = supabase.from("posts").update({ featured: false }).eq("featured", true);
    const { error } = id ? await quitar.neq("id", id) : await quitar;
    if (error) return { error: "No se pudo marcar el artículo como destacado. Probá de nuevo." };
  }

  const { error } = id ? await supabase.from("posts").update(datos).eq("id", id) : await supabase.from("posts").insert(datos);

  if (error) {
    if (error.code === "23505" && error.message.includes("slug")) {
      return { error: `Ya existe un artículo con la URL “${slug}”. Cambiá el título o la URL.` };
    }
    return { error: "No se pudo guardar el artículo. Probá de nuevo." };
  }

  if (anterior) {
    const quitadas = removedUploads(
      IMAGE_FIELDS.map((campo) => anterior[campo]),
      IMAGE_FIELDS.map((campo) => datos[campo]),
    );
    if (quitadas.length) await supabase.storage.from(MEDIA_BUCKET).remove(quitadas);
  }

  revalidateBlog([slug, ...(anterior && anterior.slug !== slug ? [anterior.slug] : [])]);
  redirect(`/admin/articulos?guardado=${encodeURIComponent(title)}`);
}

export type PostBulkAction = "publicar" | "borrador" | "eliminar";

/** Acciones masivas del listado, sobre los artículos seleccionados. */
export async function bulkUpdatePosts(ids: string[], action: PostBulkAction): Promise<{ error?: string; count?: number }> {
  if (!ids.length) return { error: "No hay artículos seleccionados." };
  const { supabase } = await requireStaff();

  const { data: filas } = await supabase.from("posts").select("id, slug, cover_image, side_a_image, side_b_image").in("id", ids);
  const slugs = (filas ?? []).map((f) => f.slug);

  if (action === "eliminar") {
    const { error, count } = await supabase.from("posts").delete({ count: "exact" }).in("id", ids);
    if (error) return { error: "No se pudieron eliminar los artículos." };
    const fotos = removedUploads(
      (filas ?? []).flatMap((f) => IMAGE_FIELDS.map((campo) => f[campo])),
      [],
    );
    if (fotos.length) await supabase.storage.from(MEDIA_BUCKET).remove(fotos);
    revalidateBlog(slugs);
    return { count: count ?? ids.length };
  }

  if (action === "publicar") {
    const sinPortada = (filas ?? []).filter((f) => !f.cover_image).length;
    if (sinPortada) return { error: `${sinPortada} de los seleccionados no tiene foto de portada: cargala antes de publicar.` };
  }

  const { error, count } = await supabase
    .from("posts")
    .update({ published: action === "publicar" }, { count: "exact" })
    .in("id", ids);
  if (error) return { error: "No se pudieron actualizar los artículos." };

  revalidateBlog(slugs);
  return { count: count ?? ids.length };
}
