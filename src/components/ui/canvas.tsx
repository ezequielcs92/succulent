"use client";

/**
 * Design-space primitives.
 *
 * The Figma file is drawn on a 1512px canvas (desktop) and a 393px canvas (mobile) with absolute
 * coordinates. Instead of approximating that with flow layout, every section is a <Canvas> whose
 * `--u` unit equals 1 Figma pixel at the current width, so positions, widths and type sizes can be
 * copied straight from the design and still scale with the viewport.
 */

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue, type Variants } from "framer-motion";
import { useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { u } from "@/lib/u";

interface CanvasProps {
  /** Design width in Figma px (1512 desktop, 393 mobile). */
  w: number;
  /** Design height. Omit for flow layouts whose height follows their content. */
  h?: number;
  /** Largest rendered width in CSS px (defaults to the design width). */
  maxW?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function Canvas({ w, h, maxW, className, style, children }: CanvasProps) {
  return (
    <div
      className={cn("relative mx-auto w-full overflow-x-clip [container-type:inline-size]", className)}
      style={
        {
          maxWidth: maxW ?? w,
          aspectRatio: h ? `${w} / ${h}` : undefined,
          "--u": `calc(100cqw / ${w})`,
          ...style,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}

const fontClass = {
  mono: "font-mono",
  display: "font-display font-black uppercase",
  script: "font-heading normal-case",
} as const;

const ease = [0.16, 1, 0.3, 1] as const;

function Word({ word, i, n, progress, last }: { word: string; i: number; n: number; progress: MotionValue<number>; last: boolean }) {
  const start = i / n;
  const opacity = useTransform(progress, [start, Math.min(1, start + 1.5 / n)], [0.14, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{word}</motion.span>
      {/* no trailing space at line end: it would push right-aligned lines one character left */}
      {last ? null : " "}
    </>
  );
}

/** Words light up one after another as the paragraph scrolls through the viewport. */
function ScrubText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "end 0.5"] });
  const lines = text.split("\n").map((l) => l.split(" ").filter(Boolean));
  // index of each line's first word, so words can be numbered without mutating during render
  const starts = lines.map((_, i) => lines.slice(0, i).reduce((n, l) => n + l.length, 0));
  const total = Math.max(1, lines.reduce((n, l) => n + l.length, 0));
  return (
    <span ref={ref}>
      {lines.map((words, li) => (
        <span key={li} className="block min-h-[1lh]">
          {words.map((w, wi) => (
            <Word key={wi} word={w} i={starts[li] + wi} n={total} progress={scrollYProgress} last={wi === words.length - 1} />
          ))}
        </span>
      ))}
    </span>
  );
}

/* Entrance motion, tuned after the designer's reference (studiobonded.com/studio): blocks slide up a
   clear distance while fading in, instead of the barely visible 22px nudge of the first pass. */
const RISE_PX = 64;
const RISE_DURATION = 1.15;
const VIEWPORT = { once: true, margin: "0px 0px -8% 0px" } as const;

export function Rise({ children, delay = 0, on = true, distance = RISE_PX }: { children: ReactNode; delay?: number; on?: boolean; distance?: number }) {
  const reduce = useReducedMotion();
  if (!on) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: reduce ? 0.4 : RISE_DURATION, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

const WORD_STAGGER = 0.08;

const wordVariants: Variants = {
  hidden: { opacity: 0, y: "0.55em" },
  show: (d: number) => ({ opacity: 1, y: 0, transition: { duration: 0.95, delay: d, ease } }),
};

/**
 * Headline that rises in word by word. Words become inline-blocks separated by the original
 * whitespace (line breaks included), so wrapping and spacing match the static text exactly.
 */
function RiseWords({ text, delay = 0 }: { text: string; delay?: number }) {
  const reduce = useReducedMotion();
  const tokens = text.split(/(\s+)/);
  const isWord = (t: string) => /\S/.test(t);
  return (
    <motion.span initial="hidden" whileInView="show" viewport={VIEWPORT}>
      {tokens.map((t, k) =>
        isWord(t) ? (
          <motion.span
            key={k}
            className="inline-block"
            variants={reduce ? undefined : wordVariants}
            custom={delay + tokens.slice(0, k).filter(isWord).length * WORD_STAGGER}
          >
            {t}
          </motion.span>
        ) : (
          t
        ),
      )}
    </motion.span>
  );
}

interface TProps {
  x: number;
  y: number;
  /** Box width. Right-aligned copy passes x = rightEdge - w. */
  w?: number;
  fs?: number;
  lh?: number;
  /** letter-spacing in Figma px */
  ls?: number;
  ta?: "left" | "center" | "right";
  f?: keyof typeof fontClass;
  rot?: number;
  /** extra transform applied to the box (skew, scale…) */
  tf?: string;
  c?: string;
  upper?: boolean;
  nowrap?: boolean;
  underline?: boolean;
  delay?: number;
  reveal?: boolean;
  /** Word-by-word reveal tied to scroll position (string children only). */
  scrub?: boolean;
  /** Disable kerning (some Figma layers are set without it). */
  noKern?: boolean;
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/** Absolutely positioned block of text. `\n` in string children renders as a line break. */
export function T({
  x,
  y,
  w,
  fs = 18,
  lh = 1.2,
  ls,
  ta = "left",
  f = "mono",
  rot,
  tf,
  c,
  upper,
  nowrap,
  underline,
  delay,
  reveal = true,
  scrub,
  noKern,
  as: Tag = "div",
  className,
  children,
}: TProps) {
  const transform = [rot ? `rotate(${rot}deg)` : "", tf ?? ""].filter(Boolean).join(" ") || undefined;
  const scrubbed = scrub && typeof children === "string";
  // display and script headlines rise word by word; body copy rises as one block
  const byWord = reveal && !scrubbed && f !== "mono" && typeof children === "string";
  return (
    <div style={{ position: "absolute", left: u(x), top: u(y), width: w != null ? u(w) : undefined, transform }}>
      <Rise delay={delay} on={reveal && !scrubbed && !byWord}>
        <Tag
          className={cn(fontClass[f], "whitespace-pre-wrap", upper && "uppercase", nowrap && "whitespace-nowrap", className)}
          style={{
            fontSize: u(fs),
            lineHeight: lh,
            letterSpacing: ls != null ? u(ls) : undefined,
            textAlign: ta,
            color: c,
            margin: 0,
            textDecoration: underline ? "underline" : undefined,
            fontKerning: noKern ? "none" : undefined,
            textUnderlineOffset: underline ? "0.12em" : undefined,
          }}
        >
          {scrubbed ? <ScrubText text={children as string} /> : byWord ? <RiseWords text={children as string} delay={delay} /> : children}
        </Tag>
      </Rise>
    </div>
  );
}

interface PicProps {
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
  alt?: string;
  /** CSS background applied over the photo (e.g. PHOTO_WASH) */
  wash?: string;
  pos?: string;
  priority?: boolean;
  delay?: number;
  reveal?: boolean;
  /** viewport share used to pick the right srcset */
  sizes?: string;
  /** Figma crop: image height and top offset as % of the box (e.g. {h: 103.25, top: -3.19}) */
  crop?: { h: number; top: number };
  /** Looping muted video shown over `src` (which doubles as its poster), as the Figma layer is a video. */
  video?: string;
}

export function Pic({ src, x, y, w, h, alt = "", wash, pos = "center", priority, delay, reveal = true, sizes, crop, video }: PicProps) {
  return (
    <div style={{ position: "absolute", left: u(x), top: u(y), width: u(w), height: u(h) }}>
      {/* photos travel further than text, like the reference's image blocks */}
      <Rise delay={delay} on={reveal} distance={110}>
        <div className="relative overflow-hidden" style={{ width: u(w), height: u(h) }}>
          <div className="absolute inset-x-0" style={crop ? { top: `${crop.top}%`, height: `${crop.h}%` } : { top: 0, bottom: 0 }}>
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes={sizes ?? `${Math.min(100, Math.round((w / 1512) * 100) + 8)}vw`}
              className="object-cover"
              style={{ objectPosition: pos }}
            />
            {video && (
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                poster={src}
                aria-hidden
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: pos }}
              >
                <source src={video} type="video/mp4" />
              </video>
            )}
          </div>
          {wash && <div className="absolute inset-0" style={{ background: wash }} />}
        </div>
      </Rise>
    </div>
  );
}

interface ArrowCtaProps {
  href: string;
  label: string;
  /** one of left (x), right edge (r) or horizontal centre (cx) */
  x?: number;
  r?: number;
  cx?: number;
  y: number;
  tone?: "dark" | "cream";
  /** label size; arrow scales with it (mobile uses 14) */
  fs?: number;
  canvasW?: number;
  delay?: number;
}

/** Mono label followed by the long Figma arrow. */
export function ArrowCta({ href, label, x, r, cx, y, tone = "dark", fs = 18, canvasW = 1512, delay }: ArrowCtaProps) {
  // desktop label is 18px with a 108px arrow; mobile is 14px with a 62px arrow
  const aw = fs === 18 ? 108 : 62;
  const ah = fs === 18 ? 48 : 27.353;
  const pos: CSSProperties = { position: "absolute", top: u(y) };
  if (x != null) pos.left = u(x);
  if (r != null) pos.right = u(canvasW - r);
  if (cx != null) {
    pos.left = u(cx);
    pos.transform = "translateX(-50%)";
  }
  return (
    <div style={pos}>
      <Rise delay={delay}>
        <Link
          href={href}
          className={cn(
            "group inline-flex items-center whitespace-nowrap font-mono transition-colors hover:text-brand-orange",
            tone === "cream" ? "text-brand-cream" : "text-brand-black",
          )}
          style={{ gap: u(20), fontSize: u(fs), lineHeight: 1.2 }}
        >
          <span>{label}</span>
          <span
            aria-hidden
            className="relative block transition-transform duration-300 group-hover:translate-x-2"
            style={{ width: u(aw), height: u(ah) }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={tone === "cream" ? "/images/ui/arrow-cream.svg" : "/images/ui/arrow-dark.svg"}
              alt=""
              className="absolute left-1/2 top-1/2 max-w-none"
              style={{ width: u(ah), height: u(aw), transform: "translate(-50%, -50%) rotate(90deg)" }}
            />
          </span>
        </Link>
      </Rise>
    </div>
  );
}
