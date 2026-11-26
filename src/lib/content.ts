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

/** Published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  if (!hasSupabaseEnv()) return [...staticPosts].sort((a, b) => b.date.localeCompare(a.date));
  const { data, error } = await createPublicClient()
    .from("posts")
    .select(POST_COLUMNS)
    .eq("published", true)
    .order("published_on", { ascending: false })
    .order("created_at", { ascending: false });
  // Throwing keeps the last good page in the cache instead of publishing an empty blog.
  if (error) throw new Error(`Could not load posts: ${error.message}`);
  return (data as PostRow[]).map(toPost);
}

export async function getPost(slug: string): Promise<Post | null> {
  if (!hasSupabaseEnv()) return staticPosts.find((p) => p.slug === slug) ?? null;
  const { data, error } = await createPublicClient()
    .from("posts")
    .select(POST_COLUMNS)
    .eq("published", true)
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw new Error(`Could not load post ${slug}: ${error.message}`);
  return data ? toPost(data as PostRow) : null;
}

/** Visible products with a photo, in the order set in the panel. */
export async function getProducts(): Promise<Product[]> {
  if (!hasSupabaseEnv()) return staticProducts;
  const { data, error } = await createPublicClient()
    .from("products")
    .select("name, category, image")
    .eq("active", true)
    .not("image", "is", null)
    .order("position", { ascending: true })
    .order("name", { ascending: true });
  if (error) throw new Error(`Could not load products: ${error.message}`);
  return data as Product[];
}
