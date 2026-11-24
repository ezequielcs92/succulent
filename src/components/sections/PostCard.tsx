import Link from "next/link";
import Placeholder from "@/components/ui/Placeholder";
import { formatPostDate, type Post } from "@/data/posts";

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/whats-pouring/${post.slug}`} className="group block">
      {post.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.image} alt="" className="aspect-[4/3] w-full object-cover" />
      ) : (
        <Placeholder aspect="aspect-[4/3]" label={post.slug.split("-")[1] ?? "Post"} className="transition-opacity group-hover:opacity-80" />
      )}
      <p className="mt-3 font-mono text-[10px] uppercase leading-[1.3]">{formatPostDate(post.date)}</p>
      <h3 className="mt-2 font-mono text-[12px] normal-case uppercase leading-[1.3] tracking-normal group-hover:text-brand-orange" style={{ fontFamily: "var(--font-mono)" }}>
        {post.title}
      </h3>
      <p className="mt-3 font-mono text-[10px] leading-[1.4] text-brand-black/80">{post.excerpt}</p>
    </Link>
  );
}
