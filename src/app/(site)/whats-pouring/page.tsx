import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Canvas, Rise } from "@/components/ui/canvas";
import PostCard from "@/components/sections/PostCard";
import { formatPostDate } from "@/data/posts";
import { getPosts } from "@/lib/content";
import { u } from "@/lib/u";

export const metadata: Metadata = {
  title: "What’s Pouring at Succulent | Succulent Spirits & Co.",
  description: "Recent events, new partnerships, and the conversations unfolding around agave spirits.",
};

const PER_PAGE = 6;
const INTRO = "Recent events, new partnerships, and the conversations unfolding around agave spirits.";

/** 1 2 3 … N, collapsing the middle once there are more than four pages. */
function pageList(current: number, total: number): (number | "…")[] {
  if (total <= 4) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, 2, 3, total, current]);
  const nums = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  nums.forEach((n, i) => {
    if (i > 0 && n - nums[i - 1] > 1) out.push("…");
    out.push(n);
  });
  return out;
}

function Pagination({ page, total, fs }: { page: number; total: number; fs: number }) {
  const href = (n: number) => `/whats-pouring?page=${n}`;
  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-center font-mono"
      style={{ gap: u(20), padding: `${u(10)} 0`, fontSize: u(fs), lineHeight: 1.2 }}
    >
      {page > 1 ? <Link href={href(page - 1)}>Previous</Link> : <span className="opacity-40">Previous</span>}
      {pageList(page, total).map((n, i) =>
        n === "…" ? (
          <span key={`gap-${i}`}>…</span>
        ) : (
          <Link key={n} href={href(n)} aria-current={n === page ? "page" : undefined} className={n === page ? "text-brand-orange" : "hover:text-brand-orange"}>
            {n}
          </Link>
        ),
      )}
      {page < total ? <Link href={href(page + 1)}>Next</Link> : <span className="opacity-40">Next</span>}
    </nav>
  );
}

export default async function WhatsPouringPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page: pageParam } = await searchParams;
  const sorted = await getPosts();
  const featured = sorted.find((p) => p.featured) ?? sorted[0];
  const rest = featured ? sorted.filter((p) => p.slug !== featured.slug) : [];

  const total = Math.max(1, Math.ceil(rest.length / PER_PAGE));
  const page = Math.min(Math.max(parseInt(pageParam ?? "1", 10) || 1, 1), total);
  const visible = rest.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="bg-brand-cream text-brand-black">
      {/* Desktop — 1512px frame: 155px nav band, 55px header padding, 1250px content column */}
      <div className="hidden lg:block">
        <Canvas w={1512}>
          <div style={{ paddingTop: u(155) }}>
            <div className="flex flex-col items-center" style={{ padding: `${u(55)} ${u(128)}`, gap: u(50) }}>
              <Rise>
                <h1
                  className="text-center font-display font-black uppercase"
                  style={{ width: u(1094), fontSize: u(150), lineHeight: 0.8, letterSpacing: u(-1.5) }}
                >
                  What’s pouring at Succulent
                </h1>
              </Rise>
              <div className="relative" style={{ width: u(1176), height: u(88) }}>
                <p className="absolute left-0 font-mono" style={{ top: `calc(50% - ${u(22)})`, width: u(489), fontSize: u(18), lineHeight: 1.2 }}>
                  {INTRO}
                </p>
              </div>
              {featured && (
              <Rise>
                <Link href={`/whats-pouring/${featured.slug}`} className="group flex items-center justify-center" style={{ width: u(1250), gap: u(50) }}>
                  <div className="relative shrink-0 overflow-hidden" style={{ width: u(805), height: u(492) }}>
                    <Image src={featured.image} alt="" fill priority sizes="55vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                    <div className="absolute inset-0 bg-black/20" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col font-mono" style={{ gap: u(15) }}>
                    <p className="uppercase" style={{ fontSize: u(18), lineHeight: 1.2 }}>
                      {formatPostDate(featured.date).replace(", 2026", "")}
                    </p>
                    <h2
                      className="uppercase transition-colors group-hover:text-brand-orange"
                      style={{ fontSize: u(24), lineHeight: 1.3, letterSpacing: 0, fontWeight: 400, fontFamily: "var(--font-mono)" }}
                    >
                      {featured.title}
                    </h2>
                    <p style={{ fontSize: u(18), lineHeight: 1.2 }}>{featured.subtitle}</p>
                  </div>
                </Link>
              </Rise>
              )}
            </div>

            <div className="flex flex-col items-center" style={{ padding: `${u(70)} ${u(128)}` }}>
              <div style={{ width: u(1250) }}>
                <div style={{ display: "grid", gridTemplateColumns: `repeat(3, ${u(380)})`, justifyContent: "space-between", rowGap: u(80) }}>
                  {visible.map((p) => (
                    <Rise key={p.slug}>
                      <PostCard post={p} />
                    </Rise>
                  ))}
                </div>
                <div style={{ marginTop: u(80) }}>
                  <Pagination page={page} total={total} fs={18} />
                </div>
              </div>
            </div>
          </div>
        </Canvas>
      </div>

      {/* Mobile — adapted from the 393px type scale */}
      <div className="lg:hidden">
        <Canvas w={393} maxW={560}>
          <div style={{ padding: `${u(120)} ${u(33)} ${u(70)}` }}>
            <Rise>
              <h1 className="text-center font-display font-black uppercase" style={{ fontSize: u(56), lineHeight: 0.8, letterSpacing: u(-0.56) }}>
                What’s pouring at Succulent
              </h1>
            </Rise>
            <p className="font-mono" style={{ marginTop: u(30), width: u(260), fontSize: u(14), lineHeight: 1.4 }}>
              {INTRO}
            </p>
            {featured && (
            <Rise>
              <Link href={`/whats-pouring/${featured.slug}`} className="group mt-[0px] block" style={{ marginTop: u(40) }}>
                <div className="relative overflow-hidden" style={{ height: u(240) }}>
                  <Image src={featured.image} alt="" fill sizes="92vw" className="object-cover" />
                  <div className="absolute inset-0 bg-black/20" />
                </div>
                <p className="font-mono uppercase" style={{ marginTop: u(15), fontSize: u(14), lineHeight: 1.2 }}>
                  {formatPostDate(featured.date).replace(", 2026", "")}
                </p>
                <h2
                  className="uppercase transition-colors group-hover:text-brand-orange"
                  style={{ marginTop: u(12), fontSize: u(18), lineHeight: 1.3, letterSpacing: 0, fontWeight: 400, fontFamily: "var(--font-mono)" }}
                >
                  {featured.title}
                </h2>
                <p className="font-mono" style={{ marginTop: u(12), fontSize: u(14), lineHeight: 1.4 }}>
                  {featured.subtitle}
                </p>
              </Link>
            </Rise>
            )}
            <div className="flex flex-col" style={{ marginTop: u(60), gap: u(50) }}>
              {visible.map((p) => (
                <Rise key={p.slug}>
                  <PostCard post={p} mobile />
                </Rise>
              ))}
            </div>
            <div style={{ marginTop: u(50) }}>
              <Pagination page={page} total={total} fs={14} />
            </div>
          </div>
        </Canvas>
      </div>
    </div>
  );
}
