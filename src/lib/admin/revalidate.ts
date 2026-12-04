import "server-only";
import { revalidatePath } from "next/cache";

/** Public pages that show posts. */
export function revalidateBlog(slugs: string[] = []) {
  revalidatePath("/admin", "layout");
  revalidatePath("/whats-pouring");
  // "More stuff" under every article lists the latest posts, so every article page goes stale.
  // Dynamic patterns must name the route group the page lives in.
  revalidatePath("/(site)/whats-pouring/[slug]", "page");
  slugs.forEach((slug) => revalidatePath(`/whats-pouring/${slug}`));
}

/** Public pages that show brands, products or categories: the Home grid and every catalogue page. */
export function revalidateCatalogue() {
  revalidatePath("/admin", "layout");
  revalidatePath("/");
  // dynamic patterns must name the route group the pages live in
  revalidatePath("/(site)/the-good-stuff/[category]", "page");
  revalidatePath("/(site)/brands/[slug]", "page");
}
