"use server";

import { redirect } from "next/navigation";
import { requireStaff } from "./auth";
import { MEDIA_BUCKET, removedUploads } from "./media";
import { revalidateCatalogue } from "./revalidate";
import { slugify } from "./slug";

export type CategoryFormState = { error?: string };

function texto(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function parrafos(formData: FormData, key: string) {
  return texto(formData, key)
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .join("\n\n");
}

const IMAGES = ["intro_image", "origin_image", "craft_image"] as const;

/** Create and edit a category page. Photos arrive already uploaded to the bucket. */
export async function saveCategory(_prev: CategoryFormState, formData: FormData): Promise<CategoryFormState> {
  const { supabase } = await requireStaff();

  const id = texto(formData, "id");
  const name = texto(formData, "name");
  const slug = slugify(texto(formData, "slug") || name);
  const published = formData.get("published") === "on";
  const posicionTexto = texto(formData, "position");

  if (!name) return { error: "The category needs a name." };
  if (!slug) return { error: "The URL came out empty: check the name." };

  let species: { name: string; description: string }[] = [];
  try {
    const parsed = JSON.parse(texto(formData, "species") || "[]");
    species = Array.isArray(parsed)
      ? parsed
          .map((s) => ({ name: String(s?.name ?? "").trim(), description: String(s?.description ?? "").trim() }))
          .filter((s) => s.name)
      : [];
  } catch {
    return { error: "Could not read the species list. Reload the page and try again." };
  }

  const position = posicionTexto ? Number(posicionTexto) : 0;
  if (!Number.isInteger(position) || position < 0) return { error: "Order must be a positive whole number." };

  const datos = {
    name,
    slug,
    published,
    position,
    intro: parrafos(formData, "intro"),
    intro_image: texto(formData, "intro_image") || null,
    origin: parrafos(formData, "origin"),
    origin_image: texto(formData, "origin_image") || null,
    species_title: texto(formData, "species_title").replace(/\r\n/g, "\n"),
    species,
    species_text: parrafos(formData, "species_text"),
    craft_text: parrafos(formData, "craft_text"),
    craft_image: texto(formData, "craft_image") || null,
    portfolio_text: parrafos(formData, "portfolio_text"),
  };

  if (published && (!datos.intro || !datos.intro_image)) return { error: "To publish the category, add at least the introduction and its photo." };

  let anterior: Record<(typeof IMAGES)[number], string | null> | null = null;
  if (id) {
    const { data } = await supabase.from("categories").select(IMAGES.join(", ")).eq("id", id).maybeSingle();
    if (!data) return { error: "This category no longer exists. Go back to the list." };
    anterior = data as unknown as Record<(typeof IMAGES)[number], string | null>;
  }

  const { error } = id ? await supabase.from("categories").update(datos).eq("id", id) : await supabase.from("categories").insert(datos);
  if (error) {
    if (error.code === "23505") return { error: `A category with the URL “${slug}” already exists. Change the name or the URL.` };
    return { error: "Could not save the category. Please try again." };
  }

  if (anterior) {
    const prev = anterior;
    const quitadas = removedUploads(IMAGES.map((k) => prev[k]), IMAGES.map((k) => datos[k]));
    if (quitadas.length) await supabase.storage.from(MEDIA_BUCKET).remove(quitadas);
  }

  revalidateCatalogue();
  redirect(`/admin/categories?saved=${encodeURIComponent(name)}`);
}
