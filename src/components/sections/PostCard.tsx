import Image from "next/image";
import Link from "next/link";
import { formatPostDate, type Post } from "@/data/posts";
import { u } from "@/lib/u";

interface PostCardProps {
  post: Post;
  /** mobile frame values (14px body) instead of the 1512px ones */
  mobile?: boolean;
}

/**
 * News card: photo, date, title and excerpt.
 * Desktop: 380px wide, 386px photo, 24px title, 18px body (Figma "News 1").
 */
export default function PostCard({ post, mobile }: PostCardProps) {
  const imgH = mobile ? 300 : 386;
  return (
    <Link href={`/whats-pouring/${post.slug}`} className="group block">
      <div className="relative overflow-hidden" style={{ height: u(imgH) }}>
        <Image
          src={post.image}
          alt=""
          fill
          sizes={mobile ? "92vw" : "26vw"}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <p className="font-mono uppercase" style={{ marginTop: u(5), fontSize: u(mobile ? 14 : 18), lineHeight: 1.3 }}>
        {formatPostDate(post.date)}
      </p>
      <h3
        className="font-mono uppercase transition-colors group-hover:text-brand-orange"
        style={{
          marginTop: u(30),
          fontSize: u(mobile ? 18 : 24),
          lineHeight: 1.3,
          letterSpacing: 0,
          fontWeight: 400,
          fontFamily: "var(--font-mono)",
        }}
      >
        {post.title}
      </h3>
      <p className="font-mono" style={{ marginTop: u(30), fontSize: u(mobile ? 14 : 18), lineHeight: mobile ? 1.4 : 1.2 }}>
        {post.excerpt}
      </p>
    </Link>
  );
}
