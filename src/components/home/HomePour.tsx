"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Canvas, ArrowCta, Rise } from "@/components/ui/canvas";
import { categories, type Category, type Product } from "@/data/products";
import { u } from "@/lib/u";
import { cn } from "@/lib/utils";

/** Pixel-edged tab: tan sticker, turns orange when active or hovered. */
function Tab({
  label,
  active,
  w,
  h,
  fs,
  wide,
  onClick,
}: {
  label: string;
  active: boolean;
  w: number;
  h: number;
  fs: number;
  wide?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className="group relative block shrink-0"
      style={{ width: u(w), height: u(h) }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={wide ? "/images/ui/sticker-wide.svg" : "/images/ui/sticker-b.svg"} alt="" className="absolute inset-0 h-full w-full max-w-none" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={wide ? "/images/ui/sticker-wide-active.svg" : "/images/ui/sticker-a.svg"}
        alt=""
        className={cn("absolute inset-0 h-full w-full max-w-none transition-opacity duration-300 group-hover:opacity-100", active ? "opacity-100" : "opacity-0")}
      />
      <span
        className="absolute inset-0 flex items-center justify-center whitespace-nowrap font-heading normal-case text-brand-black"
        style={{ fontSize: u(fs), lineHeight: 0.9, paddingTop: u(h * 0.06) }}
      >
        {label}
      </span>
    </button>
  );
}

function Wrap({ href, children }: { href?: string | null; children: React.ReactNode }) {
  return href ? (
    <Link href={href} className="group block">
      {children}
    </Link>
  ) : (
    <>{children}</>
  );
}

function Grid({ products, category, mobile }: { products: Product[]; category: Category; mobile: boolean }) {
  const items = products.filter((p) => p.category === category);
  const imgH = mobile ? 255 : 434;
  const cols = mobile ? 2 : 5;
  return (
    <div
      key={category}
      style={{
        display: "grid",
        gridTemplateColumns: mobile ? "repeat(2, minmax(0, 1fr))" : "repeat(5, minmax(0, 1fr))",
        columnGap: u(20),
        rowGap: mobile ? u(20) : 0,
        gridAutoRows: mobile ? undefined : u(526),
      }}
    >
      {/* bottles rise one after another across each row; switching tabs replays it */}
      {items.map((p, i) => (
        <Rise key={p.name} delay={(i % cols) * 0.09} distance={90}>
          {/* a bottle links to its brand page once that page is published */}
          <Wrap href={p.href}>
            <div className="relative overflow-hidden" style={{ height: u(imgH) }}>
              <Image
                src={p.image}
                alt={p.name}
                fill
                sizes={mobile ? "50vw" : "20vw"}
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <p className="font-mono transition-colors group-hover:text-brand-orange" style={{ marginTop: u(15), fontSize: u(mobile ? 16 : 24), lineHeight: 1.2, maxWidth: u(mobile ? 186 : 235) }}>
              {p.name}
            </p>
          </Wrap>
        </Rise>
      ))}
    </div>
  );
}

/** "Pour In": category tabs + bottle grid (Mezcal, Tequila, Other Spirits). */
/** Products come from the admin panel (or src/data until Supabase is configured). */
export default function HomePour({ products }: { products: Product[] }) {
  const [active, setActive] = useState<Category>("mezcal");
  const current = categories.find((c) => c.id === active)!;
  // The design leaves 5, 20 and 46px between the last row and the call to action.
  const ctaGap = { mezcal: 5, tequila: 20, other: 46 }[active];

  const tabs = (mobile: boolean) =>
    categories.map((c) => (
      <Tab
        key={c.id}
        label={c.label}
        active={active === c.id}
        w={c.id === "other" ? (mobile ? 220.4 : 351.8) : mobile ? 158.4 : 276.7}
        h={mobile ? 52 : 60.3}
        fs={mobile ? 40 : 60}
        wide={c.id === "other"}
        onClick={() => setActive(c.id)}
      />
    ));

  return (
    <section className="bg-brand-cream text-brand-black">
      {/* Desktop */}
      <div className="hidden lg:block">
        <Canvas w={1512}>
          <h2
            className="text-center font-display font-black uppercase"
            style={{ fontSize: u(130), lineHeight: 0.8, letterSpacing: u(-1.3), transform: `translateX(${u(-5.5)})` }}
          >
            Pour In
          </h2>
          <div role="tablist" aria-label="Spirit categories" className="flex items-center justify-center" style={{ marginTop: u(70), gap: u(25) }}>
            {tabs(false)}
          </div>
          <div style={{ marginTop: u(50.7) }}>
            <Grid products={products} category={active} mobile={false} />
          </div>
          <div className="relative" style={{ height: u(48 + 105), marginTop: u(ctaGap) }}>
            <ArrowCta href="/the-good-stuff" label={current.exploreLabel} cx={756} y={0} />
          </div>
        </Canvas>
      </div>

      {/* Mobile */}
      <div className="lg:hidden">
        <Canvas w={393} maxW={560}>
          <h2 className="text-center font-display font-black uppercase" style={{ fontSize: u(50), lineHeight: 0.8, letterSpacing: u(-0.5) }}>
            Pour In
          </h2>
          <div role="tablist" aria-label="Spirit categories" className="flex flex-col items-center" style={{ marginTop: u(30), gap: u(10) }}>
            <div className="flex" style={{ gap: u(11.9) }}>
              {tabs(true).slice(0, 2)}
            </div>
            {tabs(true)[2]}
          </div>
          <div style={{ marginTop: u(30) }}>
            <Grid products={products} category={active} mobile />
          </div>
          <div className="relative" style={{ height: u(27.4 + 70), marginTop: u(39) }}>
            <ArrowCta href="/the-good-stuff" label={current.exploreLabel} cx={196.5} y={0} fs={14} canvasW={393} />
          </div>
        </Canvas>
      </div>
    </section>
  );
}
