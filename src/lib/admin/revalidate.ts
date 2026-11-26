import "server-only";
import { revalidatePath } from "next/cache";

/** Public pages that show posts. */
export function revalidateBlog(slugs: string[] = []) {
  revalidatePath("/admin", "layout");
  revalidatePath("/whats-pouring");
  // "More stuff" under every article lists the latest posts, so every article page goes stale
  revalidatePath("/whats-pouring/[slug]", "page");
  slugs.forEach((slug) => revalidatePath(`/whats-pouring/${slug}`));
}

/** Public pages that show products (today only the Home "Pour In" grid). */
export function revalidateCatalogue() {
  revalidatePath("/admin", "layout");
  revalidatePath("/");
}
