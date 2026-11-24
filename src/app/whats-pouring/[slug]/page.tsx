import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Placeholder from "@/components/ui/Placeholder";
import Reveal from "@/components/ui/Reveal";
import PostCard from "@/components/sections/PostCard";
import { formatPostDate, posts } from "@/data/posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: `${post.title} | Succulent Spirits & Co.`, description: post.subtitle };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const [first, second, ...restParas] = post.body;

  return (
    <article className="bg-brand-cream text-brand-black">
      <div className="mx-auto max-w-[1100px] px-6 pb-20 pt-32 md:px-10 md:pb-28 md:pt-40">
        <h1 className="max-w-[900px] text-[clamp(34px,5.4vw,76px)] font-black leading-[0.9]">{post.title}</h1>
        <p className="mt-5 max-w-[760px] font-mono text-[11px] uppercase leading-[1.4] md:text-[12px]">{post.subtitle}</p>
        <p className="mt-4 font-mono text-[10px] uppercase">{formatPostDate(post.date)}</p>

        {post.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.image} alt="" className="mt-8 aspect-[16/7] w-full object-cover" />
        ) : (
          <Placeholder aspect="aspect-[16/7]" label="Cover" className="mt-8" />
        )}

        <div className="mt-8 space-y-5 font-mono text-[11px] leading-[1.45] md:text-[12px]">
          <p>{first}</p>
          <p>{second}</p>
        </div>

        {post.quote && (
          <blockquote className="mt-12">
            <p className="font-display text-[clamp(24px,3.4vw,44px)] uppercase leading-[0.95]">“{post.quote}”</p>
            <footer className="mt-3 text-right font-mono text-[10px]">— Lorem Ipsum</footer>
          </blockquote>
        )}

        <div className="mt-10 grid gap-6 md:grid-cols-[1fr_1.1fr]">
          <Placeholder aspect="aspect-[4/3]" label="Detail" />
          <div className="space-y-5 font-mono text-[11px] leading-[1.45] md:text-[12px]">
            {restParas.map((t, i) => (
              <p key={i}>{t}</p>
            ))}
          </div>
        </div>

        <Reveal className="mt-20">
          <h2 className="font-heading text-[clamp(48px,7vw,96px)] normal-case leading-[0.95]">More stuff</h2>
          <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Reveal>
      </div>
    </article>
  );
}
