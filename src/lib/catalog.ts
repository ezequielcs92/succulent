import "server-only";
import { hasSupabaseEnv } from "@/lib/env";
import { createPublicClient } from "@/lib/supabase/public";

/*
 * Category and Brand pages. Unlike the Home grid there is no bundled fallback: without the database
 * these pages simply 404, and a failed query never breaks a build (it logs and returns nothing).
 */

export type Species = { name: string; description: string };

export type Category = {
  id: string;
  slug: string;
  name: string;
  intro: string[];
  introImage: string | null;
  origin: string[];
  originImage: string | null;
  speciesTitle: string;
  species: Species[];
  speciesText: string[];
  craftText: string[];
  craftImage: string | null;
  portfolioText: string[];
};

export type CategoryLink = { slug: string; name: string; published: boolean };

export type BrandTile = { slug: string; name: string; image: string; href: string | null };

export type Brand = {
  id: string;
  slug: string;
  name: string;
  tag: string | null;
  intro: string[];
  introImage: string | null;
  regions: string[];
  regionsText: string[];
  rangeText: string[];
  whyA: string[];
  whyB: string[];
  website: string | null;
  gallery: string[];
};

export type ProductTile = { name: string; image: string };

export const paragraphs = (text: string | null | undefined) =>
  (text ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

async function safe<T>(what: string, run: () => PromiseLike<{ data: unknown; error: { message: string } | null }>, ok: (d: unknown) => T, empty: T): Promise<T> {
  if (!hasSupabaseEnv()) return empty;
  try {
    const { data, error } = await run();
    if (!error) return ok(data);
    console.error(`[catalog] ${what}: ${error.message}`);
  } catch (e) {
    console.error(`[catalog] ${what}: ${e instanceof Error ? e.message : e}`);
  }
  return empty;
}

type CategoryRow = {
  id: string;
  slug: string;
  name: string;
  intro: string;
  intro_image: string | null;
  origin: string;
  origin_image: string | null;
  species_title: string;
  species: Species[];
  species_text: string;
  craft_text: string;
  craft_image: string | null;
  portfolio_text: string;
};

const CATEGORY_COLUMNS =
  "id, slug, name, intro, intro_image, origin, origin_image, species_title, species, species_text, craft_text, craft_image, portfolio_text";

const toCategory = (r: CategoryRow): Category => ({
  id: r.id,
  slug: r.slug,
  name: r.name,
  intro: paragraphs(r.intro),
  introImage: r.intro_image,
  origin: paragraphs(r.origin),
  originImage: r.origin_image,
  speciesTitle: r.species_title,
  species: Array.isArray(r.species) ? r.species.filter((s) => s && s.name) : [],
  speciesText: paragraphs(r.species_text),
  craftText: paragraphs(r.craft_text),
  craftImage: r.craft_image,
  portfolioText: paragraphs(r.portfolio_text),
});

export function getCategory(slug: string) {
  return safe(
    `category ${slug}`,
    () => createPublicClient().from("categories").select(CATEGORY_COLUMNS).eq("published", true).eq("slug", slug).maybeSingle(),
    (d) => (d ? toCategory(d as CategoryRow) : null),
    null as Category | null,
  );
}

/** Every category in panel order (the "More good stuff" stickers); drafts show without a link. */
export function getCategoryLinks() {
  return safe(
    "categories",
    () => createPublicClient().from("category_menu").select("slug, name, published").order("position").order("name"),
    (d) => d as CategoryLink[],
    [] as CategoryLink[],
  );
}

type BrandTileRow = { slug: string; name: string; image: string; page_published: boolean };
const toTile = (r: BrandTileRow): BrandTile => ({ slug: r.slug, name: r.name, image: r.image, href: r.page_published ? `/brands/${r.slug}` : null });

/** Visible brands of a category, in panel order. */
export function getCategoryBrands(categoryId: string) {
  return safe(
    `brands of ${categoryId}`,
    () =>
      createPublicClient()
        .from("brands")
        .select("slug, name, image, page_published")
        .eq("category_id", categoryId)
        .eq("active", true)
        .not("image", "is", null)
        // the design lists a category's brands alphabetically
        .order("name"),
    (d) => (d as BrandTileRow[]).map(toTile),
    [] as BrandTile[],
  );
}

type BrandRow = {
  id: string;
  slug: string;
  name: string;
  tag: string | null;
  intro: string;
  intro_image: string | null;
  regions: string[] | null;
  regions_text: string;
  range_text: string;
  why_a: string;
  why_b: string;
  website: string | null;
  gallery: string[] | null;
};

export function getBrand(slug: string) {
  return safe(
    `brand ${slug}`,
    () =>
      createPublicClient()
        .from("brands")
        .select("id, slug, name, tag, intro, intro_image, regions, regions_text, range_text, why_a, why_b, website, gallery")
        .eq("page_published", true)
        .eq("slug", slug)
        .maybeSingle(),
    (d) => {
      if (!d) return null;
      const r = d as BrandRow;
      return {
        id: r.id,
        slug: r.slug,
        name: r.name,
        tag: r.tag,
        intro: paragraphs(r.intro),
        introImage: r.intro_image,
        regions: r.regions ?? [],
        regionsText: paragraphs(r.regions_text),
        rangeText: paragraphs(r.range_text),
        whyA: paragraphs(r.why_a),
        whyB: paragraphs(r.why_b),
        website: r.website,
        gallery: (r.gallery ?? []).filter(Boolean),
      } satisfies Brand;
    },
    null as Brand | null,
  );
}

export function getBrandProducts(brandId: string) {
  return safe(
    `products of ${brandId}`,
    () =>
      createPublicClient()
        .from("products")
        .select("name, image")
        .eq("brand_id", brandId)
        .eq("active", true)
        .not("image", "is", null)
        .order("position")
        .order("name"),
    (d) => d as ProductTile[],
    [] as ProductTile[],
  );
}

export function getPublishedSlugs(table: "categories" | "brands") {
  const flag = table === "categories" ? "published" : "page_published";
  return safe(
    `${table} slugs`,
    () => createPublicClient().from(table).select("slug").eq(flag, true),
    (d) => (d as { slug: string }[]).map((r) => r.slug),
    [] as string[],
  );
}
