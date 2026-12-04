import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Rise } from "@/components/ui/canvas";
import { u } from "@/lib/u";

/** Figma snaps line heights to whole pixels (18px × 1.2 renders on a 22px pitch). */
export const pitch = (fs: number, lh: number) => u(Math.round(fs * lh));

/** Mono paragraphs separated by one blank line, as the design sets them. */
export function Copy({ items, fs = 18, lh = 1.2, align = "left", width, style }: { items: string[]; fs?: number; lh?: number; align?: "left" | "right"; width?: number; style?: CSSProperties }) {
  if (!items.length) return null;
  return (
    <div
      className="font-mono"
      style={{ fontSize: u(fs), lineHeight: pitch(fs, lh), textAlign: align, width: width != null ? u(width) : undefined, display: "flex", flexDirection: "column", gap: pitch(fs, lh), ...style }}
    >
      {items.map((t, i) => (
        <p key={i}>{t}</p>
      ))}
    </div>
  );
}

/** Photo box with the design's fixed frame; the uploaded image is cropped to it. */
export function Photo({ src, w, h, alt = "", sizes, priority }: { src: string | null; w: number; h: number; alt?: string; sizes?: string; priority?: boolean }) {
  if (!src) return null;
  return (
    <div className="relative shrink-0 overflow-hidden" style={{ width: u(w), height: u(h) }}>
      <Image src={src} alt={alt} fill sizes={sizes ?? `${Math.round((w / 1512) * 100) + 8}vw`} priority={priority} className="object-cover" />
    </div>
  );
}

/** Orange pixel-edged label (category tag on tiles, 114×32; brand tag, 306×34). */
export function Tag({ children, wide, style }: { children: ReactNode; wide?: boolean; style?: CSSProperties }) {
  const [w, h] = wide ? [306.484, 34.158] : [114.074, 32.27];
  return (
    <span className="relative inline-flex items-center justify-center" style={{ width: u(w), height: u(h), ...style }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={wide ? "/images/ui/tag-wide.svg" : "/images/ui/tag.svg"} alt="" className="absolute inset-0 h-full w-full max-w-none" />
      <span className="relative whitespace-nowrap font-mono" style={{ fontSize: u(16), lineHeight: "normal", paddingTop: u(1) }}>
        {children}
      </span>
    </span>
  );
}

export type Tile = { name: string; image: string; href?: string | null; tag?: string };

/** Bottle tile: 286.4×434 photo, 24px name below (wraps within 245px), optional tag and link. */
function BottleTile({ tile }: { tile: Tile }) {
  const body = (
    <>
      <div className="relative overflow-hidden" style={{ height: u(434) }}>
        <Image src={tile.image} alt={tile.name} fill sizes="20vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        {tile.tag ? <Tag style={{ position: "absolute", left: u(164.5), top: u(16) }}>{tile.tag}</Tag> : null}
      </div>
      <p className="font-mono transition-colors group-hover:text-brand-orange" style={{ marginTop: u(15), width: u(245), fontSize: u(24), lineHeight: pitch(24, 1.2) }}>
        {tile.name}
      </p>
    </>
  );
  return tile.href ? (
    <Link href={tile.href} className="group block">
      {body}
    </Link>
  ) : (
    <div>{body}</div>
  );
}

/** Full-bleed grid of five 286px columns, 20px apart, 40px between rows (Figma "Collection"). */
export function BottleGrid({ tiles }: { tiles: Tile[] }) {
  if (!tiles.length) return null;
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(5, ${u(286)})`, columnGap: u(20), rowGap: u(40), alignItems: "start" }}>
      {tiles.map((t, i) => (
        <Rise key={t.name + i} delay={(i % 5) * 0.09} distance={90}>
          <BottleTile tile={t} />
        </Rise>
      ))}
    </div>
  );
}

/** Row of pixel arrows next to "The Good Stuff" (8 pointing left on categories, 5 pointing right on brands). */
export function Arrows({ count, flip }: { count: 5 | 8; flip?: boolean }) {
  const [w, h] = count === 8 ? [866, 41] : [526.074, 41];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={count === 8 ? "/images/ui/arrows-8.svg" : "/images/ui/arrows-5.svg"} alt="" aria-hidden className="block max-w-none" style={{ width: u(w), height: u(h), transform: flip ? "scaleX(-1)" : undefined }} />
  );
}

/* Sticker widths of the design: 276.7 for short names, 352 / 423.5 for longer ones. */
const STICKER: Record<string, number> = { tequila: 276.745, sotol: 276.745, mezcal: 276.745, raicilla: 352, bacanora: 352, pulque: 352, "destilado-de-agave": 423.512 };
function stickerWidth(slug: string, name: string) {
  return STICKER[slug] ?? (name.length <= 7 ? 276.745 : name.length <= 10 ? 352 : 423.512);
}

/** Tan pixel-edged sticker link in the script face; turns orange on hover. */
export function StickerLink({ href, slug, name }: { href: string | null; slug: string; name: string }) {
  const w = stickerWidth(slug, name);
  const [base, active] = w > 400 ? ["sticker-xl", "sticker-xl-active"] : w > 300 ? ["sticker-wide", "sticker-wide-active"] : ["sticker-b", "sticker-a"];
  const Box = href ? Link : "span";
  return (
    <Box href={href ?? ""} className="group relative block shrink-0" style={{ width: u(w), height: u(60.283) }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/ui/${base}.svg`} alt="" className="absolute inset-0 h-full w-full max-w-none" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/ui/${active}.svg`} alt="" className="absolute inset-0 h-full w-full max-w-none opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span
        className="absolute inset-0 flex items-center justify-center whitespace-nowrap font-heading normal-case text-brand-black"
        style={{ fontSize: u(60), lineHeight: 0.9, paddingTop: u(6.5) }}
      >
        {name}
      </span>
    </Box>
  );
}
