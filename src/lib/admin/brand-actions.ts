"use server";

import { redirect } from "next/navigation";
import { requireStaff } from "./auth";
import { MEDIA_BUCKET, removedUploads } from "./media";
import { revalidateCatalogue } from "./revalidate";
import { isRegion } from "./regions";
import { slugify } from "./slug";

export type BrandFormState = { error?: string };

const TABS = ["mezcal", "tequila", "other"] as const;
type Tab = (typeof TABS)[number];
const isTab = (value: string): value is Tab => (TABS as readonly string[]).includes(value);

const GALLERY_SLOTS = 4;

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

const IMAGE_COLUMNS = "image, intro_image, gallery";

/** Create and edit a brand: its bottle on the grids and the content of its page. Photos arrive already uploaded. */
export async function saveBrand(_prev: BrandFormState, formData: FormData): Promise<BrandFormState> {
  const { supabase } = await requireStaff();

  const id = texto(formData, "id");
  const name = texto(formData, "name");
  const slug = slugify(texto(formData, "slug") || name);
  const category = texto(formData, "category");
  const categoryId = texto(formData, "category_id") || null;
  const image = texto(formData, "image") || null;
  const active = formData.get("active") === "on";
  const pagePublished = formData.get("page_published") === "on";
  const posicionTexto = texto(formData, "position");
  const website = texto(formData, "website");
  const regions = [...new Set(formData.getAll("regions").map(String))].filter(isRegion);
  const gallery = Array.from({ length: GALLERY_SLOTS }, (_, i) => texto(formData, `gallery_${i}`)).filter(Boolean);

  if (!name) return { error: "The brand needs a name." };
  if (!slug) return { error: "The identifier came out empty: check the name." };
  if (category && !isTab(category)) return { error: "Choose the Pour In tab of the brand." };
  if (active && !image) return { error: "The brand needs a bottle photo to be shown on the site." };
  if (website && !/^https?:\/\/\S+\.\S+/.test(website)) return { error: "The website must be a full address, starting with https://" };

  const intro = parrafos(formData, "intro");
  if (pagePublished && (!intro || !texto(formData, "intro_image"))) {
    return { error: "To publish the brand page, add at least the introduction and its photo." };
  }

  let position = Number(posicionTexto);
  if (posicionTexto && (!Number.isInteger(position) || position < 0)) return { error: "Order must be a positive whole number." };
  if (!posicionTexto) {
    // Without an explicit order, it goes last in its tab.
    const { data: ultimo } = await supabase
      .from("brands")
      .select("position")
      .eq("category", category)
      .order("position", { ascending: false })
      .limit(1)
      .maybeSingle();
    position = (ultimo?.position ?? 0) + 10;
  }

  const datos = {
    name,
    slug,
    category: category || null,
    category_id: categoryId,
    image,
    active,
    position,
    page_published: pagePublished,
    tag: texto(formData, "tag") || null,
    intro,
    intro_image: texto(formData, "intro_image") || null,
    regions,
    regions_text: parrafos(formData, "regions_text"),
    range_text: parrafos(formData, "range_text"),
    why_a: parrafos(formData, "why_a"),
    why_b: parrafos(formData, "why_b"),
    website: website || null,
    gallery,
  };

  let anterior: { image: string | null; intro_image: string | null; gallery: string[] | null } | null = null;
  if (id) {
    const { data } = await supabase.from("brands").select(IMAGE_COLUMNS).eq("id", id).maybeSingle();
    if (!data) return { error: "This brand no longer exists. Go back to the list." };
    anterior = data;
  }

  const { error } = id ? await supabase.from("brands").update(datos).eq("id", id) : await supabase.from("brands").insert(datos);
  if (error) {
    if (error.code === "23505") return { error: `A brand with the identifier “${slug}” already exists. Change the name or the identifier.` };
    return { error: "Could not save the brand. Please try again." };
  }

  if (anterior) {
    const quitadas = removedUploads(
      [anterior.image, anterior.intro_image, ...(anterior.gallery ?? [])],
      [image, datos.intro_image, ...gallery],
    );
    if (quitadas.length) await supabase.storage.from(MEDIA_BUCKET).remove(quitadas);
  }

  revalidateCatalogue();
  redirect(`/admin/brands?saved=${encodeURIComponent(name)}`);
}

export type BrandBulkAction = "mostrar" | "ocultar" | "categoria" | "eliminar";

/** Bulk actions of the list, on the selected brands. */
export async function bulkUpdateBrands(
  ids: string[],
  action: BrandBulkAction,
  value?: string,
): Promise<{ error?: string; count?: number }> {
  if (!ids.length) return { error: "No brands selected." };
  const { supabase } = await requireStaff();

  if (action === "eliminar") {
    const { data: filas } = await supabase.from("brands").select(IMAGE_COLUMNS).in("id", ids);
    const { data: productos } = await supabase.from("products").select("image").in("brand_id", ids);
    const { error, count } = await supabase.from("brands").delete({ count: "exact" }).in("id", ids);
    if (error) return { error: "Could not delete the brands." };
    // the brand's products go with it (on delete cascade), so do their photos
    const fotos = removedUploads(
      [...(filas ?? []).flatMap((f) => [f.image, f.intro_image, ...(f.gallery ?? [])]), ...(productos ?? []).map((p) => p.image)],
      [],
    );
    if (fotos.length) await supabase.storage.from(MEDIA_BUCKET).remove(fotos);
    revalidateCatalogue();
    return { count: count ?? ids.length };
  }

  let cambios: Record<string, unknown>;
  switch (action) {
    case "mostrar": {
      const { count: sinFoto } = await supabase.from("brands").select("id", { count: "exact", head: true }).in("id", ids).is("image", null);
      if (sinFoto) return { error: `${sinFoto} of the selected brands have no bottle photo: add one before showing them.` };
      cambios = { active: true };
      break;
    }
    case "ocultar":
      cambios = { active: false };
      break;
    case "categoria":
      if (!value || !isTab(value)) return { error: "Choose the new tab." };
      cambios = { category: value };
      break;
    default:
      return { error: "Unknown action." };
  }

  const { error, count } = await supabase.from("brands").update(cambios, { count: "exact" }).in("id", ids);
  if (error) return { error: "Could not update the brands." };

  revalidateCatalogue();
  return { count: count ?? ids.length };
}
