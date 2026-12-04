import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Canvas, Rise } from "@/components/ui/canvas";
import PostCard from "@/components/sections/PostCard";
import { formatPostDate } from "@/data/posts";
import { getPost, getPosts } from "@/lib/content";
import { u } from "@/lib/u";

// refreshed on demand when the panel saves; the hour is only a safety net
export const revalidate = 3600;

// posts published after the build render on first visit
export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return { title: `${post.title} | Succulent Spirits & Co.`, description: post.subtitle };
}

/** Body photos are optional in the panel: without one, the text next to it takes the full width. */
function Photo({ src, h, stretch }: { src: string; h?: number; stretch?: boolean }) {
  if (!src) return null;
  return (
    <div className="relative min-w-0 flex-1 overflow-hidden" style={{ height: h ? u(h) : undefined, alignSelf: stretch ? "stretch" : undefined }}>
      <Image src={src} alt="" fill sizes="50vw" className="object-cover" />
      <div className="absolute inset-0 bg-black/20" />
    </div>
  );
}

/**
 * Figma snaps text line heights to whole pixels: 18px at 120% renders on a 22px pitch, not 21.6px.
 * It only shows on long copy, where the fraction adds up (17px over the article body), so the
 * article body uses the rounded pitch.
 */
const pitch = (fs: number, lh: number) => u(Math.round(fs * lh));

function Paras({ items, fs, lh }: { items: string[]; fs: number; lh: number }) {
  return (
    <div className="min-w-0 flex-1 font-mono" style={{ fontSize: u(fs), lineHeight: pitch(fs, lh), display: "flex", flexDirection: "column", gap: pitch(fs, lh) }}>
      {items.map((t) => (
        <p key={t.slice(0, 24)}>{t}</p>
      ))}
    </div>
  );
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const more = (await getPosts()).filter((p) => p.slug !== post.slug).slice(0, 3);
  const date = formatPostDate(post.date);
  const b = post.body;

  return (
    <article className="bg-brand-cream text-brand-black">
      {/* Desktop — 1512px frame, 1256px column */}
      <div className="hidden lg:block">
        <Canvas w={1512}>
          <div style={{ paddingTop: u(155) }}>
            <div style={{ padding: `${u(55)} ${u(128)}`, display: "flex", flexDirection: "column", gap: u(50) }}>
              <Rise>
                <div className="flex flex-col uppercase" style={{ gap: u(32) }}>
                  <h1 className="font-display font-black" style={{ fontSize: u(100), lineHeight: 0.8, letterSpacing: u(-1) }}>
                    {post.title}
                  </h1>
                  <p className="font-mono" style={{ fontSize: u(24), lineHeight: 1.3 }}>
                    {post.subtitle}
                  </p>
                  <p className="font-mono" style={{ fontSize: u(18), lineHeight: 1.2 }}>
                    {date}
                  </p>
                </div>
              </Rise>

              <div className="flex flex-col" style={{ gap: u(72) }}>
                <Rise>
                  <div className="relative overflow-hidden" style={{ height: u(520) }}>
                    <Image src={post.image} alt="" fill priority sizes="85vw" className="object-cover" />
                    <div className="absolute inset-0 bg-black/20" />
                  </div>
                </Rise>
                <Rise>
                  <div className="font-mono" style={{ fontSize: u(18), lineHeight: pitch(18, 1.2), display: "flex", flexDirection: "column", gap: pitch(18, 1.2) }}>
                    {b.intro.map((t) => (
                      <p key={t.slice(0, 24)}>{t}</p>
                    ))}
                  </div>
                </Rise>
                <Rise>
                  <div className="flex" style={{ gap: u(15) }}>
                    <Paras items={b.sideA} fs={18} lh={1.2} />
                    <Photo src={b.sideAImage} stretch />
                  </div>
                </Rise>
                {b.quote && (
                  <Rise>
                    <blockquote className="flex flex-col" style={{ gap: u(15) }}>
                      <p className="font-display font-black uppercase" style={{ fontSize: u(64), lineHeight: 0.8, letterSpacing: u(-0.64) }}>
                        “{b.quote}”
                      </p>
                      {b.quoteBy && (
                        <footer className="font-mono" style={{ fontSize: u(18), lineHeight: 1.2, textAlign: "right" }}>
                          <span style={{ marginRight: u(4) }}>•</span> {b.quoteBy}
                        </footer>
                      )}
                    </blockquote>
                  </Rise>
                )}
                <Rise>
                  <div className="flex" style={{ gap: u(15) }}>
                    <Photo src={b.sideBImage} stretch />
                    <Paras items={b.sideB} fs={18} lh={1.2} />
                  </div>
                </Rise>
                <Rise>
                  <p className="font-mono" style={{ fontSize: u(18), lineHeight: pitch(18, 1.2) }}>
                    {b.closing}
                  </p>
                </Rise>
              </div>
            </div>

            <div style={{ padding: `0 ${u(128)} ${u(70)}` }}>
              <Rise>
                <h2
                  className="font-heading normal-case"
                  style={{ height: u(250), display: "flex", alignItems: "center", fontSize: u(160), lineHeight: 0.9, transform: "rotate(-4.87deg)" }}
                >
                  More stuff
                </h2>
              </Rise>
              <div style={{ marginTop: u(16), display: "grid", gridTemplateColumns: `repeat(3, ${u(380)})`, justifyContent: "space-between", width: u(1250) }}>
                {more.map((p) => (
                  <Rise key={p.slug}>
                    <PostCard post={p} />
                  </Rise>
                ))}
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
              <h1 className="font-display font-black uppercase" style={{ fontSize: u(50), lineHeight: 0.8, letterSpacing: u(-0.5) }}>
                {post.title}
              </h1>
              <p className="font-mono uppercase" style={{ marginTop: u(20), fontSize: u(16), lineHeight: 1.3 }}>
                {post.subtitle}
              </p>
              <p className="font-mono uppercase" style={{ marginTop: u(14), fontSize: u(14), lineHeight: 1.2 }}>
                {date}
              </p>
            </Rise>
            <div className="relative overflow-hidden" style={{ marginTop: u(30), height: u(240) }}>
              <Image src={post.image} alt="" fill priority sizes="92vw" className="object-cover" />
              <div className="absolute inset-0 bg-black/20" />
            </div>
            <div className="font-mono" style={{ marginTop: u(30), fontSize: u(14), lineHeight: 1.4, display: "flex", flexDirection: "column", gap: u(19.6) }}>
              {[...b.intro, ...b.sideA].map((t) => (
                <p key={t.slice(0, 24)}>{t}</p>
              ))}
            </div>
            {b.sideAImage && (
              <div className="relative overflow-hidden" style={{ marginTop: u(30), height: u(240) }}>
                <Image src={b.sideAImage} alt="" fill sizes="92vw" className="object-cover" />
              </div>
            )}
            {b.quote && (
              <p className="font-display font-black uppercase" style={{ marginTop: u(40), fontSize: u(34), lineHeight: 0.8, letterSpacing: u(-0.34) }}>
                “{b.quote}”
              </p>
            )}
            {b.quote && b.quoteBy && (
              <p className="text-right font-mono" style={{ marginTop: u(12), fontSize: u(14) }}>
                • {b.quoteBy}
              </p>
            )}
            {b.sideBImage && (
              <div className="relative overflow-hidden" style={{ marginTop: u(30), height: u(240) }}>
                <Image src={b.sideBImage} alt="" fill sizes="92vw" className="object-cover" />
              </div>
            )}
            <div className="font-mono" style={{ marginTop: u(30), fontSize: u(14), lineHeight: 1.4, display: "flex", flexDirection: "column", gap: u(19.6) }}>
              {[...b.sideB, b.closing].map((t) => (
                <p key={t.slice(0, 24)}>{t}</p>
              ))}
            </div>
            <h2 className="font-heading normal-case" style={{ marginTop: u(60), fontSize: u(90), lineHeight: 0.9, transform: "rotate(-4.87deg)" }}>
              More stuff
            </h2>
            <div className="flex flex-col" style={{ marginTop: u(30), gap: u(50) }}>
              {more.map((p) => (
                <PostCard key={p.slug} post={p} mobile />
              ))}
            </div>
          </div>
        </Canvas>
      </div>
    </article>
  );
}
