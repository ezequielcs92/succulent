import "server-only";
import { posts as staticPosts, type Post } from "@/data/posts";
import { products as staticProducts, type Product } from "@/data/products";
import { hasSupabaseEnv } from "@/lib/env";
import { createPublicClient } from "@/lib/supabase/public";

/*
 * Single entry point for the site's editable content. With Supabase configured it reads what the
 * admin panel publishes; without it (local dev, the test link before the project exists) it serves
 * the static content in src/data, which is also what seeds the database.
 */

const POST_COLUMNS =
  "slug, title, subtitle, excerpt, published_on, cover_image, featured, intro, side_a, side_a_image, quote, quote_by, side_b, side_b_image, closing";

type PostRow = {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  published_on: string;
  cover_image: string | null;
  featured: boolean;
  intro: string;
  side_a: string;
  side_a_image: string | null;
  quote: string;
  quote_by: string;
  side_b: string;
  side_b_image: string | null;
  closing: string;
};

/** Paragraphs are typed in the panel separated by a blank line. */
function paragraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

const FALLBACK_IMAGE = "/images/blog/featured.webp";

function toPost(row: PostRow): Post {
  return {
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle,
    date: row.published_on,
    excerpt: row.excerpt,
    image: row.cover_image || FALLBACK_IMAGE,
    featured: row.featured,
    body: {
      intro: paragraphs(row.intro),
      sideA: paragraphs(row.side_a),
      sideAImage: row.side_a_image || "",
      quote: row.quote,
      quoteBy: row.quote_by,
      sideB: paragraphs(row.side_b),
      sideBImage: row.side_b_image || "",
      closing: row.closing,
    },
  };
}

const sortedStaticPosts = () => [...staticPosts].sort((a, b) => b.date.localeCompare(a.date));

/**
 * If the database cannot be reached (a paused or deleted Supabase project, a network failure) the
 * site serves the bundled content instead of failing: a 500 on What's Pouring or a broken build is
 * worse than showing the launch content. Edits made in the panel are hidden until it is back.
 */
async function orFallback<T>(what: string, query: () => PromiseLike<{ data: unknown; error: { message: string } | null }>, ok: (data: unknown) => T, fallback: () => T): Promise<T> {
  try {
    const { data, error } = await query();
    if (!error) return ok(data);
    console.error(`[content] ${what}: ${error.message}; serving bundled content`);
  } catch (e) {
    console.error(`[content] ${what}: ${e instanceof Error ? e.message : e}; serving bundled content`);
  }
  return fallback();
}

/** Published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  if (!hasSupabaseEnv()) return sortedStaticPosts();
  return orFallback(
    "posts",
    () =>
      createPublicClient()
        .from("posts")
        .select(POST_COLUMNS)
        .eq("published", true)
        .order("published_on", { ascending: false })
        .order("created_at", { ascending: false }),
    (data) => (data as PostRow[]).map(toPost),
    sortedStaticPosts,
  );
}

export async function getPost(slug: string): Promise<Post | null> {
  const local = () => staticPosts.find((p) => p.slug === slug) ?? null;
  if (!hasSupabaseEnv()) return local();
  return orFallback(
    `post ${slug}`,
    () => createPublicClient().from("posts").select(POST_COLUMNS).eq("published", true).eq("slug", slug).maybeSingle(),
    (data) => (data ? toPost(data as PostRow) : null),
    local,
  );
}

/** Visible brands (one bottle each) with a photo, in the order set in the panel: the Home "Pour In" grid. */
export async function getProducts(): Promise<Product[]> {
  if (!hasSupabaseEnv()) return staticProducts;
  return orFallback(
    "brands",
    () =>
      createPublicClient()
        .from("brands")
        .select("name, category, image, slug, page_published")
        .eq("active", true)
        .not("image", "is", null)
        .order("position", { ascending: true })
        .order("name", { ascending: true }),
    (data) =>
      (data as (Product & { slug: string; page_published: boolean })[]).map(({ slug, page_published, ...p }) => ({
        ...p,
        href: page_published ? `/brands/${slug}` : null,
      })),
    () => staticProducts,
  );
}
