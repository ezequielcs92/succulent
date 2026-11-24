import type { Metadata } from "next";
import Link from "next/link";
import Placeholder from "@/components/ui/Placeholder";
import PostCard from "@/components/sections/PostCard";
import { formatPostDate, posts } from "@/data/posts";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "What’s Pouring at Succulent | Succulent Spirits & Co.",
  description: "Recent events, new partnerships, and the conversations unfolding around agave spirits.",
};

const PER_PAGE = 6;

export default async function WhatsPouringPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const [featured, ...rest] = sorted;

  const totalPages = Math.max(1, Math.ceil(rest.length / PER_PAGE));
  const page = Math.min(Math.max(parseInt(pageParam ?? "1", 10) || 1, 1), totalPages);
  const visible = rest.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="bg-brand-cream text-brand-black">
      <div className="mx-auto max-w-[1512px] px-6 pb-20 pt-32 md:px-10 md:pb-28 md:pt-40 xl:px-16">
        <h1 className="mx-auto max-w-[900px] text-center text-[clamp(44px,8vw,112px)] font-black leading-[0.86]">
          What’s Pouring
          <br />
          at Succulent
        </h1>
        <p className="mt-8 max-w-[300px] font-mono text-[11px] leading-[1.4] md:ml-[4%] md:text-[12px]">
          Recent events, new partnerships, and the conversations unfolding around agave spirits.
        </p>

        {/* Featured */}
        <Link
          href={`/whats-pouring/${featured.slug}`}
          className="group mt-10 grid items-end gap-6 md:mt-14 md:grid-cols-[minmax(0,1.6fr)_1fr]"
        >
          {featured.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={featured.image} alt="" className="aspect-[16/10] w-full object-cover" />
          ) : (
            <Placeholder aspect="aspect-[16/10]" label="Featured" className="transition-opacity group-hover:opacity-80" />
          )}
          <div className="font-mono md:pb-2">
            <p className="text-[10px] uppercase">{formatPostDate(featured.date)}</p>
            <h2
              className="mt-2 text-[12px] uppercase leading-[1.3] tracking-normal group-hover:text-brand-orange"
              style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}
            >
              {featured.title}
            </h2>
            <p className="mt-3 max-w-[260px] text-[10px] leading-[1.4]">{featured.subtitle}</p>
          </div>
        </Link>

        {/* Grid */}
        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <nav aria-label="Pagination" className="mt-14 flex justify-center gap-4 font-mono text-[10px]">
            {page > 1 ? <Link href={`/whats-pouring?page=${page - 1}`}>Previous</Link> : <span className="opacity-40">Previous</span>}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <Link
                key={n}
                href={`/whats-pouring?page=${n}`}
                className={cn(n === page && "underline underline-offset-4")}
                aria-current={n === page ? "page" : undefined}
              >
                {n}
              </Link>
            ))}
            {page < totalPages ? <Link href={`/whats-pouring?page=${page + 1}`}>Next</Link> : <span className="opacity-40">Next</span>}
          </nav>
        )}
      </div>
    </div>
  );
}
